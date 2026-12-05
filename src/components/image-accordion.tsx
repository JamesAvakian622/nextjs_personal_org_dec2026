"use client";

import { useState } from "react";

import { Plate } from "@/components/plate";
import type { ImageGroup, ProductImage } from "@/lib/types";

const groups: ImageGroup[] = ["Angles", "Details", "Schematics"];

export function ImageAccordion({
  title,
  categorySlug,
  images,
}: {
  title: string;
  categorySlug: string;
  images: ProductImage[];
}) {
  const [openGroup, setOpenGroup] = useState<ImageGroup>("Angles");
  const [activeId, setActiveId] = useState(images[0]?.id ?? "");
  const [zoomed, setZoomed] = useState(false);
  const active = images.find((image) => image.id === activeId) ?? images[0];

  if (!active) return null;

  function selectGroup(group: ImageGroup) {
    const next = images.find((image) => image.group === group) ?? images[0];
    setOpenGroup(group);
    if (next) setActiveId(next.id);
    setZoomed(false);
  }

  return (
    <div>
      <div className="relative aspect-[5/4] overflow-hidden border border-line bg-paper-2">
        <div
          className={`h-full w-full origin-center transition-transform duration-300 ${
            zoomed ? "scale-150" : "scale-100"
          }`}
        >
          <Plate
            categorySlug={categorySlug}
            group={active.group}
            label={active.label}
            title={title}
            imageId={active.id}
          />
        </div>
        <button
          type="button"
          onClick={() => setZoomed((value) => !value)}
          className="absolute right-3 bottom-3 border border-ink/20 bg-paper px-3 py-1.5 text-xs tracking-wide text-ink"
        >
          {zoomed ? "Full frame" : "Look closer"}
        </button>
      </div>
      <p className="mt-3 min-h-12 text-sm leading-6 text-muted">{active.caption}</p>
      <div className="mt-4 border-t border-line">
        {groups.map((group) => {
          const shots = images.filter((image) => image.group === group);
          const open = openGroup === group;
          const panelId = `gallery-${group}`;
          return (
            <div key={group} className="border-b border-line">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => selectGroup(group)}
                className="flex w-full items-center justify-between py-3 text-left"
              >
                <span className="text-sm tracking-[0.14em] uppercase">{group}</span>
                <span className="text-xs text-muted">
                  {shots.length} {shots.length === 1 ? "view" : "views"}
                </span>
              </button>
              {open && (
                <div id={panelId} className="flex gap-3 pb-4">
                  {shots.map((image) => {
                    const selected = image.id === active.id;
                    return (
                      <button
                        key={image.id}
                        type="button"
                        onClick={() => {
                          setActiveId(image.id);
                          setZoomed(false);
                        }}
                        aria-pressed={selected}
                        className={`w-28 shrink-0 border ${
                          selected ? "border-ink" : "border-line"
                        }`}
                      >
                        <span className="block aspect-[5/4] overflow-hidden">
                          <Plate
                            categorySlug={categorySlug}
                            group={image.group}
                            label={image.label}
                            title={title}
                            imageId={image.id}
                          />
                        </span>
                        <span className="block px-2 py-1.5 text-left text-xs">{image.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
