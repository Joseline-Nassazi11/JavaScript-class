// console.log(document.title)
// console.log("i don't like you pc")  
// console.log(document.body);
// console.log(document.forms);
// console.log(document.links);

let heading = document.getElementById("heading")
console.log(heading)
heading.textContent = "WELCOME TO MAYONDO"
heading.style.color = "purple"

let header = document.getElementById("first")
header.innerHTML = "<h2> For quality furniture products</h2>"
header.style.color = "green"


let body = document.getElementById("body")
body.style.backgroundColor = "grey"

// //EVENTS

// //MORE DOM METHODs
// let subHeadings= document.getElementsByTagName("h2")
// console.log(subHeadings)

// for(let i=0; i<subHeadings.length; i++){
//     console.log(subHeadings[i])
// }



// document.getElementsByTagName()

// let paragragh = document.getElementsByClassName("about");
// console.log(paragragh.length)


// // // let thirdTitle = document.querySelector("h3") //this works exactly like css

// // // let thirdTitle = document.querySelector("#third_title");

// // // let thirdTitle = document.querySelector(".thirdTitle");

// // //line (34) it selects the first available h3 element
// // // line 36 ,it selects an id with the third title
// // //line 38 selects the first class title

let headingsArray = document.querySelectorAll("h2") //this captures everything
headingsArray[1].className = "sub_heading"
headingsArray[1].id = "sub_headings"; 


headingsArray[1].setAttribute("class", "title", "container")
headingsArray[1].setAttribute("id", "sub_headings")
headingsArray[1].textContent = "Login"
headingsArray[1].style.backgroundColor ="green"

headingsArray[3].className = "sub_heading";
headingsArray[3].id = "sub_headings";

headingsArray[3].setAttribute("class", "title", "container");
headingsArray[3].setAttribute("id", "sub_headings");
headingsArray[3].textContent = "MWF";
headingsArray[3].style.backgroundColor = "red";



// // document.createElement();