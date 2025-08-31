function isEnoughCapacity(products, containerSize) {
  // Отримуємо усі значення об’єкта (кількість товарів)
  const values = Object.values(products);

  // Рахуємо суму всіх товарів
  const total = values.reduce((sum, item) => sum + item, 0);

  // Перевірка чи помістяться товари
  return total <= containerSize;
}

// Перевірка роботи
console.log(isEnoughCapacity({ apples: 2, grapes: 3, carrots: 1 }, 8)); // true
console.log(isEnoughCapacity({ apples: 4, grapes: 6, lime: 16 }, 12)); // false
console.log(isEnoughCapacity({ apples: 1, lime: 5, tomatoes: 3 }, 14)); // true
console.log(isEnoughCapacity({ apples: 18, potatoes: 5, oranges: 2 }, 7)); // false
