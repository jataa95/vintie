import Link from "next/link";

export default function NotFound() {
  return (
    <section className="slats flex min-h-[75vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="label text-red">Error 404</p>
      <h1 className="display mt-5 text-[15vw] sm:text-9xl">
        Off the
        <br />
        <span className="outline-text">rail.</span>
      </h1>
      <p className="mt-6 max-w-sm text-mute">That page isn&apos;t here. It may have sold out or moved.</p>
      <Link href="/shop" className="btn btn-solid mt-8">
        Back to the shop
      </Link>
    </section>
  );
}
