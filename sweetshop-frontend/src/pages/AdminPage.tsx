import { Link, Outlet } from "react-router-dom";

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Admin Panel</h1>
          <p className="text-xs text-slate-400">
            Manage sweets, pricing and inventory.
          </p>
        </div>
        <Link
          to="/"
          className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:bg-slate-800"
        >
          ← Back to dashboard
        </Link>
      </div>
      <Outlet />
    </main>
  );
}
