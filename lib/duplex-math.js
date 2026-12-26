// Measurements are read on the upright reverse side. A visible front dot
// marks where the back target should be, in the back page's coordinate frame.
(() => {
  'use strict';
  const round = value => Math.round(value * 100) / 100 || 0;
  function measure(value) {
    if (typeof value === 'string') {
      value = value.trim().replace('\u2212','-').replace(',', '.');
      if (!/^[+-]?(?:\d+(?:\.\d)?|\.\d)$/.test(value)) throw Error('Enter millimetres to one decimal place.');
      value = Number(value);
    }
    if (!Number.isFinite(value) || Math.abs(value) > 5 || Math.abs(value * 10 - Math.round(value * 10)) > 1e-8)
      throw Error('Read from −5 to +5 mm, to one decimal place.');
    return value || 0;
  }
  // A translation can only move the range. The center of its extremes
  // minimises the worst error along each axis. The editor accepts tenths.
  function fit(sheets) {
    if (!Array.isArray(sheets) || ![1,2].includes(sheets.length))
      throw Error('Use one or two uncorrected sheets.');
    const data = Array.from(sheets, sheet => {
      if (!Array.isArray(sheet) || sheet.length !== 4) throw Error('Measure all four corners.');
      return Array.from(sheet, pair => {
        if (!Array.isArray(pair) || pair.length !== 2) throw Error('Read X and Y at each corner.');
        return [measure(pair[0]), measure(pair[1])];
      });
    });
    const rows = data.flat();
    const axes = [0,1].map(i => {
      const values = rows.map(p => p[i]), lo = Math.min(...values), hi = Math.max(...values);
      const tenths = Math.round((lo + hi) * 10);
      const shift = (Math.sign(tenths) * Math.round(Math.abs(tenths) / 2) / 10) || 0;
      return {shift, low:lo, high:hi, residual:round(Math.max(hi - shift, shift - lo))};
    });
    const [x,y] = axes;
    const repeat = data.length === 2 ? round(Math.max(...data[0].flatMap((row,j) =>
      row.map((v,i) => Math.abs(v - data[1][j][i]))))) : null;
    const options = axes.some(a => Math.abs(a.shift) > 4) ? 'range'
      : axes.some(a => a.residual > 0.5) || repeat > 0.5 ? 'variable'
      : !x.shift && !y.shift ? 'zero' : 'adjust';
    return {x,y,repeat,options};
  }
  globalThis.PeelDuplexMath = {measure,fit};
})();
