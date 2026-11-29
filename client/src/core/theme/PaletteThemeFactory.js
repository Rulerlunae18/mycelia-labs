import { ThemeFactory } from './ThemeFactory.js';
import { BoundaryStyle, CanvasStyle, EdgeStyle, LinkStyle, MarkStyle, NodeStyle } from './products.js';
import { inkOn, withAlpha } from './contrast.js';

// Спільна реалізація «з палітри»: конкретна фабрика лише називає себе і дає палітру.
export class PaletteThemeFactory extends ThemeFactory {
  constructor(name, label, palette) {
    super();
    if (new.target === PaletteThemeFactory) {
      throw new TypeError('PaletteThemeFactory є абстрактним класом');
    }
    this._name = name;
    this._label = label;
    this.p = palette;
  }

  get name() { return this._name; }
  get label() { return this._label; }

  createNodeStyle({ isRoot = false, selected = false } = {}) {
    const { p } = this;
    return new NodeStyle({
      fill: isRoot ? p.accent : p.node,
      stroke: selected || isRoot ? p.accent : p.nodeBorder,
      strokeWidth: selected ? 3 : 1.5,
      textColor: isRoot ? p.accentInk : p.text,
      fontSize: isRoot ? 15 : 13,
      fontWeight: isRoot ? 700 : 400,
    });
  }

  createEdgeStyle(depth = 1) {
    return new EdgeStyle({ stroke: this.p.edge, width: Math.max(1.4, 3.2 - depth * 0.6), opacity: 0.55 });
  }

  createMarkStyle(kind, key) {
    const fill = this.p[kind]?.[key] ?? this.p.edge;
    return new MarkStyle({ fill, ink: inkOn(fill) });
  }

  // Кольори областей беремо з палітри значків теми, вони вже підібрані під її фон
  createBoundaryStyle(index = 0) {
    const colors = Object.values(this.p.category);
    const color = colors[index % colors.length];
    return new BoundaryStyle({ stroke: color, fill: withAlpha(color, 0.08), labelColor: color });
  }

  // Зв'язки відрізняються від гілок кольором (другий акцент теми) і штрихом, щоб не плутались з деревом
  createLinkStyle({ selected = false } = {}) {
    const { p } = this;
    return new LinkStyle({
      stroke: selected ? p.accent : p.link, width: selected ? 2.6 : 1.8,
      labelColor: p.text, labelBg: p.canvas, selectedStroke: p.accent,
    });
  }

  createCanvasStyle() {
    const { p } = this;
    return new CanvasStyle({ background: p.canvas, dot: p.dot, accent: p.accent, ink: p.text });
  }
}
