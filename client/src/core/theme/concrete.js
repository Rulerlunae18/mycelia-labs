import { PaletteThemeFactory } from './PaletteThemeFactory.js';

const DARK_MARKS = {
  category: { idea: '#f4c95d', task: '#7ee0a4', question: '#7aa8ff', info: '#9fb4c7', risk: '#ff8a6b', decision: '#c79bff' },
  priority: { low: '#8fa89a', normal: '#7aa8ff', high: '#ffb454', urgent: '#ff6b6b' },
};
const LIGHT_MARKS = {
  category: { idea: '#b7791f', task: '#1f8a56', question: '#2f62d1', info: '#51697d', risk: '#c2410c', decision: '#7c3aed' },
  priority: { low: '#64748b', normal: '#2f62d1', high: '#b45309', urgent: '#c81e1e' },
};

// Конкретні фабрики: кожна задає свою палітру, тож усі її продукти узгоджені між собою.
//
// «Ейва»: нічна Пандора. Бірюзове світіння вузлів і неоново-рожеві зв'язки, як флора, що світиться в темряві.
export class EywaThemeFactory extends PaletteThemeFactory {
  constructor() {
    super('eywa', 'Ейва', {
      canvas: '#060d1a', dot: 'rgba(61, 245, 224, 0.13)', node: '#0c1b30', nodeBorder: '#1f4d63',
      text: '#e3f9fc', accent: '#3df5e0', accentInk: '#021a1c', edge: '#2aa8b5', link: '#ff6bd6', ...DARK_MARKS,
    });
  }
}

// Родини: ейва (за замовчуванням), ягоди, ліс, папір світла, океан.
// «Ягоди»: темна листя-палітра з лавандовим світінням; зв'язки теплі, щоб виділялись на холодному тлі.
export class BerryThemeFactory extends PaletteThemeFactory {
  constructor() {
    super('berry', 'Ягоди', {
      canvas: '#161d1a', dot: 'rgba(179, 162, 238, 0.11)', node: '#212d28', nodeBorder: '#3b4e45',
      text: '#e8f1f0', accent: '#b3a2ee', accentInk: '#15102a', edge: '#6b8c88', link: '#f0b87a', ...DARK_MARKS,
    });
  }
}

export class ForestThemeFactory extends PaletteThemeFactory {
  constructor() {
    super('forest', 'Ліс', {
      canvas: '#16221c', dot: 'rgba(126, 224, 164, 0.12)', node: '#1d2d25', nodeBorder: '#2f4a3b',
      text: '#e6efe9', accent: '#7ee0a4', accentInk: '#0a1f14', edge: '#7ee0a4', link: '#f4c95d', ...DARK_MARKS,
    });
  }
}

export class PaperThemeFactory extends PaletteThemeFactory {
  constructor() {
    super('paper', 'Папір', {
      canvas: '#f6f1e7', dot: 'rgba(90, 70, 40, 0.14)', node: '#fffaf0', nodeBorder: '#cdbd9f',
      text: '#2b2418', accent: '#1f6f50', accentInk: '#ffffff', edge: '#8a7a5c', link: '#b7791f', ...LIGHT_MARKS,
    });
  }
}

export class OceanThemeFactory extends PaletteThemeFactory {
  constructor() {
    super('ocean', 'Океан', {
      canvas: '#0f1b2d', dot: 'rgba(120, 180, 255, 0.12)', node: '#162a45', nodeBorder: '#2d4a73',
      text: '#e4edf9', accent: '#6cb4ff', accentInk: '#06182e', edge: '#6cb4ff', link: '#ffb454', ...DARK_MARKS,
    });
  }
}
