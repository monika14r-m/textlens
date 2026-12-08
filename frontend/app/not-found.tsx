import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <section className="max-w-lg text-center">
        <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-[#1d6658] text-xl font-bold text-white">P</div>
        <p className="text-xs font-semibold tracking-[.24em] text-[#1d6658]">PROOFLINE · 404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#172b35]">This page isn't here.</h1>
        <p className="mt-4 text-sm leading-7 text-[#718087]">The page may have moved, or the address may be incorrect. Your workspace is still one step away.</p>
        <Link href="/" className="mt-8 inline-flex rounded-xl bg-[#1d6658] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#154e44]">Back to Proofline</Link>
      </section>
    </main>
  );
}
