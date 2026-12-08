import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}. Book a Santa visit.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse can't use next/font, so the heading font is read from a local file.
const caprasimo = await readFile(join(process.cwd(), "assets/fonts/Caprasimo-Regular.ttf"));

const velvet = "#a3162a";
const velvetDeep = "#7c0f1f";
const coal = "#1b1716";
const brass = "#dba844";
const stitch = "rgba(255, 255, 255, 0.18)";

const snow = [
  { left: 700, top: 70, size: 14 },
  { left: 830, top: 190, size: 9 },
  { left: 935, top: 96, size: 18 },
  { left: 1040, top: 270, size: 12 },
  { left: 1110, top: 140, size: 8 },
  { left: 760, top: 330, size: 10 },
  { left: 965, top: 372, size: 15 },
];

const [firstName, ...restOfName] = site.name.split(" ");

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: velvet,
          color: "#fff",
        }}
      >
        {snow.map((flake) => (
          <div
            key={`${flake.left}-${flake.top}`}
            style={{
              position: "absolute",
              left: flake.left,
              top: flake.top,
              width: flake.size,
              height: flake.size,
              borderRadius: flake.size,
              background: "#fff",
              opacity: 0.7,
            }}
          />
        ))}

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "58px 76px 0",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Caprasimo",
              fontSize: 190,
              lineHeight: 0.86,
            }}
          >
            <span>{firstName}</span>
            <span>{restOfName.join(" ")}</span>
          </div>
          <div style={{ marginTop: 34, fontSize: 50 }}>Book a Santa visit</div>
        </div>

        <div style={{ height: 88, display: "flex", background: coal }}>
          <div style={{ position: "absolute", left: 0, top: 9, width: 1200, height: 2, background: stitch }} />
          <div style={{ position: "absolute", left: 0, top: 77, width: 1200, height: 2, background: stitch }} />
        </div>
        <div style={{ height: 44, display: "flex", background: velvetDeep }} />

        <div
          style={{
            position: "absolute",
            left: 880,
            top: 472,
            width: 172,
            height: 140,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `14px solid ${brass}`,
            borderRadius: 18,
            background: coal,
          }}
        >
          <div style={{ width: 80, height: 12, borderRadius: 6, background: brass }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Caprasimo", data: caprasimo, style: "normal", weight: 400 }],
    },
  );
}
