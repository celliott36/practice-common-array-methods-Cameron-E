// Task 1: Create the Order System
let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];

// Task 2: Log the counts using .length
console.log(`Number of drinks: ${drinks.length}`);
console.log(`Number of pastries: ${pastries.length}\n`);

// Task 3: Access Orders Using Bracket Notation (Hardcoded)
console.log(`Combo 1: ${drinks[0]} & ${pastries[2]}`); // Latte & Bagel
console.log(`Combo 2: ${drinks[1]} & ${pastries[1]}`); // Tea & Muffin
console.log(`Combo 3: ${drinks[2]} & ${pastries[0]}`); // Espresso & Croissant

// Task 4: Access Orders Dynamically with Variables
let drinkIndex = 1;
let pastryIndex = 0;
console.log(`\nSelected Order: ${drinks[drinkIndex]} with a ${pastries[pastryIndex]}`);

// Task 5: Loop through all drinks (Dynamic)
console.log("\nFull Drink Menu:");
for (let i = 0; i < drinks.length; i++) {
    console.log(`${i + 1}. ${drinks[i]}`);
}

// Task 6: Add a New Order & Track Length
drinks.push("Flat White");
console.log(`\nAdded 'Flat White'. Updated drink count: ${drinks.length}`);
console.log(`Newest drink: ${drinks[drinks.length - 1]}`);
