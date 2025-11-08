const dinner ={
    cheeseburger: 12,
    steak: 20,
    soup: 8,
    macAndCheese: 14,
    soupSalad: 16
}
for(const food in dinner){

    console.log(food)
}
console.log(Object.keys(dinner));

for(const food in dinner){
    const cost = dinner[food];
    console.log(cost)
}
console.log(Object.values(dinner));

let total = 0;
for( const food in dinner){
    const cost = dinner[food];
    total += cost;
    console.log(total);
}

let totalp = 0;
const prices = Object.values(dinner);
 for(const price of prices){
    totalp += price;

  function calculateTotalValue(obj) {
    let total = 0;
    for (const key in obj) {
      total += obj[key];
    }
    return total;
  }

  const total = calculateTotalValue(dinner);
  console.log(total);
 }