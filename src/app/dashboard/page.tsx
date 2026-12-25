import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";
import { AUTH_COOKIE_NAME, verifyJwt } from "@/lib/auth";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  const session = token ? await verifyJwt(token) : null;

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="page-shell">
      <section className="card card-wide">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            marginBottom: "8px",
          }}
        >
          <h1 className="card-title" style={{ marginBottom: 0 }}>
            Dashboard
          </h1>
          <span className="badge">Authenticated</span>
        </div>

        <p className="card-subtitle">
          Welcome, {session.name}. This route is protected by Next.js JWT
          middleware.
        </p>

        <div className="info-grid">
          <div className="info-row">
            <span className="info-label">Name</span>
            <span>{session.name}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Email</span>
            <span>{session.email}</span>
          </div>
          <div className="info-row">
            <span className="info-label">User ID</span>
            <span>{session.sub}</span>
          </div>
        </div>

        <div className="actions-row">
          <LogoutButton />
          <Link href="/" className="btn btn-secondary">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
