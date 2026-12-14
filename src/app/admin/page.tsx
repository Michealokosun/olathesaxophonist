import AdminDashboardClient from "@/components/admin/AdminDashboardClient";
import SiteFooter from "@/components/site/site-footer";
import SiteHeader from "@/components/site/site-header";
import { getAdminSession, getAllowedAdminEmail } from "@/lib/auth";
import { isGoogleOAuthConfigured } from "@/lib/google-calendar";

export const dynamic = "force-dynamic";

const ERROR_MESSAGES: Record<string, string> = {
  oauth_not_configured:
    "Google OAuth is not configured yet (set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET).",
  oauth_denied: "Google sign-in was cancelled.",
  invalid_state: "Invalid OAuth state. Please try signing in again.",
  unauthorized_email:
    "That Google account is not authorized to access this admin dashboard.",
  oauth_failed: "Google sign-in failed. Check your OAuth redirect URI and env vars.",
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getAdminSession();
  const params = await searchParams;
  const oauthReady = isGoogleOAuthConfigured();
  const allowedEmail = getAllowedAdminEmail();

  if (!session) {
    const errorMsg = params.error
      ? ERROR_MESSAGES[params.error] || "Sign-in failed."
      : null;

    return (
      <>
        <SiteHeader />
        <main className="subpage-shell">
          <div className="subpage-container" style={{ maxWidth: 520 }}>
            <div className="booking-panel">
              <span className="section-kicker">HOST ACCESS ONLY</span>
              <h1
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 34,
                  fontWeight: 500,
                  margin: "10px 0 10px",
                }}
              >
                Admin <em>Sign In</em>
              </h1>
              <p className="booking-panel-sub">
                Sign in with your authorized Google account to manage gig
                requests, packages, availability, and Google Calendar sync.
              </p>

              {errorMsg && (
                <div className="alert-error" style={{ marginBottom: 18 }}>
                  {errorMsg}
                </div>
              )}

              {(!oauthReady || !allowedEmail) && (
                <div className="alert-warning" style={{ marginBottom: 18 }}>
                  Configure <code>GOOGLE_CLIENT_ID</code>,{" "}
                  <code>GOOGLE_CLIENT_SECRET</code>, <code>ADMIN_EMAIL</code>, and{" "}
                  <code>ADMIN_SESSION_SECRET</code> in your environment variables
                  to enable host sign-in.
                </div>
              )}

              <a href="/api/auth/google" className="btn-gold-solid">
                Sign in with Google
              </a>
            </div>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <main>
        <AdminDashboardClient adminEmail={session.email} />
      </main>
      <SiteFooter />
    </>
  );
}
