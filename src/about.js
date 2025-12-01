const loadPage = function ()    
    {
	const content = document.getElementById("content");
	//title
	const pTitle = document.createElement("p");
	pTitle.textContent = "Sushi Guay";
	pTitle.className = "title";
	content.appendChild(pTitle);
	//title2
	const pTitle2 = document.createElement("p");
	pTitle2.textContent = "Where to find us?";
	pTitle2.className = "title2";
	content.appendChild(pTitle2);
	//Direction
	const div1 = document.createElement("div");
	div1.textContent = "C\ 123 Calle Falsa";
	div1.className = "aboutDirection";
	content.appendChild(div1);
	const div2 = document.createElement("div");
	div2.textContent = "Vic";
	div2.className = "aboutDirection";
	content.appendChild(div2);
	const div3 = document.createElement("div");
	div3.textContent = "Barcelona";
	div3.className = "aboutDirection";
	content.appendChild(div3);
	const div4 = document.createElement("div");
	div4.textContent = "08500";
	div4.className = "aboutDirection";
	content.appendChild(div4);
	const div5 = document.createElement("div");
	div5.textContent = "Spain";
	div5.className = "aboutDirection";
	content.appendChild(div5);
	//Contact
	const pTitle3 = document.createElement("p");
	pTitle3.textContent = "Do you want to contact us?";
	pTitle3.className = "title2";
	content.appendChild(pTitle3);
	const div6 = document.createElement("div");
	div6.textContent = "Tel. 93123456789";
	div6.className = "aboutDirection";
	content.appendChild(div6);
	const div7 = document.createElement("div");
	div7.textContent = "sushiguay@gmail.com";
	div7.className = "aboutDirection";
	content.appendChild(div7);

	
    }    

export default loadPage;
