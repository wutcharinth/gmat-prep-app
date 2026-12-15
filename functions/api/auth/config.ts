import type { AuthEnv } from './_session';

export const onRequestGet = async (context: { env: AuthEnv }) => {
  const clientId = (context.env.GOOGLE_CLIENT_ID || '').trim();
  return new Response(
    JSON.stringify({
      googleClientId: clientId || null,
      cloudSyncEnabled: Boolean(context.env.GMAT_SYNC)
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    }
  );
};
