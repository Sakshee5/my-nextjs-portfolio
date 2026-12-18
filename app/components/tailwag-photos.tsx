import Image from "next/image";

const photos = [
  {
    src: "/projects/tailwag-display.jpg",
    width: 1171,
    alt: "Tailwag facing the camera with digital eyes on its display and a microphone beside it.",
  },
  {
    src: "/projects/tailwag-basket.jpg",
    width: 900,
    alt: "Tailwag resting on a blue mat with a dog-shaped face, paws, and a basket on its back.",
  },
];

export function TailwagPhotos({ fullSizeLinks = false }: { fullSizeLinks?: boolean }) {
  return (
    <div className="tailwag-photos">
      {photos.map(({ src, width, alt }) => {
        const photo = (
          <Image
            src={src}
            width={width}
            height={1600}
            sizes="(max-width: 700px) 44vw, (max-width: 840px) 310px, 270px"
            alt={alt}
            priority
          />
        );
        return fullSizeLinks ? (
          <a key={src} href={src} aria-label={"View full photo of " + alt}>
            {photo}
          </a>
        ) : (
          <div key={src}>{photo}</div>
        );
      })}
    </div>
  );
}
