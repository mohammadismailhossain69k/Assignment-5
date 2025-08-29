<!-- 6. Answer the following questions clearly: -->

<!-- Answer 1 -->
let title = document.getElementById("main-title");


let items = document.getElementsByClassName("menu-item");


let firstItem = document.querySelector(".menu-item");


<!-- Answer 2 -->

let newDiv = document.createElement("div");


<!-- Answer 3 -->

document.getElementById("child").addEventListener("click", function() {
    alert("Child clicked!");
});

<!-- Answer 4 -->
document.getElementById("menu").addEventListener("click", function(e) {
    if(e.target.tagName === "LI") {
        alert("You clicked on " + e.target.textContent);
    }
});

<!-- Answer 5 -->

document.querySelector("a").addEventListener("click", function(event) {
    event.preventDefault();
    alert("Link clicked, but default action prevented!");
});