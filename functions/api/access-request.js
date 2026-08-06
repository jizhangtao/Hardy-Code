const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

    if (!name || !emailPattern.test(email)) {
      return jsonResponse({ error: 'invalid_request' }, 400);
    }

    if (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_ANON_KEY) {
      return jsonResponse({ error: 'supabase_not_configured' }, 500);
    }

    // 通过同站 Function 写入申请，避免浏览器里已有管理员 Auth session 时触发 authenticated RLS 冲突。
    const response = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/access_requests`, {
      method: 'POST',
      headers: {
        apikey: env.VITE_SUPABASE_ANON_KEY,
        authorization: `Bearer ${env.VITE_SUPABASE_ANON_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        company: null,
        role: null,
        status: 'pending',
        reviewed_at: null,
        reviewed_by: null,
        admin_note: null,
      }),
    });

    if (!response.ok) {
      const message = await response.text();
      return jsonResponse({ error: 'insert_failed', message }, response.status);
    }

    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse({ error: 'bad_request' }, 400);
  }
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}
