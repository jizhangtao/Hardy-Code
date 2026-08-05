import { useEffect, useState } from 'react';
import {
  AccessRequestRecord,
  AccessRequestStatus,
  deleteAccessRequestsByEmail,
  getCurrentAdminUser,
  listAccessRequests,
  reviewAccessRequest,
  revokeAccessRequestsByEmail,
  signOutAdmin,
} from '../../api/supabaseEvents';
import { ensureSupabaseConfigured, getAdminEmail } from '../../lib/supabase';

const statusOptions: Array<{ label: string; value: AccessRequestStatus | 'all' }> = [
  { label: '全部', value: 'all' },
  { label: '待审核', value: 'pending' },
  { label: '已通过', value: 'approved' },
  { label: '已拒绝', value: 'rejected' },
  { label: '已撤销', value: 'revoked' },
];

export function AdminPage() {
  const [adminUserEmail, setAdminUserEmail] = useState('');
  const [status, setStatus] = useState<AccessRequestStatus | 'all'>('pending');
  const [requests, setRequests] = useState<AccessRequestRecord[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const loadRequests = async (nextStatus = status) => {
    setIsLoading(true);
    setError('');

    try {
      const rows = await listAccessRequests(nextStatus);
      setRequests(rows);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : '申请列表读取失败。');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const bootstrap = async () => {
      const isConfigured = await ensureSupabaseConfigured();
      const allowedAdminEmail = getAdminEmail();

      if (!isConfigured) {
        window.location.replace('/admin/login');
        return;
      }

      const user = await getCurrentAdminUser().catch(() => null);
      const email = user?.email?.toLowerCase() || '';

      if (!user || !allowedAdminEmail || email !== allowedAdminEmail) {
        window.location.replace('/admin/login');
        return;
      }

      setAdminUserEmail(email);
      await loadRequests('pending');
    };

    void bootstrap();
    // 首次进入后台时验证当前 Supabase session，避免未登录用户看到列表。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilter = (nextStatus: AccessRequestStatus | 'all') => {
    setStatus(nextStatus);
    void loadRequests(nextStatus);
  };

  const handleReview = async (requestId: string, nextStatus: Exclude<AccessRequestStatus, 'pending' | 'revoked'>) => {
    setError('');
    setIsLoading(true);

    try {
      await reviewAccessRequest(requestId, nextStatus, adminUserEmail, notes[requestId]);
      await loadRequests(status);
    } catch (reviewError) {
      setError(reviewError instanceof Error ? reviewError.message : '审核状态更新失败。');
      setIsLoading(false);
    }
  };

  const handleRevoke = async (request: AccessRequestRecord) => {
    setError('');
    setIsLoading(true);

    try {
      await revokeAccessRequestsByEmail(request.email, adminUserEmail, notes[request.id]);
      await loadRequests(status);
    } catch (revokeError) {
      setError(revokeError instanceof Error ? revokeError.message : '权限撤销失败。');
      setIsLoading(false);
    }
  };

  const handleDelete = async (request: AccessRequestRecord) => {
    const confirmed = window.confirm(`确认删除 ${request.email} 的全部申请和权限记录吗？删除后该邮箱需要重新申请。`);

    if (!confirmed) {
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      await deleteAccessRequestsByEmail(request.email);
      await loadRequests(status);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : '权限删除失败。');
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOutAdmin();
    window.location.assign('/admin/login');
  };

  return (
    <main className="page-noise min-h-screen bg-ink-950 px-5 py-20 text-mist-100 sm:px-8 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.10] pb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-lime">Hardy Portfolio</p>
            <h1 className="mt-4 text-5xl font-black uppercase text-white sm:text-7xl">管理后台</h1>
            <p className="mt-4 text-sm text-mist-400">当前管理员：{adminUserEmail || getAdminEmail()}</p>
          </div>
          <button
            type="button"
            className="border border-white/[0.16] px-4 py-3 text-xs uppercase tracking-[0.18em] text-mist-200 transition hover:border-orange/70 hover:text-orange"
            onClick={() => void handleSignOut()}
          >
            退出登录
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {statusOptions.map((item) => (
            <button
              key={item.value}
              type="button"
              className={`border px-4 py-2 text-xs uppercase tracking-[0.16em] transition ${
                status === item.value
                  ? 'border-lime bg-lime text-ink-950'
                  : 'border-white/[0.14] text-mist-300 hover:border-lime/70 hover:text-lime'
              }`}
              onClick={() => handleFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {error && <div className="mt-6 border border-red-400/40 bg-red-400/[0.08] p-4 text-sm text-red-100">{error}</div>}

        <section className="mt-8 border border-white/[0.10] bg-white/[0.03]">
          <div className="border-b border-white/[0.10] p-5">
            <h2 className="text-2xl font-black uppercase text-white">访问申请</h2>
          </div>

          {isLoading && <p className="p-5 text-sm text-mist-400">正在加载...</p>}
          {!isLoading && requests.length === 0 && <p className="p-5 text-sm text-mist-400">当前筛选下暂无申请。</p>}

          <div className="divide-y divide-white/[0.08]">
            {requests.map((request) => (
              <article key={request.id} className="grid gap-5 p-5 xl:grid-cols-[1fr_22rem]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-bold text-white">{request.name}</h3>
                    <span className="border border-white/[0.12] px-2 py-1 text-xs uppercase tracking-[0.16em] text-mist-300">
                      {request.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-mist-300">{request.email}</p>
                  <div className="mt-4 grid gap-2 text-xs text-mist-400 sm:grid-cols-2 lg:grid-cols-4">
                    <span>公司：{request.company || '-'}</span>
                    <span>职位：{request.role || '-'}</span>
                    <span>申请：{new Date(request.created_at).toLocaleString()}</span>
                    <span>审核：{request.reviewed_at ? new Date(request.reviewed_at).toLocaleString() : '-'}</span>
                  </div>
                  {request.admin_note && <p className="mt-4 text-sm text-mist-400">备注：{request.admin_note}</p>}
                </div>

                <div className="grid gap-3">
                  <textarea
                    value={notes[request.id] ?? request.admin_note ?? ''}
                    rows={4}
                    className="resize-none border border-white/[0.12] bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-lime/70"
                    placeholder="管理员备注，仅后台可见"
                    onChange={(event) => setNotes((value) => ({ ...value, [request.id]: event.target.value }))}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={isLoading}
                      className="bg-lime px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-ink-950 transition hover:bg-white disabled:opacity-50"
                      onClick={() => void handleReview(request.id, 'approved')}
                    >
                      通过
                    </button>
                    <button
                      type="button"
                      disabled={isLoading}
                      className="border border-orange/50 px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-orange transition hover:bg-orange hover:text-ink-950 disabled:opacity-50"
                      onClick={() => void handleReview(request.id, 'rejected')}
                    >
                      拒绝
                    </button>
                    <button
                      type="button"
                      disabled={isLoading}
                      className="border border-white/[0.16] px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-mist-200 transition hover:border-lime/70 hover:text-lime disabled:opacity-50"
                      onClick={() => void handleRevoke(request)}
                    >
                      撤销
                    </button>
                    <button
                      type="button"
                      disabled={isLoading}
                      className="border border-red-400/50 px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-red-200 transition hover:bg-red-400 hover:text-ink-950 disabled:opacity-50"
                      onClick={() => void handleDelete(request)}
                    >
                      删除
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
