const benchMap = new Map();

export const BENCH = { enabled: false };

export const bench = (mark: any) => {
  if (!BENCH.enabled) return;
  benchMap.set(mark, new Date().getTime());
};

export const benchEnd = (mark: any) => {
  if (!BENCH.enabled) return;
  if (benchMap.has(mark)) {
    const tte = new Date().getTime() - benchMap.get(mark);
    console.log(`## ${mark} -> ${tte}`);
  }
};

export const benchLog = (s: string) => {
  if (!BENCH.enabled) return;
  console.log(s);
};
