// Ядро предметної області: патерн Composite, «складений елемент».
// Без залежностей від Vue і браузера, тому тестується звичайним Vitest.
//
// Вузол складається з дочірніх вузлів і вкладених файлів (листя шаблону).
// Вузол без дітей лишається тим самим класом: під час редагування він
// постійно змінює роль (додали дитину, видалили останню).
import { AttachmentLeaf } from './AttachmentLeaf.js';
import { MapComponent } from './MapComponent.js';

export class TreeNode extends MapComponent {
  constructor({ id, text = '', collapsed = false, ...extra } = {}) {
    super(id);
    this.text = text;
    this.collapsed = collapsed;
    this.extra = extra; // style, category, priority, order... не потрібні ядру
    this.children = []; // дочірні вузли
    this.files = []; // вкладення
    for (const row of extra.attachments ?? []) this.add(new AttachmentLeaf(row));
  }

  get isRoot() {
    return this.parent === null;
  }

  get isLeaf() {
    return this.children.length === 0;
  }

  get depth() {
    let d = 0;
    for (let n = this.parent; n; n = n.parent) d += 1;
    return d;
  }

  // Список, у якому живе частина: вкладення і дочірні вузли тримаються окремо,
  // щоб розкладка й рендерер бачили в children лише вузли
  listFor(part) {
    return part instanceof AttachmentLeaf ? this.files : this.children;
  }

  parts() {
    return [...this.children, ...this.files];
  }

  add(part, index) {
    if (part.contains(this)) {
      throw new Error('Не можна зробити вузол нащадком самого себе');
    }
    part.parent?.remove(part);
    const list = this.listFor(part);
    list.splice(index ?? list.length, 0, part);
    part.parent = this;
    return part;
  }

  remove(part) {
    const list = this.listFor(part);
    const i = list.indexOf(part);
    if (i === -1) return false;
    list.splice(i, 1);
    part.parent = null;
    return true;
  }

  // Переміщення вузла разом із піддеревом під нового батька
  moveTo(newParent, index) {
    if (this.isRoot) throw new Error('Корінь карти не можна переміщувати');
    return newParent.add(this, index);
  }

  // Обхід у глибину, спершу вузол, потім діти
  *walk() {
    yield this;
    for (const child of this.children) yield* child.walk();
  }

  // Кількість вузлів у піддереві, включно з цим
  size() {
    return 1 + this.children.reduce((sum, c) => sum + c.size(), 0);
  }

  // Операція Composite: власний вузол плюс підсумки всіх частин
  summary() {
    return this.parts().reduce(
      (total, part) => {
        const { nodes, files, bytes } = part.summary();
        return { nodes: total.nodes + nodes, files: total.files + files, bytes: total.bytes + bytes };
      },
      { nodes: 1, files: 0, bytes: 0 },
    );
  }

  // Кількість вузлів, видимих на полотні: нащадки згорнутих гілок не рахуються
  visibleSize() {
    if (this.collapsed) return 1;
    return 1 + this.children.reduce((sum, c) => sum + c.visibleSize(), 0);
  }

  find(id) {
    for (const node of this.walk()) if (node.id === id) return node;
    return null;
  }

  toggle() {
    this.collapsed = !this.collapsed;
  }

  // Будує дерево з плоского списку рядків БД: { id, parentId, order, ... }
  static fromFlat(rows) {
    const byId = new Map(rows.map((r) => [r.id, new TreeNode(r)]));
    let root = null;
    const sorted = [...rows].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    for (const row of sorted) {
      const node = byId.get(row.id);
      if (row.parentId == null) {
        root ??= node;
      } else {
        byId.get(row.parentId)?.add(node);
      }
    }
    return root;
  }
}
