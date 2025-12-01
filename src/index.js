import "./styles.css";
import loadMain from  "./main.js";
import loadMenu from "./menu.js"
import loadAbout from "./about.js"

function removeAll(element){
    while (element.firstChild){
	element.removeChild(element.lastChild);
    }
}

function changeButtonBackground(element){
    element.style.backgroundColor = "white"
    element.style.color = "black";
}

function resetButtonBackground(element){
    element.style.removeProperty("background-color");
    element.style.removeProperty("color");
}

loadMain();
changeButtonBackground(document.getElementById("homeButton"));




const content = document.getElementById("content");
const nav = document.querySelector("nav");
nav.addEventListener("click", (e) => {
    switch (e.target.id)
    {
    case 'homeButton' :
	removeAll(content);
	loadMain();
	changeButtonBackground(e.target)
	resetButtonBackground(document.getElementById("menuButton"));
	resetButtonBackground(document.getElementById("aboutButton"));
	break;
    case 'menuButton' :
	removeAll(content);
	loadMenu();
	changeButtonBackground(e.target);
	resetButtonBackground(document.getElementById("homeButton"));
	resetButtonBackground(document.getElementById("aboutButton"));
	break;
    case 'aboutButton' :
	removeAll(content);
	loadAbout();
	changeButtonBackground(e.target);
	resetButtonBackground(document.getElementById("menuButton"));
	resetButtonBackground(document.getElementById("homeButton"));
	break;
    }})

console.log("test");
