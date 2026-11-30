import { describe, expect, it } from 'vitest';
import { computed, ref } from 'vue';
import { AttachmentLeaf } from './AttachmentLeaf.js';
import { removalMessage } from './attachments.js';
import { MapComponent } from './MapComponent.js';
import { TreeNode } from './TreeNode.js';

const file = (id, size, kind = 'file') => ({ id, name: id, kind, mime: '', size });

// root ─ a (2 файли) ─ a1 (1 файл)
//      └ b
function sample() {
  return TreeNode.fromFlat([
    { id: 'root', parentId: null, order: 0, text: 'Карта' },
    {
      id: 'a',
      parentId: 'root',
      order: 0,
      text: 'Гілка',
      attachments: [file('f1', 100), file('f2', 200, 'image')],
    },
    { id: 'a1', parentId: 'a', order: 0, text: 'Лист', attachments: [file('f3', 724, 'video')] },
    { id: 'b', parentId: 'root', order: 1, text: '' },
  ]);
}

describe('Composite: компонент, лист і складений елемент', () => {
  it('сам компонент абстрактний', () => {
    expect(() => new MapComponent('x')).toThrow(TypeError);
  });

  it('вузол і вкладення мають спільний тип', () => {
    const node = sample().find('a');
    expect(node).toBeInstanceOf(MapComponent);
    expect(node.files[0]).toBeInstanceOf(AttachmentLeaf);
    expect(node.files[0]).toBeInstanceOf(MapComponent);
  });

  it('лист не приймає і не віддає частин', () => {
    const leaf = new AttachmentLeaf(file('f', 10));
    expect(leaf.parts()).toEqual([]);
    expect(() => leaf.add(new AttachmentLeaf(file('g', 1)))).toThrow(/не можна додати/);
    expect(leaf.remove(new AttachmentLeaf(file('g', 1)))).toBe(false);
  });

  it('вкладення лежать окремо від дочірніх вузлів', () => {
    const node = sample().find('a');
    expect(node.children.map((c) => c.id)).toEqual(['a1']);
    expect(node.files.map((f) => f.id)).toEqual(['f1', 'f2']);
    expect(node.parts().map((p) => p.id)).toEqual(['a1', 'f1', 'f2']);
    expect(node.size()).toBe(2); // файли не є вузлами карти
  });

  it('підсумок однаково рахується для файлу, вузла і всієї карти', () => {
    const root = sample();
    expect(root.find('a').files[1].summary()).toEqual({ nodes: 0, files: 1, bytes: 200 });
    expect(root.find('a1').summary()).toEqual({ nodes: 1, files: 1, bytes: 724 });
    expect(root.find('b').summary()).toEqual({ nodes: 1, files: 0, bytes: 0 });
    expect(root.summary()).toEqual({ nodes: 4, files: 3, bytes: 1024 });
  });

  it('вкладення переноситься між вузлами тими самими add/remove', () => {
    const root = sample();
    const leaf = root.find('a').files[0];
    root.find('b').add(leaf);
    expect(leaf.parent.id).toBe('b');
    expect(root.find('a').files.map((f) => f.id)).toEqual(['f2']);
    expect(root.find('a').contains(leaf)).toBe(false);
    expect(root.contains(leaf)).toBe(true);
    expect(root.find('b').remove(leaf)).toBe(true);
    expect(root.summary()).toEqual({ nodes: 4, files: 2, bytes: 924 });
  });

  it('перед видаленням гілки показує кількість вузлів і файлів', () => {
    const root = sample();
    expect(removalMessage(root.find('a'))).toBe(
      'Видалити «Гілка» разом з 1 вкладеними?\nФайлів у гілці: 3 (1.0 КБ).',
    );
    expect(removalMessage(root.find('b'))).toBe('Видалити «без тексту»?');
  });
});

describe('Composite і реактивність Vue', () => {
  it('підсумок оновлюється після додавання та видалення вкладення', () => {
    const rows = ref([{ id: 'root', parentId: null, order: 0, text: 'Карта' }]);
    const root = computed(() => TreeNode.fromFlat(rows.value));
    expect(root.value.summary().files).toBe(0);

    // так само змінює дані сховище mapEditor
    const row = rows.value[0];
    row.attachments ??= [];
    row.attachments.push(file('f1', 10));
    expect(root.value.summary()).toEqual({ nodes: 1, files: 1, bytes: 10 });

    row.attachments = row.attachments.filter((a) => a.id !== 'f1');
    expect(root.value.summary()).toEqual({ nodes: 1, files: 0, bytes: 0 });
  });
});
