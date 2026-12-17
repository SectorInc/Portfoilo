import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[68svh] w-full max-w-[43rem] flex-col justify-center px-6 py-24"
    >
      <p className="text-sm font-medium text-muted">404</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight">Page not found.</h1>
      <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
        The page you&apos;re looking for isn&apos;t here. It may have moved, or the link might be
        wrong.
      </p>
      <Link
        href="/"
        className="mt-8 w-fit text-sm font-medium underline underline-offset-4 transition-colors hover:text-accent"
      >
        Back to home
      </Link>
    </main>
  );
}
