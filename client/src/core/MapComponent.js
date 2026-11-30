// Патерн Composite: «компонент». Спільний інтерфейс вузла карти та вкладеного
// файлу: підсумок рахується однаково для одного файлу, вузла чи цілої гілки.
export class MapComponent {
  constructor(id) {
    if (new.target === MapComponent) {
      throw new TypeError('MapComponent є абстрактним класом');
    }
    this.id = id;
    this.parent = null;
  }

  // Чи є component цим елементом або його частиною на будь-якій глибині
  contains(component) {
    for (let c = component; c; c = c.parent) if (c === this) return true;
    return false;
  }

  // Поведінка листа: частин немає. Складений елемент перевизначає ці методи.
  parts() { return []; }
  add() { throw new Error('До цього елемента не можна додати частини'); }
  remove() { return false; }

  // Підсумок разом з усіма частинами: { nodes, files, bytes }
  summary() { throw new Error('Компонент має реалізувати summary()'); }
}
