/** Type scale — base 16px, ratio 1.25 (Major Third) */
export const typography = {
  base: 16,
  ratio: 1.25,
  levels: {
    1: { px: 62, rem: 3.875 },
    2: { px: 49, rem: 3.063 },
    3: { px: 39, rem: 2.438 },
    4: { px: 31, rem: 1.938 },
    5: { px: 25, rem: 1.563 },
    6: { px: 20, rem: 1.25 },
    7: { px: 16, rem: 1 },
    8: { px: 13, rem: 0.813 },
    9: { px: 10, rem: 0.625 },
  },
  h1: {
    sizePx: 62,
    lineHeightPx: 68,
    letterSpacing: "-1%",
    weight: 300,
  },
  roles: {
    display: 1,
    h1: 1,
    h2: 3,
    h3: 4,
    h4: 5,
    h5: 6,
    body: 7,
    small: 8,
    xsmall: 9,
  },
} as const;

export type TypeLevel = keyof typeof typography.levels;
export type TypeRole = keyof typeof typography.roles;
