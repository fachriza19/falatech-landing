import sharp from "sharp";
import { writeFileSync } from "node:fs";
const f =
  '<path d="M0 10 7 0H36L29 10ZM0 23 7 13H28L21 23ZM0 36 7 26H17L10 36Z"/>';
for (const [name, color] of [
  ["primary", "#315efb"],
  ["mono", "currentColor"],
  ["white", "#fff"],
]) {
  const mark =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="' +
    color +
    '">' +
    f +
    "</svg>";
  writeFileSync("public/branding/" + name + ".svg", mark);
  if (name === "primary") writeFileSync("public/favicon.svg", mark);
}
await sharp(
  Buffer.from(
    '<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" fill="#315efb"/><g transform="translate(36 36) scale(3)" fill="white">' +
      f +
      "</g></svg>",
  ),
)
  .png()
  .toFile("public/apple.png");
