/**
 * Validates optional shared secret for automated webhooks, cron jobs, and CYD writes.
 * If HUB_API_SECRET is not set, local dev/test requests are permitted.
 */
export function isAuthorizedRequest(request: Request): boolean {
  const secret = process.env.HUB_API_SECRET;
  if (!secret) return true;

  const headerSecret = request.headers.get('x-hub-secret');
  if (headerSecret === secret) return true;

  const authHeader = request.headers.get('authorization');
  if (authHeader === `Bearer ${secret}`) return true;

  return false;
}
