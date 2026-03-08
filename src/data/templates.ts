export type LayoutType = 'centered' | 'split' | 'portrait' | 'elegant' | 'modern';
export type PatternType = 'geometric' | 'floral' | 'minimal' | 'stars' | 'arabesque';

export interface Template {
    id: number;
    name: string;
    category: string;
    bg: string;
    bgStart: string;
    bgEnd: string;
    accent: string;
    textColor: string;
    secondaryColor: string;
    borderColor: string;
    layout: LayoutType;
    pattern: PatternType;
}

const colorSchemes = [
    { category: 'Emerald Gold', bgStart: '#064e3b', bgEnd: '#047857', accent: '#fbbf24', textColor: '#ffffff', secondaryColor: '#a7f3d0', borderColor: '#fbbf24' },
    { category: 'Royal Purple', bgStart: '#4c1d95', bgEnd: '#7c3aed', accent: '#fcd34d', textColor: '#ffffff', secondaryColor: '#ede9fe', borderColor: '#fcd34d' },
    { category: 'Midnight Blue', bgStart: '#1e3a5f', bgEnd: '#1e40af', accent: '#93c5fd', textColor: '#ffffff', secondaryColor: '#bfdbfe', borderColor: '#93c5fd' },
    { category: 'Teal Cream', bgStart: '#0f766e', bgEnd: '#0d9488', accent: '#fde68a', textColor: '#ffffff', secondaryColor: '#ccfbf1', borderColor: '#fde68a' },
    { category: 'Rose Pink', bgStart: '#be185d', bgEnd: '#db2777', accent: '#fde68a', textColor: '#ffffff', secondaryColor: '#fce7f3', borderColor: '#fde68a' },
    { category: 'Forest Bronze', bgStart: '#14532d', bgEnd: '#166534', accent: '#d97706', textColor: '#ffffff', secondaryColor: '#dcfce7', borderColor: '#d97706' },
    { category: 'Navy Coral', bgStart: '#1e3a5f', bgEnd: '#1e3a8a', accent: '#fb923c', textColor: '#ffffff', secondaryColor: '#dbeafe', borderColor: '#fb923c' },
    { category: 'Burgundy Gold', bgStart: '#7f1d1d', bgEnd: '#991b1b', accent: '#fbbf24', textColor: '#ffffff', secondaryColor: '#fee2e2', borderColor: '#fbbf24' },
    { category: 'Slate Amber', bgStart: '#1e293b', bgEnd: '#334155', accent: '#f59e0b', textColor: '#ffffff', secondaryColor: '#cbd5e1', borderColor: '#f59e0b' },
    { category: 'Indigo Orange', bgStart: '#312e81', bgEnd: '#3730a3', accent: '#fb923c', textColor: '#ffffff', secondaryColor: '#e0e7ff', borderColor: '#fb923c' },
    { category: 'Charcoal Mint', bgStart: '#111827', bgEnd: '#1f2937', accent: '#34d399', textColor: '#ffffff', secondaryColor: '#d1fae5', borderColor: '#34d399' },
    { category: 'Crimson Silver', bgStart: '#7f1d1d', bgEnd: '#b91c1c', accent: '#e2e8f0', textColor: '#ffffff', secondaryColor: '#fecaca', borderColor: '#e2e8f0' },
    { category: 'Olive Gold', bgStart: '#365314', bgEnd: '#4d7c0f', accent: '#fbbf24', textColor: '#ffffff', secondaryColor: '#d9f99d', borderColor: '#fbbf24' },
    { category: 'Cobalt White', bgStart: '#1d4ed8', bgEnd: '#2563eb', accent: '#ffffff', textColor: '#ffffff', secondaryColor: '#bfdbfe', borderColor: '#ffffff' },
    { category: 'Plum Copper', bgStart: '#701a75', bgEnd: '#86198f', accent: '#c47c29', textColor: '#ffffff', secondaryColor: '#fae8ff', borderColor: '#c47c29' },
    { category: 'Dark Teal Pink', bgStart: '#134e4a', bgEnd: '#0f766e', accent: '#f472b6', textColor: '#ffffff', secondaryColor: '#ccfbf1', borderColor: '#f472b6' },
    { category: 'Chocolate Cream', bgStart: '#451a03', bgEnd: '#78350f', accent: '#fde68a', textColor: '#ffffff', secondaryColor: '#fef3c7', borderColor: '#fde68a' },
    { category: 'Sky Blue', bgStart: '#0369a1', bgEnd: '#0284c7', accent: '#fbbf24', textColor: '#ffffff', secondaryColor: '#bae6fd', borderColor: '#fbbf24' },
    { category: 'Black Gold', bgStart: '#000000', bgEnd: '#1c1917', accent: '#fbbf24', textColor: '#ffffff', secondaryColor: '#d4af37', borderColor: '#fbbf24' },
    { category: 'Sage Green', bgStart: '#0d4429', bgEnd: '#065f46', accent: '#86efac', textColor: '#ffffff', secondaryColor: '#bbf7d0', borderColor: '#86efac' },
];

const layouts: LayoutType[] = ['centered', 'split', 'portrait', 'elegant', 'modern'];
const patterns: PatternType[] = ['geometric', 'floral', 'minimal', 'stars', 'arabesque'];

export const templates: Template[] = Array.from({ length: 100 }, (_, i) => {
    const scheme = colorSchemes[Math.floor(i / 5)];
    const layout = layouts[i % 5];
    const pattern = patterns[i % 5];

    return {
        id: i + 1,
        name: `${scheme.category} – ${layout.charAt(0).toUpperCase() + layout.slice(1)}`,
        category: scheme.category,
        bg: `linear-gradient(135deg, ${scheme.bgStart} 0%, ${scheme.bgEnd} 100%)`,
        bgStart: scheme.bgStart,
        bgEnd: scheme.bgEnd,
        accent: scheme.accent,
        textColor: scheme.textColor,
        secondaryColor: scheme.secondaryColor,
        borderColor: scheme.borderColor,
        layout,
        pattern,
    };
});
