import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Photos" };
const albums = [
  { prefix: "win", count: 4, title: "Milestones" },
  { prefix: "art", count: 5, title: "Art" },
  { prefix: "fun", count: 6, title: "Out and about" },
];

export default function Photos() {
  return (
    <section className="subpage">
      <Link href="/about" className="more">
        ← About
      </Link>
      <h1>Photos</h1>
      {albums.map(({ prefix, count, title }) => (
        <section key={prefix}>
          <h2>{title}</h2>
          <div className="album">
            {Array.from({ length: count }, (_, i) => {
              const src = "/photos/" + prefix + (i + 1) + ".jpg";
              return (
                <a key={src} href={src}>
                  <Image src={src} alt={title + " · photo " + (i + 1)} width={480} height={360} />
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}
