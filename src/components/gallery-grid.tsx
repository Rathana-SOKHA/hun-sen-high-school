"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { galleryItems } from "@/lib/site-data";

export function GalleryGrid() {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((current) => current === null ? 0 : (current + 1) % galleryItems.length);
      if (event.key === "ArrowLeft") setSelected((current) => current === null ? 0 : (current - 1 + galleryItems.length) % galleryItems.length);
    }
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      <div className="gallery-grid">
        {galleryItems.map((item, index) => (
          <button className="gallery-tile" key={item.title} onClick={() => setSelected(index)} aria-label={`View ${item.title}`}>
            <Image src={item.image} alt={item.title} width={1200} height={800} unoptimized />
            <span className="gallery-caption"><span>{item.category}</span><strong>{item.title}</strong></span>
            <span className="gallery-zoom" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      {selected !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setSelected(null)}>
          <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close photo viewer">×</button>
          <button className="lightbox-arrow lightbox-prev" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setSelected((selected - 1 + galleryItems.length) % galleryItems.length); }}>←</button>
          <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
            <Image src={galleryItems[selected].image} alt={galleryItems[selected].title} width={1600} height={1100} unoptimized />
            <figcaption>{galleryItems[selected].title} <span>{selected + 1} / {galleryItems.length}</span></figcaption>
          </figure>
          <button className="lightbox-arrow lightbox-next" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setSelected((selected + 1) % galleryItems.length); }}>→</button>
        </div>
      )}
    </>
  );
}
