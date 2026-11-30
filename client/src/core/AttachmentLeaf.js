import { MapComponent } from './MapComponent.js';

// Патерн Composite: «лист». Вкладений файл (файл, зображення чи відео) не має частин.
export class AttachmentLeaf extends MapComponent {
  constructor({ id, name = '', kind = 'file', mime = '', size = 0 } = {}) {
    super(id);
    this.name = name;
    this.kind = kind;
    this.mime = mime;
    this.size = size;
  }

  summary() {
    return { nodes: 0, files: 1, bytes: this.size };
  }
}
