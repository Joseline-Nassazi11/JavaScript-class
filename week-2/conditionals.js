//Types of control flow of statements
/*1. Conditional statements- for decision making
 if statement
 if...else
 if..Else..If...Else chain
 nested if statement
 switch
 if statements with logical operators in condition
Ternary Operator(short form of if..else)  
*/
//Write if statement if someone is an adult, allow them to vote

// if (condition){
//     //code to be executed if the condition is true
// }

// let age = prompt("Please Enter Your Age:");
// age = Number(age);

// if (isNaN(age) ||age < 0) {
//   window.alert("Please enter a valid age")
// }else{
//      if(age >=18){
//       window.alert("You are adult u can vote");
//      }else{
//     window.alert("You are a minor, you  can't vote");
// }
// }

//switch statement
//let payment method
//switch(expression){
  //case value1:
    //write code when expression is ===value 1
    //break
    //case value2:
      //write code when expression ===value2
      // break
      // case value3:
        //write code when expression ===value3
      //default:
        //write code non of the code matches

  // let payementType = prompt("Enter Payement method: (Cash, Mobile Mmoney, Bank) ");      

  //   switch(payementType){
  //     case "Cash":
  //       alert("Process cash payement on counter")
  //     break;
  //     case "Mobile Money":
  //         alert("Verify your phone details before delivering  ")
  //     break;
  //     case "Bank":
  //           alert("confirm before proceding")
  //     break;
  //     default:
  //             alert("unknown method please check again")
  //   }  

//if wood store in a ware house.
//if furniture display in show room
//     let product = prompt("Enter Product type:(Wood or Furniture)");
// switch (product) {
//   case "Wood":
//     alert("Please store it in the warehouse!");
//     break;
//   case "Furniture":
//     alert("You can see it from showroom.");
//     break;
//   default:
//     alert("Unknown location.");
// }

//check discount
//regular no dicount
//whole sale 15%
//vip 10%


//how can we use the switch to control stock to know if the number is positive, negative ,zero or no even a number?      

// let Number = prompt("Enter Number:")
// switch(true){
//   case number > 0:
//      alert("Number is Positive")
//   break;
//   case number == 0:
//       alert("Number is Zero")
//   break;
//       case number < 0:
//         alert("Number is Negative")
//   break;
//   default:
//           alert("Please enter valid Number")
//  }

// Control stock management with the switch

let stockCount = prompt("Enter Number of products you want:");
switch (true) {
  case stockCount > 10:
    alert("You are lucky this Product is plenty");
    break;
  case stockCount > 0 && stockCount <= 10:
    alert("We are low on stock");
    break;
  case stockCount === 0:
    alert("We are out of stock");
    break;
  default:
    alert("Invalid product");
}







    


/*
Exception Handling
For debugging
try--catch
*/

/*
Transfer control
return
break
continue
*/