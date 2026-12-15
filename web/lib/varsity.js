import { COL, DEF } from './jacket';

/** Default design for the varsity design lab */
export const VARSITY_DEF = {
  ...structuredClone(DEF),
  style: 'varsity',
  leatherType: 'cow',
  colorName: 'Black',
  color: '#14110f',
  collar: 'Notch',
};

/** Builds shown in the STYLE tab (varsity-only lab) */
export const VARSITY_BUILDS = [
  {
    id: 'wool-leather',
    n: 'Wool & leather',
    p: 279,
    leatherType: 'cow',
    collar: 'Notch',
    blurb: 'Classic letterman — melton look with cowhide sleeves',
  },
  {
    id: 'lamb',
    n: 'Lambskin sleeves',
    p: 359,
    leatherType: 'lamb',
    collar: 'Notch',
    blurb: 'Softer sleeve hand with premium lambskin',
  },
  {
    id: 'buffalo',
    n: 'Heritage buffalo',
    p: 339,
    leatherType: 'buff',
    collar: 'Notch',
    blurb: 'Thicker character leather for a vintage team look',
  },
  {
    id: 'retro',
    n: 'Retro stand collar',
    p: 279,
    leatherType: 'cow',
    collar: 'Stand',
    blurb: 'Stand collar letterman silhouette',
  },
  {
    id: 'vegan',
    n: 'Vegan varsity',
    p: 219,
    leatherType: 'pu',
    collar: 'Notch',
    blurb: 'Animal-free sleeves, same letterman shape',
  },
];

export const TYPE_PRESETS = {
  'wool-leather': { leatherType: 'cow', collar: 'Notch' },
  'all-leather': { leatherType: 'cow', collar: 'Notch', finish: 'Matte' },
  'all-wool': { leatherType: 'cow', collar: 'Notch' },
  retro: { leatherType: 'cow', collar: 'Stand' },
};

export function designFromProduct(p) {
  if (!p) return structuredClone(VARSITY_DEF);
  return {
    ...structuredClone(VARSITY_DEF),
    style: 'varsity',
    leatherType: p.leather || 'cow',
    colorName: p.color_name || 'Black',
    color: COL[p.color_name] || '#14110f',
  };
}

export function applyTypePreset(design, type) {
  const preset = TYPE_PRESETS[type];
  if (!preset) return design;
  return { ...design, ...preset, style: 'varsity' };
}
