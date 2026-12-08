import { PhotoFrame, type FrameShape, type FrameTone } from "@/components/ui/PhotoFrame";
import type { Motif } from "@/components/ui/MotifArt";
import { Reveal } from "@/components/motion/MotionPrimitives";

/**
 * Editorial gallery mosaic. A six-tile rhythm (one feature tile, two stacked,
 * three in a row) repeats for longer galleries. Pure CSS grid; every tile is a
 * PhotoFrame, so real photographs drop in with `src`.
 */
export interface GalleryItem {
  motif: Motif;
  tone: FrameTone;
  alt: string;
  label?: string;
  src?: string;
  objectPosition?: string;
}

const pattern: { span: string; shape: FrameShape; sizes: string }[] = [
  { span: "col-span-2 row-span-2 md:col-span-3 md:row-span-2", shape: "arch", sizes: "(min-width: 768px) 46vw, 90vw" },
  { span: "col-span-1 row-span-1 md:col-span-3 md:row-span-1", shape: "rounded", sizes: "(min-width: 768px) 46vw, 44vw" },
  { span: "col-span-1 row-span-1 md:col-span-3 md:row-span-1", shape: "rounded", sizes: "(min-width: 768px) 46vw, 44vw" },
  { span: "col-span-1 row-span-2 md:col-span-2 md:row-span-2", shape: "rounded", sizes: "(min-width: 768px) 30vw, 44vw" },
  { span: "col-span-1 row-span-2 md:col-span-2 md:row-span-2", shape: "arch", sizes: "(min-width: 768px) 30vw, 44vw" },
  { span: "col-span-2 row-span-1 md:col-span-2 md:row-span-2", shape: "rounded", sizes: "(min-width: 768px) 30vw, 90vw" },
];

export function GalleryMosaic({ items, className = "" }: { items: GalleryItem[]; className?: string }) {
  return (
    <ul
      className={`grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 md:grid-cols-6 md:auto-rows-[11rem] lg:auto-rows-[13.5rem] lg:gap-5 ${className}`}
    >
      {items.map((item, i) => {
        const p = pattern[i % pattern.length]!;
        return (
          <li key={`${item.motif}-${i}`} className={p.span}>
            <Reveal variant={p.shape === "arch" ? "arch-reveal" : "mask-image"} delay={(i % 3) * 80} className="h-full w-full">
              <PhotoFrame
                {...item}
                shape={p.shape}
                className="h-full w-full"
                sizes={p.sizes}
              />
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
