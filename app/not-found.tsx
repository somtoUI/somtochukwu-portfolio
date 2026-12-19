import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-32">
      <h1 className="text-4xl font-medium tracking-tight sm:text-6xl">This page does not exist.</h1>
      <Link href="/" className="btn btn-solid mt-10">
        Go to the homepage
      </Link>
    </section>
  );
}
