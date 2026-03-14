// what is dom?

// DOM(Document Object Model) is a browser interface that is used to 
// make any static website dynamic — such as button actions, form submissions, 
// text changes, and creating new elements.

// DOM tree

/* Document => root element 
   HTML => head & body
   head => title 
   body => p,h1,h3,ul,ol,li,form 
*/

//  <div class= "parent"> (Parent and are elements that have children inside them.)
//         <p class="child"></p>  (Child Element)
//         <p class="sibilling"> </p> (Siblings are inside the B parent.)
//         <p class="sibilling"> </p> (Sibilling)
//         <p class="sibilling"> </p> (Sibilling)
//     </div>


/*  
What is DOM  and Why DOM learn it ?

The DOM (Document Object Model) is a programming interface that allows javascript to interact   html css

We learn DOM so that we can change, update, and control webpage elements dynamically without reloading the page.

1. Advantages of Using DOM

Dynamic content update – You can change text, images, or styles without refreshing the page.
User interaction – It allows websites to respond to user actions like clicks, typing, or scrolling.

2. Disadvantages of Not Using DOM

Web pages become static (no interaction).
Every change would require reloading the page


3. Difference Between With DOM and Without DOM
With DOM	Without DOM
Web pages are interactive	Web pages are static
JavaScript can modify HTML and CSS	HTML cannot be changed dynamically
No need to reload page for small changes	Page must reload for every change
Better user experience	Poor user experience


4. Real-World Example of DOM

A common example is a shopping cart on an e-commerce website.

When you click “Add to Cart”, the item appears in the cart instantly.

*/

//Q 4 :


let p =document.querySelector("p")      // Surf selects the first <p> element
console.log(p)

let pera = document.querySelectorAll("p")   // Selects all <p> elements
console.log(pera)


//Q 5:



document.getElementById()// is dom  method use to single select html element by id is unique 

//syntax :


document.getElementById("name")



document.getElementsByClassName()//select all same class name

//syntax :

       document.getElementsByClassName("class-name") 

       
       
       document.getElementsByName()//All element with the same html tage
       
       // syntax :    
       
       document.getElementsByTagName("h1")



//Q 6: 

//1 innerHTML => allows you to get or set the HTML contact inside an element including tags


syntax : element.innerHTML = "new contact text";

document.getElementById("assign-text").innerHTML = "<b>Hello World</b>";


2 innerText :

             //innerText returns or sets only the visible text inside an element, ignoring hidden elements and HTML tags.

Syntax :   element.innerText = "text"

let textchange = document.getElementById("change-text").innerText = "text change karta hai";
   
console.log(textchange); 


//3. textContent
          //textContent returns or sets all text inside an element, including hidden text, but does not interpret HTML tags.

Syntax:

         element.textContent = "text"

       let changetext = document.getElementById("text-contact").textContent;
      console.log(text);


//4. append()
      
           //append() is used to add new content or elements at the end of a parent element. It can add text or multiple elements.

Syntax :
element.append(node1,text );



let list = document.getElementById("list");
let item = document.createElement("li");
item.textContent = "Apple";

list.append(item);



//5. appendChild()
         //appendChild() is used to add a single node (element) as the last child of a parent element.

Syntax:
     parent.appendChild(child)


let list1 = document.getElementById("list1");
let item1 = document.createElement("li");
item.textContent = "Banana";

list.appendChild(item1);



//Part 2 – MCQs
//Q1 :What does DOM stand for?
//A) Document Object Model


//Q2 :Which object represents the entire HTML document?

//B) document


//Q3 :Which method selects an element using ID?

//C) getElementById()


//Q4:Which method selects elements using class name?

//A) getElementsByClassName()


//Q5:Which method returns only the first matching element?

//A) querySelector()


//Q6:Which property allows adding HTML tags inside content?

//C) innerHTML



//Q7:Which method is used to create a new HTML element?

//B) createElement()

//Q8:Which method is used to add an element as the last child?

//B) appendChiid()


//Q9 :Which method removes a specific child element?

//B) removeChild()


// Q10 :Which method replaces an existing element with another
// element?

//C) replaceChild()


//Part 3 – Practical Tasks
//Task 1 – Change 





function changeText() {
  document.getElementById("para").innerText = "The text has been changed!";
}