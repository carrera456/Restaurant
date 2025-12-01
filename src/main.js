import restaurant from "./img/restaurant.png";

const loadPage = function ()    
    {
	const content = document.getElementById("content");
	//title
	const pTitle = document.createElement("p");
	pTitle.textContent = "Sushi Guay";
	pTitle.className = "title";
	//title2
	content.appendChild(pTitle);
	const pTitle2 = document.createElement("p");
	pTitle2.textContent = "Best sushi in Town";
	pTitle2.className = "title2";
	content.appendChild(pTitle2);
	//image
	const image = document.createElement("img");
	image.src = restaurant;
	content.appendChild(image);
	//slides
	const divWrapper = document.createElement("div");
	divWrapper.className = "slidesWrapper";
	const div1 = document.createElement("div");
	div1.textContent = "Take away or stay in your favourite restaurant from Town. The best sushi restaurant in town.";
	div1.className = "slides";
	const div2 = document.createElement("div");
	div2.innerHTML = "Direction:<br> 123 Fake street <br>Timetable: <br> 24/7 OPEN";
	div2.className = "slides";
	const div3 = document.createElement("div");
	div3.innerHTML = "Japanes Fodd <br> Asian Food <br> All you can eat";
	div3.className = "slides";
	const div4 = document.createElement("div");
	div4.textContent = "BEST FOOD IN TOWN, COME AN SEE!!!";
	div4.className = "slides";
	divWrapper.appendChild(div1);
	divWrapper.appendChild(div2);
	divWrapper.appendChild(div3);
	divWrapper.appendChild(div4);
	content.appendChild(divWrapper);
    }    

export default loadPage;
