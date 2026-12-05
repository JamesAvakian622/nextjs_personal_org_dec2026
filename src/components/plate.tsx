import type { ImageGroup } from "@/lib/types";

const ink = "#1c1915";
const paper = "#e7dfd1";

function tone(categorySlug: string) {
  switch (categorySlug) {
    case "braking":
      return "#9c2f1a";
    case "wheels":
      return "#8c6d3f";
    case "suspension":
      return "#1e3329";
    case "lighting":
      return "#a6843c";
    case "cabin":
      return "#6b4636";
    default:
      return "#3d4650";
  }
}

function unit(id: string) {
  let n = 0;
  for (const char of id) n = (n * 33 + char.charCodeAt(0)) % 80;
  return 240 + n;
}

export function Plate({
  categorySlug,
  group,
  label,
  title,
  imageId,
}: {
  categorySlug: string;
  group: ImageGroup;
  label: string;
  title: string;
  imageId: string;
}) {
  const accent = tone(categorySlug);
  const schematic = group === "Schematics";
  const detail = group === "Details";
  const profile = label === "Profile";
  const span = unit(imageId);
  const fill = schematic ? "none" : accent;
  const stroke = schematic ? ink : accent;

  return (
    <svg
      viewBox="0 0 800 640"
      role="img"
      aria-label={`${title}, ${label}`}
      className="h-full w-full"
    >
      <rect width="800" height="640" fill={paper} />
      <circle cx="610" cy="120" r="90" fill={accent} opacity="0.08" />
      <ellipse
        cx={detail ? 430 : 390}
        cy="520"
        rx={detail ? 150 : 220}
        ry="18"
        fill={ink}
        opacity={schematic ? 0 : 0.08}
      />
      <g
        transform={
          detail
            ? "translate(400 340) scale(1.55) translate(-290 -250)"
            : profile
              ? "translate(70 40)"
              : "translate(40 20)"
        }
        fill={fill}
        stroke={stroke}
        strokeWidth={schematic ? 3 : 2}
        strokeLinejoin="round"
      >
        {categorySlug === "braking" && (
          <>
            <rect x="180" y="150" width="280" height="70" rx="30" />
            <rect x="210" y="230" width="220" height="150" rx="16" />
            <circle cx="250" cy="300" r="28" fill={paper} />
            <circle cx="320" cy="300" r="22" fill={paper} />
            <circle cx="385" cy="300" r="16" fill={paper} />
          </>
        )}
        {categorySlug === "wheels" && (
          <>
            <circle cx="320" cy="280" r="150" />
            <circle cx="320" cy="280" r="108" fill={paper} />
            <circle cx="320" cy="280" r="36" />
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <rect
                key={angle}
                x="308"
                y="160"
                width="24"
                height="120"
                rx="8"
                transform={`rotate(${angle} 320 280)`}
                fill={schematic ? "none" : accent}
              />
            ))}
          </>
        )}
        {categorySlug === "suspension" && (
          <>
            <rect x="250" y="120" width="140" height="36" rx="8" />
            <path d="M270 156 C300 190 340 190 370 156 L370 430 C340 396 300 396 270 430 Z" />
            <rect x="300" y="430" width="40" height="90" />
          </>
        )}
        {categorySlug === "lighting" && (
          <>
            <rect x="160" y="220" width="340" height="120" rx="60" />
            <circle cx="280" cy="280" r="42" fill={paper} />
            <circle cx="390" cy="280" r="28" fill={paper} />
            <path d="M500 250 h70 l30 30 l-30 30 h-70" fill={schematic ? "none" : accent} />
          </>
        )}
        {categorySlug === "cabin" && (
          <>
            <path d="M180 360 h240 l40 -40 v-80 h80 v160 h40 v40 H180 Z" />
            <rect x="230" y="180" width="150" height="110" rx="16" />
            <path d="M250 200 h90 v70 h-90 Z" fill={paper} />
          </>
        )}
        {categorySlug === "exhaust" && (
          <>
            <path d="M140 220 h120 l40 40 h80 l30 -30 h90" fill="none" strokeWidth="16" />
            <rect x="470" y="200" width="150" height="70" rx="30" />
            <circle cx="200" cy="220" r="10" fill={paper} />
          </>
        )}
      </g>
      {schematic && (
        <g fill="none" stroke={ink} strokeWidth="1.5">
          <path d="M120 560 H680" />
          <path d="M120 548 V572 M680 548 V572" />
          <text
            x="400"
            y="548"
            textAnchor="middle"
            fill={ink}
            stroke="none"
            fontSize="18"
            fontFamily="ui-sans-serif, system-ui"
          >
            {span} mm
          </text>
        </g>
      )}
      <text
        x="36"
        y="48"
        fill={ink}
        fontSize="18"
        fontFamily="ui-sans-serif, system-ui"
        letterSpacing="2"
      >
        {group.toUpperCase()} · {label.toUpperCase()}
      </text>
    </svg>
  );
}
