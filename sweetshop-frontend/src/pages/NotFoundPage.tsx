export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl items-center justify-center px-4">
      <div className="text-center space-y-3">
        <p className="text-sm text-pink-400">404</p>
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="text-sm text-slate-400">
          The page you are looking for does not exist.
        </p>
      </div>
    </main>
  );
}
