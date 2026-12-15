import type { AuthEnv } from './_session';

export const onRequestGet = async (context: { env: AuthEnv }) => {
  return new Response(
    JSON.stringify({
      googleClientId: context.env.GOOGLE_CLIENT_ID || null,
      cloudSyncEnabled: Boolean(context.env.GMAT_SYNC)
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' }
    }
  );
};
