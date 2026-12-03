import Link from "next/link";

export default function NotFound() {
  return (
    <section className="slats flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="eyebrow text-red">404</p>
      <h1 className="display mt-4 text-7xl sm:text-9xl">Off the rail.</h1>
      <p className="mt-4 max-w-sm text-mute">That page isn&apos;t here. It may have sold out or moved.</p>
      <Link href="/shop" className="btn btn-ink mt-8">
        Back to the shop
      </Link>
    </section>
  );
}
