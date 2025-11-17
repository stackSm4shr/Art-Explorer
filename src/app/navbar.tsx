import Link from "next/link";
export async function Navbar() {
  return (
    <div className="navbar bg-base-300 shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl" href="/">
          Art Explorer
        </a>
      </div>
      <div className="flex gap-2">
        <Link href="/" className="self-center">
          Home
        </Link>
        <div className="divider divider-horizontal divider-primary h-6 self-center"></div>
        <Link href="/artworks" className="self-center">
          Artworks
        </Link>
      </div>
      <div className="divider divider-horizontal divider-primary h-6 self-center"></div>
      <Link href="/events" className="self-center pe-5">
        Events
      </Link>
    </div>
  );
}
