import { FormEvent, useEffect, useState } from 'react';
import { signInAdmin } from '../../api/supabaseEvents';
import { ensureSupabaseConfigured, getAdminEmail } from '../../lib/supabase';

export function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isConfigLoading, setIsConfigLoading] = useState(true);
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    let isMounted = true;

    void ensureSupabaseConfigured().then((ready) => {
      if (!isMounted) {
        return;
      }

      setIsConfigured(ready);
      setEmail(getAdminEmail());
      setIsConfigLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const user = await signInAdmin(email, password);
      const loginEmail = user?.email?.toLowerCase();
      const allowedAdminEmail = getAdminEmail();

      if (!allowedAdminEmail || loginEmail !== allowedAdminEmail) {
        throw new Error('当前账号不是允许访问后台的管理员邮箱。');
      }

      window.location.assign('/admin');
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : '登录失败，请检查邮箱和密码。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page-noise min-h-screen bg-ink-950 px-5 py-24 text-mist-100 sm:px-8">
      <section className="mx-auto max-w-xl border border-white/[0.12] bg-white/[0.045] p-6 backdrop-blur-xl sm:p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-lime">Admin Login</p>
        <h1 className="mt-4 text-4xl font-black uppercase text-white">管理后台登录</h1>
        <p className="mt-4 text-sm leading-7 text-mist-300">
          使用 Supabase Auth 登录。只有 Cloudflare 环境变量指定的管理员邮箱可以查看后台数据。
        </p>

        {!isConfigLoading && !isConfigured && (
          <div className="mt-6 border border-orange/50 bg-orange/[0.08] p-4 text-sm text-mist-200">
            Supabase 环境变量未配置，请先在 Cloudflare Pages 中添加 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`。
          </div>
        )}

        {error && <div className="mt-6 border border-red-400/40 bg-red-400/[0.08] p-4 text-sm text-red-100">{error}</div>}

        <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm text-mist-300">
            管理员邮箱
            <input
              value={email}
              type="email"
              autoComplete="username"
              required
              className="h-12 border border-white/[0.12] bg-black/40 px-4 text-white outline-none transition focus:border-lime/70"
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className="grid gap-2 text-sm text-mist-300">
            密码
            <input
              value={password}
              type="password"
              autoComplete="current-password"
              required
              className="h-12 border border-white/[0.12] bg-black/40 px-4 text-white outline-none transition focus:border-lime/70"
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <button
            type="submit"
            disabled={isLoading || isConfigLoading || !isConfigured}
            className="h-12 bg-lime px-6 text-sm font-black uppercase tracking-[0.14em] text-ink-950 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isConfigLoading ? '配置读取中...' : isLoading ? '登录中...' : '登录后台'}
          </button>
        </form>
      </section>
    </main>
  );
}
