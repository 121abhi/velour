// app/components/ProductGallery.tsx
"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

      {/* Main image */}
      <div style={{
        position: "relative",
        aspectRatio: "1/1",
        overflow: "hidden",
        background: "#f2ede4",
      }}>
        <Image
          key={active}
          src={images[active]}
          alt={`${name} — image ${active + 1}`}
          fill
          priority={active === 0}
          style={{ objectFit: "cover", transition: "opacity 0.3s ease" }}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Thumbnails — only show if more than 1 image */}
      {images.length > 1 && (
        <div style={{
          display: "flex",
          gap: "0.6rem",
          flexWrap: "wrap",
        }}>
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${images.length}`}
              aria-pressed={active === i}
              style={{
                width: "70px",
                height: "70px",
                position: "relative",
                border: active === i
                  ? "2px solid #0c0b09"
                  : "2px solid transparent",
                padding: 0,
                background: "#f2ede4",
                cursor: "pointer",
                overflow: "hidden",
                flexShrink: 0,
                transition: "border-color 0.2s",
                outline: "none",
              }}
              onFocus={(e) => {
                if (active !== i)
                  (e.currentTarget as HTMLElement).style.borderColor = "#c9a84c";
              }}
              onBlur={(e) => {
                if (active !== i)
                  (e.currentTarget as HTMLElement).style.borderColor = "transparent";
              }}
            >
              <Image
                src={src}
                alt=""
                fill
                style={{ objectFit: "cover" }}
                sizes="70px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}