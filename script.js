// ===========================
// AS Books
// script.js
// ===========================

// ---------------------------
// Programming Books
// ---------------------------

const books = [

{
id:"html",
title:"HTML Fundamentals",
category:"Web Development",
cover:"https://dummyimage.com/220x300/e74c3c/ffffff&text=HTML",
description:"Learn HTML from beginner to advanced.",
author:"AS Books Team"
},

{
id:"css",
title:"CSS Essentials",
category:"Web Development",
cover:"https://dummyimage.com/220x300/3498db/ffffff&text=CSS",
description:"Create beautiful responsive websites.",
author:"AS Books Team"
},

{
id:"javascript",
title:"JavaScript Basics",
category:"Programming",
cover:"https://dummyimage.com/220x300/f39c12/ffffff&text=JavaScript",
description:"Interactive web programming.",
author:"AS Books Team"
},

{
id:"python",
title:"Python Fundamentals",
category:"Programming",
cover:"https://dummyimage.com/220x300/2ecc71/ffffff&text=Python",
description:"Learn Python with examples.",
author:"AS Books Team"
},

{
id:"c",
title:"C Programming",
category:"Programming",
cover:"https://dummyimage.com/220x300/9b59b6/ffffff&text=C",
description:"Master the C language.",
author:"AS Books Team"
},

{
id:"cpp",
title:"C++ Programming",
category:"Programming",
cover:"https://dummyimage.com/220x300/1abc9c/ffffff&text=C++",
description:"Object-oriented programming.",
author:"AS Books Team"
},

{
id:"java",
title:"Java Programming",
category:"Programming",
cover:"https://dummyimage.com/220x300/e67e22/ffffff&text=Java",
description:"Build desktop and Android apps.",
author:"AS Books Team"
},

{
id:"sql",
title:"SQL Essentials",
category:"Database",
cover:"https://dummyimage.com/220x300/34495e/ffffff&text=SQL",
description:"Learn relational databases.",
author:"AS Books Team"
},

{
id:"dbms",
title:"DBMS",
category:"Database",
cover:"https://dummyimage.com/220x300/16a085/ffffff&text=DBMS",
description:"Database Management Systems.",
author:"AS Books Team"
},

{
id:"ds",
title:"Data Structures",
category:"Computer Science",
cover:"https://dummyimage.com/220x300/8e44ad/ffffff&text=DS",
description:"Learn data structures.",
author:"AS Books Team"
},

{
id:"algo",
title:"Algorithms",
category:"Computer Science",
cover:"https://dummyimage.com/220x300/c0392b/ffffff&text=Algorithms",
description:"Problem-solving algorithms.",
author:"AS Books Team"
},

{
id:"os",
title:"Operating Systems",
category:"Computer Science",
cover:"https://dummyimage.com/220x300/2980b9/ffffff&text=OS",
description:"Understand operating systems.",
author:"AS Books Team"
},

{
id:"cn",
title:"Computer Networks",
category:"Computer Science",
cover:"https://dummyimage.com/220x300/27ae60/ffffff&text=Networks",
description:"Networking fundamentals.",
author:"AS Books Team"
},

{
id:"git",
title:"Git & GitHub",
category:"Version Control",
cover:"https://dummyimage.com/220x300/2c3e50/ffffff&text=Git",
description:"Version control made easy.",
author:"AS Books Team"
},

{
id:"linux",
title:"Linux Essentials",
category:"Computer Science",
cover:"https://dummyimage.com/220x300/7f8c8d/ffffff&text=Linux",
description:"Linux command line basics.",
author:"AS Books Team"
}

];

// ---------------------------
// HTML Elements
// ---------------------------

const container=document.getElementById("bookContainer");
const search=document.getElementById("searchInput");

// ---------------------------
// Display Books
// ---------------------------

function displayBooks(list){

container.innerHTML="";

list.forEach(book=>{

container.innerHTML+=`

<div class="book-card">

<img src="${book.cover}" alt="${book.title}">

<h3>${book.title}</h3>

<p>${book.description}</p>

<span>${book.category}</span>

<button
class="openBook"
onclick="openBook('${book.id}')">

Open Book

</button>

</div>

`;

});

}

// Initial Load

displayBooks(books);

// ---------------------------
// Search
// ---------------------------

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

const filtered=books.filter(book=>

book.title.toLowerCase().includes(value) ||

book.category.toLowerCase().includes(value)

);

displayBooks(filtered);

});

// ---------------------------
// Category Filter
// ---------------------------

const categories=document.querySelectorAll(".category");

categories.forEach(button=>{

button.addEventListener("click",()=>{

categories.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const category=button.innerText;

if(category==="All"){

displayBooks(books);

return;

}

const filtered=books.filter(book=>

book.category===category

);

displayBooks(filtered);

});

});

// ---------------------------
// Open Reader
// ---------------------------

function openBook(id){

localStorage.setItem("currentBook",id);

window.location.href="reader.html";

}

// ---------------------------
// Dark Mode
// ---------------------------

const themeBtn=document.getElementById("themeBtn");

if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark");

themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}else{

localStorage.setItem("theme","light");

themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

}

});