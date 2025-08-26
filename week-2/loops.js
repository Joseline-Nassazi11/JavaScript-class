/*2.loops
    Loops iteration statements
    1.for Loops
    2.while Loops       
    3. do-while Loop
*/
// for loop
//what is the difference btn loops and conditionals
//and similarity
// for (i = 0; i <=5; i++){
//     console.log(i);
//}
//for (intialization; condition; increment/decrement) : for loops
//initialize ; if (condition) {code if true}

//for, for--of, for--in, forEach(), while, do--while
// let furniture = ["Sofa", "Table", "Chair", "Bed"];

// for (let item of furniture) {
//   console.log("We sell:", item);
// }
// MWF showroom products
// let products = [
//     { name: "Sofa", price: 500000 },
//     { name: "Dining Table", price: 350000 },
//     { name: "Office Chair", price: 150000 },
//     { name: "Bed Frame", price: 600000 }
// ];

// for loop to display each product
// for (let i = 0; i < products.length; i++) {
//     console.log("Product: " + products[i].name + " | Price: UGX " + products[i].price);
// }

// const products2 = ["chair", "table", "cupboard", "wardrobe"]

// for (i = 0; i < products.length; i++){
//     console.log(`item ${i + 1}: ${products[i]}` );
// }
//while (condition ie stock availability){ code if condition is true; incremwnt / decrement}
// let stock = 20; 
// while (stock > o) {
//     console.log(`Selling item -- Stock left is ${stock}`);
//     stock--;
// }

//do while
// let payement;
// let totalDue = 500000;
// do {
//   payement= Number (prompt(`Enter payement(Total UGX: ${totalDue}):`));
// } while (payement > totalDue);

// alert(`Your payment has been rejected`);
/*{
    console,log(`Selling item -- stock left is $(stock)`);
    stock--;
}*/

//do while
//do {code to be executed at least once interaction}
//while (condition)
let i = 0
do {
    console.log(i);
    i++;
}while (i <= 5);

const products2 = ["chair", "table", "cupboard", "wardrobe"];
// for fixed repeatitions, loop through the code
for (i = 0; i < products2.length; i++) {
  console.log(`item ${i + 1}: ${products2[i]}`);
}


let stock = 20;
while (stock > 0) {
  console.log(`Selling item -- Stock left is ${stock}`);
  stock--;
}
const itemSold = ["chair", "table", "cupboard",];
// for fixed repeatitions, loop through the code
for (const item of itemSold) {
  console.log(`Sold ${item}`);
}

const sale = {
    customer:"lynn",
    product:"Sofa",
    quantity: 2,
    price:500,
}

for(const key in sale){
    console.log (`${key}:${sale[key]}`)
}


//for loop
//  fixed repeatitions loop through a list
for (let i = 0; i<4; i++) {
    console.log(i) ;
} 
// for (initialization;condition;increment/decrement) : for loops
// initialize; if(condition) {code if true}
//When do we use the for loop?


/**Examples of loops
 1. for
 2.for--of
 3..for--in
 4.forEach()
 5.while
 6.do--while
 */

 const products =["chair","table","cupboard","wardrobe"]

 for (i=0;i< products.length; i++) {
    console.log(`item ${i+1}: ${products[i]}`);
 }

 //WHILE LOOP 
 // repeats until the condition
 //while (conditon){code if condition is true;increment/decrement}
 let stock1 =20;
 while (stock1>0){
    console.log(`selling item--stock left is ${stock}`);
    stock--;
 }
 //DO--WHILE
//  do{
    // code to run atleast once
//  }while (condition);

let order;
let totalstock =1000

 do{
   order =prompt(`Enter order(Available stock is ${totalstock})`);
 } while(order < totalstock); // keep asking if order is more than stock
 {
    alert("Your order has been received");
    totalstock = totalstock - order; //subract order from stock
 }

//  let payment;
// let totalDue =500000

//  do{
//    payment =Number(prompt(Enter payment(Total UGX: ${totalDue}):) );
//  } while(payment > totalDue);
//  {
//     alert(Your payment has been received);
//  }
/**
 * SYNTAX
 * do{code to be executed atleast once before iteraction}
 * while(condition)
 */
let x= 0;
do {
    console.log(x);
    x++;
}
while(x<=5);

//FOR--OF
const itemSold1 =["chair","table","cupboard"];
for(const item of itemSold1) {
    console.log(`sold${item}`);
}

/**
 * PITFALLS OF LOOPS
 * 1.infinite loops
 */


const sale1 ={
    customerName:"Keilar",
    product:"Sofa",
    quantity:2,
    price:500,
}
//FOR IN LOOP
for(const key in sale1){
    console.log(`${key}:${sale[key]}`)
}