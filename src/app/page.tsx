import Link from "next/link";
export default function Home() {
  return (
    <div
      className="hero min-h-screen"
      style={{
        backgroundImage:
          "url(https://cdn.pixabay.com/photo/2015/04/26/22/52/salvador-dali-graffiti-741154_1280.jpg)",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold">
            “Touch the Edges of What Art Can Be.”
          </h1>
          <p className="mb-5">
            A living labyrinth of vision, chaos, and discovery.
          </p>
          <button className="btn btn-primary">
            <Link href="/characters">Get Started</Link>
          </button>
        </div>
      </div>
    </div>
  );
}
