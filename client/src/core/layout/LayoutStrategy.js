// Патерн Strategy: спільний інтерфейс усіх алгоритмів розташування вузлів.
// У JavaScript немає interface, тому контракт задає базовий клас:
// його не можна створити напряму, а метод compute мусить бути перевизначений.
export class LayoutStrategy {
  constructor(name, label) {
    if (new.target === LayoutStrategy) {
      throw new TypeError('LayoutStrategy є абстрактним класом');
    }
    this.name = name; // ключ, під яким розкладка зберігається в карті
    this.label = label; // підпис кнопки в інтерфейсі
  }

  // Повертає Map<id, {x, y, width, height}> для всіх видимих вузлів
  compute(root, options) {
    throw new Error(`Розкладка «${this.name}» не реалізує compute()`);
  }
}
