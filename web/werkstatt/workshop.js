'use strict';
// Develop a frustum into equal annular sectors. A and B are circumference,
// height is the axial distance. One panel is traced several times on paper.
function pattern(a, b, height, minPanels = 2) {
  const delta = Math.abs(b - a) / (2 * Math.PI);
  const slant = Math.hypot(height, delta);
  const arc = 2 * Math.PI * delta / slant;
  for (let count = minPanels; count <= 12; count++) {
    const half = arc / (2 * count);
    if (half >= Math.PI / 2) continue;
    const outer = Math.max(a, b), inner = Math.min(a, b);
    // sin² instead of 1-cos avoids cancellation for nearly equal radii.
    const inset = c => arc ? c / arc * 2 * Math.sin(half / 2) ** 2 : 0;
    const reach = c => arc ? c / arc * Math.sin(half) : c / (2 * count);
    const width = 2 * reach(outer), depth = slant + inset(inner);
    if (width > 178 || depth > 232) continue;
    const y = 33 + (232 - depth) / 2;
    const edge = (c, offset, sign) => {
      const x = reach(c);
      const end = offset + inset(c);
      return (arc ? 'A ' + c / arc + ' ' + c / arc + ' 0 0 ' + (sign > 0 ? 1 : 0) : 'L') +
        ' ' + (105 + sign * x) + ' ' + end;
    };
    const path = 'M ' + (105 - reach(outer)) + ' ' + (y + inset(outer)) + ' ' +
      edge(outer, y, 1) + ' L ' + (105 + reach(inner)) + ' ' + (y + depth) + ' ' +
      edge(inner, y + slant, -1) + ' Z';
    return {path, count, width, depth, y, slant, arc, first: b > a ? 'B' : 'A'};
  }
  return null;
}

// Each pair of measured rings describes a separate frustum. Long segments
// get intermediate registration lines, never a different print scale.
function patternPages(rings, distances) {
  if (rings.length !== distances.length + 1 || distances.length < 1 ||
      ![...rings,...distances].every(n => Number.isInteger(n) && n > 0 && n <= 1000)) return null;
  const pages = [];
  for (let i = 0; i < distances.length; i++) {
    const start = rings[i], end = rings[i+1], length = distances[i];
    const first = String.fromCharCode(65+i), last = String.fromCharCode(66+i);
    const pieces = pattern(start,end,length) ? 1 :
      Math.ceil(Math.hypot(length,(end-start)/(2*Math.PI))/205);
    const circumference = j => start + (end-start)*j/pieces;
    const mark = j => j === 0 ? first : j === pieces ? last : first + j;
    for (let j = 0; j < pieces; j++) {
      pages.push({a:circumference(j), b:circumference(j+1), height:length/pieces,
        from:mark(j), to:mark(j+1)});
    }
  }
  // Align the sides of each panel at the intermediate rings, even when the
  // calf is much wider than the ankle or the taper changes direction.
  for (let count = 2; count <= 12; count++) {
    const panels = pages.map(({a,b,height}) => pattern(a,b,height,count));
    if (panels.every(p => p?.count === count)) {
      return pages.map((page,i) => ({...page,...panels[i]}));
    }
  }
  return null;
}

// A single open plate. Keep the handwritten pattern's straight edges and
// centre line. The paper test determines the final shape of the corners.
function openPlate(a, b, height) {
  if (![a,b,height].every(n => Number.isInteger(n) && n > 0) ||
      Math.max(a,b) / 2 > 178 || height > 232) return null;
  const y = 33 + (232 - height) / 2;
  const path = `M ${105-b/4} ${y} H ${105+b/4} L ${105+a/4} ${y+height} H ${105-a/4} Z`;
  return [{a, b, height, from:'A', to:'B', path, count:1, y, slant:height, first:'B'}];
}

function sheets(width, length, partWidth, partLength, pieces, stock) {
  const row = (w, l) => Math.floor(width / w) * Math.floor(length / l);
  const direct = row(partWidth, partLength), rotated = row(partLength, partWidth);
  const perSheet = Math.max(direct, rotated);
  if (!perSheet) return null;
  const total = Math.ceil(pieces / perSheet);
  return {perSheet, total, buy: Math.max(0, total - stock), rotate: rotated > direct};
}

function helmet(space, measure, left, right) {
  return Math.round((space - measure - left - right) * 100) / 100;
}

function bands(way, fold, extra, count, stock) {
  const cut = way + 2 * fold + extra;
  const total = cut * count;
  return {cut, total, buy: Math.max(0, count - Math.floor(stock / cut)) * cut};
}

function filament(sliced, samples, stock, unit) {
  const need = Math.max(0, sliced + samples - stock);
  return {need, rolls: Math.ceil(need / unit)};
}

if (typeof module === 'object' && module.exports) module.exports = {pattern, patternPages, openPlate, sheets, helmet, bands, filament};
