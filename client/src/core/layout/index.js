import { BilateralLayoutStrategy } from './bilateral.js';
import { RadialLayoutStrategy } from './radial.js';
import { DEFAULT_OPTIONS, normalize } from './shared.js';
import { TreeLayoutStrategy } from './tree.js';

// Патерн Strategy. Кожна розкладка є нащадком LayoutStrategy і реалізує
// compute(root, options). Щоб додати нову розкладку, достатньо створити клас
// і додати його в список нижче: LayoutContext і рендерер не змінюються.
// (Сервер перевіряє назви окремо, тому нову назву треба додати і в validation.js.)
const STRATEGIES = [new RadialLayoutStrategy(), new TreeLayoutStrategy(), new BilateralLayoutStrategy()];

export const LAYOUTS = Object.fromEntries(STRATEGIES.map((strategy) => [strategy.name, strategy]));

export const LAYOUT_NAMES = Object.keys(LAYOUTS); // збігається з LAYOUTS на сервері
// Двостороння читається найкраще: класичний вигляд карти думок, компактна і
// не розповзається у кола, як радіальна (у радіальній довгі підписи розсувають кільця).
export const DEFAULT_LAYOUT = 'bilateral';

export function getLayoutStrategy(name) {
  return LAYOUTS[name] ?? LAYOUTS[DEFAULT_LAYOUT];
}

// Контекст патерна: тримає поточну стратегію, дозволяє міняти її на льоту
// і приводить результат до зручного вигляду (додатні координати, розмір полотна).
export class LayoutContext {
  constructor(name = DEFAULT_LAYOUT, options = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
    this.use(name);
  }

  use(name) {
    this.strategy = getLayoutStrategy(name);
    return this;
  }

  get name() {
    return this.strategy.name;
  }

  compute(root) {
    const rects = this.strategy.compute(root, this.options);
    return normalize(rects, this.options.padding);
  }
}

export { DEFAULT_OPTIONS };
export { LayoutStrategy } from './LayoutStrategy.js';
export { BilateralLayoutStrategy, RadialLayoutStrategy, TreeLayoutStrategy };
