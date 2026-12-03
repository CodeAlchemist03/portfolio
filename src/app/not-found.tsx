import Logo from '@/components/ui/Logo';

/* Styled 404 in the site's paper-and-ink look, with a way back. */
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <Logo className="h-16 w-16" />
      <h1 className="display mt-8 text-7xl">404</h1>
      <p className="mt-4 text-[16px] text-gray-700">This page doesn&apos;t exist. The cursor is still blinking, though.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/" className="btn bg-black px-4 py-2.5 text-[14px] text-white shadow-[4px_4px_0_0_#7c3aed]">
          Go home
        </a>
        <a href="/#work" className="btn bg-white px-4 py-2.5 text-[14px] text-black">
          See projects
        </a>
      </div>
    </main>
  );
}
