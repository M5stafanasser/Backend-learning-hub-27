/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName = 'Ahmed';
const pizzaFlavor = 'pepperoni';


// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerLevel = 10;
const isPizzaHot = true;
const deliveryAddress = "Mokattom 9 street";

console.log(typeof hungerLevel);
console.log(typeof isPizzaHot);  
console.log(typeof deliveryAddress); 


// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let total = '85';
total = Number(total);
let tip = 15;
let extra_Pound = Number(true);
let totalAmount = total + extra_Pound + tip;
console.log(totalAmount);



// ==========================================
// 4️⃣ Basic Operators
// ==========================================

let totalBill = totalAmount + tip;
let minutesWaiting = 45 + 15;
if (minutesWaiting % 2 === 0) {
  console.log("Even number of minutes waiting");
}
else console.log("Odd number of minutes waiting");



// ==========================================
// 5️⃣ Operator Precedence
// ==========================================

let x = 2 + 3 * 4 - 1 ; // 13 
let y = (2 + 3) * (4 - 1); // 15

console.log(x);
console.log(y);

// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if (isPizzaHot && hungerLevel > 7) {
  console.log("OPEN THE DOOR AND SPRINT");
}
else if (hungerLevel >= 5 && hungerLevel <= 7) {
  console.log("Walk, you have dignity");
}
else {
  console.log("Order sushi next time");
}



// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

let isHungry = hungerLevel > 5;   //  evaluates to true or false

if(hungerLevel > 5) {   //  first check condition after that performs an action 
  console.log("Ahmed is hungry!");
}



// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));    



// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`Hello ${studentName}, your ${pizzaFlavor} pizza will cost $${totalBill} and will arrive in ${minutesWaiting} minutes.`);




// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ['cheese', 'rice', 'Potatoes'];
let order = {
  customer: studentName,
  flavor: pizzaFlavor,
  isDelivered: false
};


// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

// this function calculates the total price of the pizza including tip
function calculateTotal(price, tip) {
  return price + tip + 1;
}

const calculateTotalArrow = (price, tip) => price + tip + 1;
console.log(calculateTotal(85, 15)); 
console.log(calculateTotalArrow(85, 15));



// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================

let stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for (let i = 0; i < stops.length; i++) {
  console.log(`Delivering to ${stops[i]}...`);
  if (stops[i] === "Ahmed") {
    order.isDelivered = true;
    break;
  }
}


// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================





// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
