import fs from 'node:fs';
import path from 'node:path';
import { imageSize } from 'image-size';
import { mediaKind } from '../components/Media';

// Width / height of a media item: from `ratio` if given ("4 / 3"),
// otherwise read from the image file itself; videos default to 16:9.
export function aspect(item) {
  if (item.ratio) {
    const [w, h] = String(item.ratio).split('/').map((n) => parseFloat(n));
    if (w && h) return w / h;
  }
  if (mediaKind(item.src) === 'image' && item.src?.startsWith('/')) {
    try {
      const { width, height } = imageSize(fs.readFileSync(path.join(process.cwd(), 'public', item.src)));
      if (width && height) return width / height;
    } catch {}
  }
  return 16 / 9;
}

// Packs pictures into rows. A row is full once the sum of its aspect ratios
// reaches the target, so wide shots get a row to themselves, portraits pair up
// and squares sit in threes. Every picture in a row ends up the same height,
// and every row spans the full width.
export function layoutRows(items, target = 3.2) {
  const withA = items.map((it) => ({ ...it, a: aspect(it) }));
  const rows = [];
  let row = [], sum = 0;
  withA.forEach((it) => {
    if (row.length && (sum + it.a > target * 1.35 || row.length === 3)) {
      rows.push(row); row = []; sum = 0;
    }
    row.push(it); sum += it.a;
    if (sum >= target) { rows.push(row); row = []; sum = 0; }
  });
  if (row.length) rows.push(row);
  return rows;
}
