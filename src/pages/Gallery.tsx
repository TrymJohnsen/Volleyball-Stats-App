import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import heroImage from "@/assets/hero-volleyball.jpg";

const images = [
  { src: gallery1, alt: "Lagfeiring" },
  { src: gallery2, alt: "Setting" },
  { src: heroImage, alt: "Kamp i aksjon" },
  { src: gallery3, alt: "Blokkering" },
  { src: gallery4, alt: "Premieutdeling" },
  { src: gallery5, alt: "Oppvarming" },
];

const Gallery = () => (
  <div className="container py-8">
    <h1 className="mb-6 font-display text-3xl font-black text-foreground">Bildegalleri 📸</h1>
    <div className="columns-2 gap-3 md:columns-3">
      {images.map((img, i) => (
        <div key={i} className="mb-3 overflow-hidden rounded-xl">
          <img
            src={img.src}
            alt={img.alt}
            className="w-full object-cover transition-transform hover:scale-105"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  </div>
);

export default Gallery;
