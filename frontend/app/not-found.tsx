import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20">
      <section className="w-full max-w-xl text-center">
        <Link href="/" className="inline-flex items-center gap-2 font-semibold tracking-tight text-slate-800 no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-xl rounded-bl-sm bg-emerald-800 text-white">P</span>
          <span className="text-lg">Proofline<span className="text-orange-600">.</span></span>
        </Link>
        <p className="mt-16 font-mono text-xs tracking-[0.28em] text-emerald-800">ERROR 404</p>
        <h1 className="mt-5 text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl">This page isn’t here.</h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-slate-600">
          The link may be outdated, or the page may have moved. Your workspace is still one click away.
        </p>
        <Link href="/" className="mt-9 inline-flex items-center gap-3 rounded-full bg-emerald-800 px-6 py-3 text-sm font-semibold text-white no-underline transition hover:bg-emerald-900">
          Return to Proofline <span aria-hidden="true">→</span>
        </Link>
        <p className="mt-16 text-xs text-slate-400">Proofline · Document review workspace</p>
      </section>
    </main>
  );
}
