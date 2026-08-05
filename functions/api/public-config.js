export async function onRequestGet({ env }) {
  // 只输出前端允许公开使用的配置，禁止返回 service_role 或任何 secret key。
  const publicConfig = {
    supabaseUrl: env.VITE_SUPABASE_URL || '',
    supabaseAnonKey: env.VITE_SUPABASE_ANON_KEY || '',
    adminEmail: (env.VITE_ADMIN_EMAIL || '').trim().toLowerCase(),
  };

  return new Response(JSON.stringify(publicConfig), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}
