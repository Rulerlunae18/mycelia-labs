import {
  BerryThemeFactory, EywaThemeFactory, ForestThemeFactory, OceanThemeFactory, PaperThemeFactory,
} from './concrete.js';

// Реєстр: щоб додати тему, треба написати клас фабрики і додати його в цей список
const FACTORIES = [
  new EywaThemeFactory(),
  new BerryThemeFactory(),
  new ForestThemeFactory(),
  new PaperThemeFactory(),
  new OceanThemeFactory(),
];

export const THEMES = Object.fromEntries(FACTORIES.map((factory) => [factory.name, factory]));

export const THEME_NAMES = Object.keys(THEMES); // збігається з THEMES на сервері
export const DEFAULT_THEME = 'eywa';

// Невідома назва (наприклад, «default» зі старих карт) дає тему за замовчуванням
export const getTheme = (name) => THEMES[name] ?? THEMES[DEFAULT_THEME];

export { ThemeFactory } from './ThemeFactory.js';
export { PaletteThemeFactory } from './PaletteThemeFactory.js';
export {
  BerryThemeFactory, EywaThemeFactory, ForestThemeFactory, OceanThemeFactory, PaperThemeFactory,
};
