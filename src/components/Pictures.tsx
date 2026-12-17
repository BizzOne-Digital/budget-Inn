"use client";

import Image from "next/image";
import { useState } from "react";
import { pictures } from "@/data/pictures";
import { Icon } from "./Icon";
import { PictureViewer } from "./PictureViewer";

export function Pictures() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="cell pictures" aria-labelledby="pictures-title">
      <div className="pictures-head">
        <h2 id="pictures-title">Motel Pictures</h2>
        <p>
          <Icon name="zoom" />
          With zooming ({pictures.length} pictures)
        </p>
      </div>
      <ul className="shots">
        {pictures.map(({ src, alt, focus }, index) => (
          <li key={src}>
            <button
              type="button"
              className="shot"
              aria-haspopup="dialog"
              onClick={() => setOpenIndex(index)}
            >
              <Image
                src={src}
                alt={alt}
                fill
                loading="eager"
                fetchPriority={index === 0 ? "high" : "low"}
                sizes={
                  index === 0
                    ? "(orientation: portrait) 40vw, 24vw"
                    : "(orientation: portrait) 20vw, 12vw"
                }
                style={{ objectPosition: focus }}
              />
            </button>
          </li>
        ))}
      </ul>
      {openIndex !== null && (
        <PictureViewer
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}
