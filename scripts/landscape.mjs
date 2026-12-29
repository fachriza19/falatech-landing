// Isometric pen drawing in world coordinates. The two sides share a horizon.
import { writeFileSync } from "node:fs";
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
function landscape(city) {
  let s = "";
  const point = ([x, y, z = 0]) => [
    +(city ? 408 - x + y : x - y + 8).toFixed(1),
    +((city ? 234 : 198) + (x + y) * 0.48 - z).toFixed(1),
  ];
  const line = (a, b, attr = "") =>
    (s += '<path d="M' + point(a) + "L" + point(b) + '" ' + attr + "/>");
  const face = (points, f = "var(--paper)") =>
    (s +=
      '<polygon points="' +
      points.map(point).join(" ") +
      '" fill="' +
      f +
      '"/>');
  const shade = "var(--shade)",
    ink = "var(--ink)";
  function box(x, y, z, w, d, h) {
    face(
      [
        [x + w, y, z],
        [x + w, y + d, z],
        [x + w, y + d, z + h],
        [x + w, y, z + h],
      ],
      shade,
    );
    face([
      [x, y + d, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x, y + d, z + h],
    ]);
    face([
      [x, y, z + h],
      [x + w, y, z + h],
      [x + w, y + d, z + h],
      [x, y + d, z + h],
    ]);
  }
  function tree(x, y, h) {
    line([x, y, 0], [x, y, h * 0.5], 'stroke-width="2"');
    const [a, b] = point([x, y]);
    for (let i = 0; i < 3; i++) {
      const z = b - h * (0.18 + i * 0.2),
        r = h * (0.21 - i * 0.032);
      s +=
        '<path fill="var(--paper)" d="M' +
        (a - r) +
        " " +
        z +
        "l" +
        r +
        " -" +
        h * 0.41 +
        " " +
        r +
        " " +
        h * 0.41 +
        "q-" +
        r +
        " " +
        r * 0.55 +
        " -" +
        r * 2 +
        ' 0Z"/><path fill="var(--shade)" d="M' +
        a +
        " " +
        (z + r * 0.24) +
        "v-" +
        h * 0.45 +
        "l" +
        r +
        " " +
        h * 0.41 +
        'Z"/>';
    }
  }
  function tower(x, y, w, d, h) {
    box(x, y, 0, w, d, h);
    for (let z = 9; z < h - 6; z += 12) {
      for (let j = 4; j < w - 4; j += 7)
        face(
          [
            [x + j, y + d, z],
            [x + j + 3, y + d, z],
            [x + j + 3, y + d, z + 6],
            [x + j, y + d, z + 6],
          ],
          shade,
        );
      line([x + w, y + 2, z], [x + w, y + d - 2, z]);
      line([x + w, y + 2, z + 6], [x + w, y + d - 2, z + 6]);
    }
    box(x + 3, y + 3, h, w - 6, d - 6, 3);
    box(x + 7, y + 6, h + 3, 12, 10, 7);
    line([x + 12, y + 12, h + 10], [x + 12, y + 12, h + 35]);
  }
  function barn(x, y, w, d, h) {
    box(x, y, 0, w, d, h);
    for (let j = 0; j < d; j += 4) line([x + w, y + j, 0], [x + w, y + j, h]);
    for (let j = 0; j < w; j += 4) line([x + j, y + d, 0], [x + j, y + d, h]);
    for (const k of [0, 1]) {
      const a = x + w / 2 - 23 + 23 * k;
      box(a, y + d, 0, 23, 2, h - 6);
      line([a, y + d + 2, 0], [a + 23, y + d + 2, h - 6]);
      line([a + 23, y + d + 2, 0], [a, y + d + 2, h - 6]);
    }
    face([
      [x, y + d, h],
      [x + w, y + d, h],
      [x + w / 2, y + d, h + 31],
    ]);
    box(x + w / 2 - 6, y + d, h + 4, 12, 1, 10);
    for (let j = 0; j < 3; j++) box(x + w, y + 9 + j * 22, 17, 2, 13, 12);
    for (const i of [-1, 1]) {
      const a = x + w / 2,
        b = a + i * (w / 2 + 5);
      face(
        [
          [a, y - 5, h + 32],
          [a, y + d + 6, h + 32],
          [b, y + d + 6, h - 2],
          [b, y - 5, h - 2],
        ],
        i === 1 ? shade : undefined,
      );
      for (let j = -2; j <= d + 5; j += 5)
        line([a, y + j, h + 32], [b, y + j, h - 2]);
      line([a, y + d + 6, h + 30], [b, y + d + 6, h - 4], 'stroke-width="2"');
    }
  }
  function silo(x, y, h) {
    const [a, b] = point([x, y]);
    s +=
      '<g transform="translate(' +
      a +
      " " +
      b +
      ')" fill="var(--paper)"><path d="M-22 0v-' +
      h +
      "q22 -44 44 0v" +
      h +
      'q-22 19 -44 0Z"/>';
    for (let j = 5; j <= h; j += 5)
      s += '<path d="M-22 -' + j + 'q22 18 44 0" fill="none"/>';
    s +=
      '<path d="M8 3v-' +
      h +
      "m5 0v" +
      h +
      '"/>' +
      range(14, (i) => '<path d="M8 -' + i * 6 + 'h5"/>') +
      "</g>";
  }
  s += '<g opacity=".21">';
  for (let i = -300; i < 470; i += 30) {
    line([i, -350], [i, 390]);
    line([-300, i], [450, i]);
  }
  s += '</g><g opacity=".6">';
  for (let j = 0; j < 10; j++) {
    const a = city ? 45 : 15;
    line([a + j * 7, -200], [a + j * 7, -55]);
    line([185 + j * 7, -53], [185 + j * 7, 47]);
    line([4 + j * 8, 88], [4 + j * 8, 200]);
  }
  s += "</g>";
  if (city) {
    tower(-48, -135, 50, 40, 80);
    tower(7, -115, 56, 40, 140);
    tower(76, -100, 38, 35, 71);
    for (let i = 0; i < 4; i++) tree(112 + i * 11, -69, 40 + (i % 2) * 12);
    tower(-30, -57, 60, 58, 55);
    for (let i = 0; i < 2; i++) {
      const x = 48 + i * 59;
      box(x, -48, 0, 59, 54, 51);
      box(x - 2, -50, 50, 63, 58, 4);
      box(x + 4, -44, 54, 51, 46, 1);
      box(x + 6, 6, 0, 18, 2, 26);
      box(x + 27, 6, 5, 26, 2, 21);
      for (let j = 0; j < 10; j++) {
        const a = x + j * 5.8;
        face(
          [
            [a, 6, 37],
            [a + 5.8, 6, 37],
            [a + 5.8, 19, 30],
            [a, 19, 30],
          ],
          j % 2 ? shade : undefined,
        );
        face(
          [
            [a, 19, 30],
            [a + 5.8, 19, 30],
            [a + 5.8, 19, 26],
            [a, 19, 26],
          ],
          j % 2 ? ink : undefined,
        );
      }
      box(x + 11, 6, 40, 37, 1, 7);
    }
    for (let j = 0; j < 5; j++) tree(15 + j * 41, 31, 36 + (j % 2) * 12);
  } else {
    for (let j = 0; j < 6; j++) tree(j * 19, -112, 65 - j * 5);
    silo(-5, -48, 90);
    silo(43, -59, 75);
    barn(51, -34, 84, 72, 42);
    for (let j = 0; j < 3; j++) tree(158 + j * 15, -21 + j * 9, 56 - j * 9);
    for (const z of [6, 12]) {
      line([5, 85, z], [200, 85, z], 'stroke-width="1.6"');
      line([200, 85, z], [200, 7, z], 'stroke-width="1.6"');
    }
    for (let j = 0; j <= 10; j++) box(4 + j * 19.5, 85, 0, 2, 2, 16);
    for (let j = 0; j < 4; j++) box(200, 7 + j * 19.5, 0, 2, 2, 16);
    tree(38, 45, 58);
    tree(58, 62, 43);
  }
  s += '<g stroke-width="1.3" stroke-dasharray="4 5">';
  const nodes = [
    [10, -216],
    [155, -216],
    [155, -95],
    [272, -95],
    [272, 27],
    [386, 27],
  ];
  nodes.slice(1).forEach((p, i) => line(nodes[i], p));
  s += "</g>";
  for (const n of [nodes[1], nodes[3], nodes[4]]) {
    const [a, b] = point(n);
    s +=
      '<circle cx="' +
      a +
      '" cy="' +
      b +
      '" r="6" fill="var(--paper)"/><circle cx="' +
      a +
      '" cy="' +
      b +
      '" r="3" fill="var(--ink)"/>';
  }
  writeFileSync(
    "public/" + (city ? "city" : "farm") + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 416 430" style="--paper:#fafaf8;--shade:#dae6ff;--ink:#4671de" stroke="#4671de" stroke-width=".85" stroke-linejoin="round" fill="none">' +
      s
        .replaceAll("var(--paper)", "#fafaf8")
        .replaceAll("var(--shade)", "#dae6ff")
        .replaceAll("var(--ink)", "#4671de") +
      "</svg>",
  );
}
landscape(false);
landscape(true);
