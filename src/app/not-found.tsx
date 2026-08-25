import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70svh] items-center justify-center px-6">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative text-center">
        <div className="font-mono text-7xl font-semibold text-gradient sm:text-9xl">404</div>
        <p className="mt-6 text-mute">This page doesn&apos;t exist — or it moved.</p>
        <Link
          href="/"
          className="glow-ring mt-8 inline-block rounded-full bg-neon px-7 py-3 text-sm font-medium text-ink transition-colors hover:bg-chalk"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
