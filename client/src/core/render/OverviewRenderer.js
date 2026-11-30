import { TreeNode } from '../TreeNode.js';
import { MapRenderer } from './MapRenderer.js';

// Копія дерева, у якій гілки на рівні maxDepth згорнуті. Сама карта не змінюється.
function foldBelow(node, maxDepth, depth = 0) {
  const { id, text, extra } = node;
  const collapsed = node.collapsed || (depth >= maxDepth && !node.isLeaf);
  const copy = new TreeNode({ ...extra, id, text, collapsed });
  for (const child of node.children) copy.add(foldBelow(child, maxDepth, depth + 1));
  return copy;
}

// Патерн Bridge: «уточнена абстракція». Малює огляд карти: центральну тему й головні
// гілки, а глибші рівні ховає під лічильником «+N». Працює з будь-яким бекендом.
export class OverviewRenderer extends MapRenderer {
  constructor(backend, layout, maxDepth = 1) {
    super(backend, layout);
    if (!Number.isInteger(maxDepth) || maxDepth < 1) {
      throw new RangeError('maxDepth має бути цілим числом від 1');
    }
    this.maxDepth = maxDepth;
  }

  render(root, options) {
    return super.render(foldBelow(root, this.maxDepth), options);
  }
}
