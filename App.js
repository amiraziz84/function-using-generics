function filterItems(items, condition) {
    return items.filter(condition);
}
var number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var evenNumber = filterItems(number, function (num) { return num % 2 === 0; });
console.log("evenNumber:", evenNumber);
var fruit = ["apple", "banana", "cherry", "date", "elderberry"];
var longfruits = filterItems(fruit, function (fruit) { return fruit.length > 5; });
console.log("longfrouts:", longfruits);
