export function buildQrRects(seedKey) {
  const size = 21;
  const rects = [];
  const finder = (ox, oy) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        const border = x === 0 || x === 6 || y === 0 || y === 6;
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        if (border || core) rects.push({ x: ox + x, y: oy + y });
      }
    }
  };
  finder(0, 0);
  finder(size - 7, 0);
  finder(0, size - 7);
  let seed = 1337;
  for (let i = 0; i < seedKey.length; i++) seed = (seed * 31 + seedKey.charCodeAt(i)) % 99991;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inFinder = (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
      if (inFinder) continue;
      seed = (seed * 48271) % 2147483647;
      if (seed % 11 < 5) rects.push({ x, y });
    }
  }
  return rects;
}

export function calculateRegistrationFee(event, memberCount, participationType = 'intra') {
  if (event.feeType === 'tiered') {
    if (memberCount <= 1) return 100;
    if (memberCount === 2) return 200;
    if (memberCount <= 5) return 250;
    return 250 + (memberCount - 5) * 50;
  }
  if (event.feeType === 'team') return event.fee;
  const unitFee = participationType === 'inter' && event.interFee ? event.interFee : event.fee;
  return unitFee * memberCount;
}
