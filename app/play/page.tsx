import Image from "next/image";

export const metadata = { title: "Play" };

const albums = [
  {
    title: "Art",
    prefix: "art",
    photos: [
      "Black and white drawing of a wave built from hundreds of circles",
      "White ink drawing of a bird on black paper",
      "Two versions of a portrait with a bird and yellow glasses",
      "Monochrome portrait of a woman in a wide-brimmed hat",
      "Red and black geometric drawing of a bird in flight",
    ],
  },
  {
    title: "Out and about",
    prefix: "fun",
    photos: [
      "Looking out over the mountains",
      "Under a waterfall in a pink jacket",
      "Jumping in a forest clearing",
      "Walking along a stone wall",
      "Paddleboarding among lily pads",
      "A rocky overlook above the forest",
    ],
  },
  {
    title: "Milestones",
    prefix: "win",
    photos: [
      "Holding a trophy at the Duke AI Hackathon",
      "Our three-person team at Chewy’s Unbound competition",
      "Presenting our project to the judges at Chewy",
      "Speaking at a symposium",
    ],
  },
];

export default function Play() {
  return (
    <section className="subpage play">
      <h1>Play</h1>
      {albums.map(({ title, prefix, photos }) => (
        <section key={prefix} id={prefix}>
          <h2>{title}</h2>
          <div className="album">
            {photos.map((alt, i) => {
              const src = "/photos/" + prefix + (i + 1) + ".jpg";
              return (
                <a key={src} href={src}>
                  <Image
                    src={src}
                    alt={alt}
                    width={480}
                    height={480}
                    sizes="(max-width: 730px) 45vw, 340px"
                  />
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}
