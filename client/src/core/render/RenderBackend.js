// Патерн Bridge: «реалізація» (implementor). Рендерер карти знає лише цей
// інтерфейс і нічого про те, чим малюють. Сьогодні це SVG-сцена для Vue,
// завтра сюди можна додати Canvas або експорт у PNG без змін у MapRenderer.
//
// Контракт бекенду (виклики йдуть у такому порядку: begin -> drawBoundary* -> drawEdge* -> drawLink* -> drawNode* -> end):
//
//   begin(bounds, canvas)  bounds = { width, height } повного полотна, canvas = CanvasStyle теми
//   drawBoundary(b) b = { id, label, path, labelAt: {x, y}, index, look }  path = SVG-контур області, look = BoundaryStyle
//   drawEdge(edge)  edge = { fromId, toId, path, depth, look }  path = SVG-шлях кривої, look = EdgeStyle
//   drawLink(link)  link = { id, fromId, toId, label, d, arrow, labelAt: {x, y}, selected, look }  d = шлях лінії, arrow = шлях стрілки, look = LinkStyle
//   drawNode(node)  node = { id, rect, text, label, depth, isRoot, collapsed,
//                            hiddenCount, selected, category, priority, style,
//                            look (NodeStyle), inset, attachmentCount, hasNote, marks: { category, priority } }
//   end()           повертає результат малювання (сцену, зображення тощо)

export const BACKEND_METHODS = ['begin', 'drawBoundary', 'drawEdge', 'drawLink', 'drawNode', 'end'];

const abstract = (name) => {
  throw new Error(`Бекенд малювання має реалізувати ${name}()`);
};

export class RenderBackend {
  constructor() {
    if (new.target === RenderBackend) {
      throw new TypeError('RenderBackend є абстрактним класом');
    }
  }

  begin(/* bounds, canvas */) { return abstract('begin'); }
  drawBoundary(/* boundary */) { return abstract('drawBoundary'); }
  drawEdge(/* edge */) { return abstract('drawEdge'); }
  drawLink(/* link */) { return abstract('drawLink'); }
  drawNode(/* node */) { return abstract('drawNode'); }
  end() { return abstract('end'); }
}

// Метод, успадкований від RenderBackend без перевизначення, не вважається реалізованим
export function assertBackend(backend) {
  const missing = BACKEND_METHODS.filter(
    (m) => typeof backend?.[m] !== 'function' || backend[m] === RenderBackend.prototype[m],
  );
  if (missing.length) {
    throw new TypeError(`Бекенд малювання не реалізує: ${missing.join(', ')}`);
  }
  return backend;
}
