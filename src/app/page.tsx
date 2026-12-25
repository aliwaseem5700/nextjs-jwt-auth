import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="card">
        <h1 className="card-title">Next.js JWT Auth</h1>
        <p className="card-subtitle">
          Sign up, log in, and access a protected dashboard secured with
          HttpOnly JWT cookies and Next.js middleware.
        </p>

        <div className="actions-row">
          <Link href="/signup" className="btn btn-primary">
            Sign Up
          </Link>
          <Link href="/login" className="btn btn-secondary">
            Log In
          </Link>
          <Link href="/dashboard" className="btn btn-secondary">
            Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
