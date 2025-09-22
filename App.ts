function filterItems<T>(items: T[], condition:(item:T)=>boolean): T[]{
    return items.filter(condition);
}

const number = [1,2,3,4,5,6,7,8,9,10];
const evenNumber = filterItems(number, (num)=>num% 2 === 0);
console.log("evenNumber:", evenNumber);


const fruit = ["apple", "banana", "cherry", "date", "elderberry"];
const longfruits = filterItems(fruit, (fruit)=>fruit.length > 5);
console.log("longfrouts:", longfruits);