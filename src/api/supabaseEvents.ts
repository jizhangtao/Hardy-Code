import { ensureSupabaseConfigured, isSupabaseConfigured, supabase } from '../lib/supabase';

export type AccessRequestStatus = 'pending' | 'approved' | 'rejected' | 'revoked';

export interface AccessRequestInput {
  name: string;
  email: string;
  company?: string;
  role?: string;
}

export interface AccessRequestRecord extends AccessRequestInput {
  id: string;
  status: AccessRequestStatus;
  reason?: string | null;
  admin_note?: string | null;
  reviewed_at?: string | null;
  reviewed_by?: string | null;
  created_at: string;
}

interface ClickEventInput {
  eventName: string;
  targetId?: string;
  targetLabel?: string;
}

async function getSupabaseClient() {
  const isReady = await ensureSupabaseConfigured();

  if (!isReady || !supabase) {
    throw new Error('Supabase 环境变量未配置。');
  }

  return supabase;
}

export async function submitAccessRequest(input: AccessRequestInput) {
  const response = await fetch('/api/access-request', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    // 申请写入走 Cloudflare Function，避免浏览器已有后台登录态导致 RLS 误拦。
    body: JSON.stringify({
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      company: input.company?.trim() || null,
      role: input.role?.trim() || null,
    }),
  });

  if (!response.ok) {
    throw new Error('访问申请提交失败。');
  }
}

export async function getAccessStatusByEmail(email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const isReady = await ensureSupabaseConfigured();

  if (!normalizedEmail || !isReady || !supabase) {
    return null;
  }

  // 仅查询当前用户输入邮箱的权限状态，不读取申请列表，避免暴露后台数据。
  const { data, error } = await supabase.rpc('get_access_status_by_email', {
    request_email: normalizedEmail,
  });

  if (error || !data) {
    return null;
  }

  return data as AccessRequestStatus | 'idle';
}

export async function signInAdmin(email: string, password: string) {
  const client = await getSupabaseClient();
  const { data, error } = await client.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });

  if (error) {
    throw error;
  }

  return data.user;
}

export async function signOutAdmin() {
  const client = await getSupabaseClient();
  await client.auth.signOut();
}

export async function getCurrentAdminUser() {
  const client = await getSupabaseClient();
  const { data, error } = await client.auth.getUser();

  if (error) {
    return null;
  }

  return data.user;
}

export async function listAccessRequests(status: AccessRequestStatus | 'all') {
  const client = await getSupabaseClient();
  let query = client.from('access_requests').select('*').order('created_at', { ascending: false });

  if (status !== 'all') {
    query = query.eq('status', status);
  }

  const { data, error } = await query;

  if (error) {
    // 后台依赖 Supabase RLS。这里保留原始错误，便于识别邮箱策略或 Auth session 问题。
    throw error;
  }

  return (data ?? []) as AccessRequestRecord[];
}

export async function reviewAccessRequest(
  id: string,
  status: Exclude<AccessRequestStatus, 'pending' | 'revoked'>,
  reviewedBy: string,
  adminNote?: string,
) {
  const client = await getSupabaseClient();
  const { error } = await client
    .from('access_requests')
    .update({
      status,
      admin_note: adminNote?.trim() || null,
      reviewed_at: new Date().toISOString(),
      reviewed_by: reviewedBy,
    })
    .eq('id', id);

  if (error) {
    throw error;
  }
}

export async function revokeAccessRequestsByEmail(email: string, reviewedBy: string, adminNote?: string) {
  const client = await getSupabaseClient();
  const { error } = await client
    .from('access_requests')
    .update({
      status: 'revoked',
      admin_note: adminNote?.trim() || null,
      reviewed_at: new Date().toISOString(),
      reviewed_by: reviewedBy,
    })
    .eq('email', email.trim().toLowerCase());

  if (error) {
    throw error;
  }
}

export async function deleteAccessRequestsByEmail(email: string) {
  const client = await getSupabaseClient();
  const { error } = await client.from('access_requests').delete().eq('email', email.trim().toLowerCase());

  if (error) {
    throw error;
  }
}

export async function trackPageView(pagePath: string) {
  const isReady = isSupabaseConfigured || (await ensureSupabaseConfigured());

  if (!isReady || !supabase) {
    return;
  }

  // 统计写入失败不影响用户浏览，避免弱网或 RLS 配置错误造成页面报错。
  await supabase.from('page_views').insert({
    page_path: pagePath,
    referrer: document.referrer || null,
    user_agent: navigator.userAgent || null,
  });
}

export async function trackClickEvent({ eventName, targetId, targetLabel }: ClickEventInput) {
  const isReady = isSupabaseConfigured || (await ensureSupabaseConfigured());

  if (!isReady || !supabase) {
    return;
  }

  await supabase.from('click_events').insert({
    event_name: eventName,
    page_path: `${window.location.pathname}${window.location.hash}`,
    target_id: targetId || null,
    target_label: targetLabel || null,
  });
}
