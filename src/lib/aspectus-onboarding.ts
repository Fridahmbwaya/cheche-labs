/**
 * The sole post-auth navigation rule for Aspectus.
 * A passwordless Supabase account can have an internal password hash, so the
 * first-time onboarding decision MUST use explicit setup records instead.
 */
export function nextAspectusDestination({
  hasUsername,
  hasFirstPassword,
  flow,
}: {
  hasUsername: boolean;
  hasFirstPassword: boolean;
  flow?: string | null;
}): string {
  if (flow === "recovery") return "/aspectus/account?recovery=1";
  if (flow === "signup") return "/aspectus/account?welcome=1";
  if (!hasUsername || !hasFirstPassword) return "/aspectus/account?setup=1";
  return "/aspectus";
}
