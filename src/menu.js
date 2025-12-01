const loadPage = function ()    
    {
	const content = document.getElementById("content");
	const menu = document.createElement("div");
	menu.id = "menu";
	content.appendChild(menu);	
	
	//title
	const pTitle = document.createElement("p");
	pTitle.textContent = "Menu";
	pTitle.className = "title";
	menu.appendChild(pTitle);

	//Starters
	const pStarters = document.createElement("p");
	pStarters.textContent = "Starters";
	pStarters.className = "title2";
	menu.appendChild(pStarters);
	const menuEntry1 = document.createElement("p");
	menuEntry1.innerHTML = "<strong>Edamame</strong> – Steamed soybeans, lightly salted.";
	menuEntry1.className = "menuEntry";
	menu.appendChild(menuEntry1);
	const menuEntry2 = document.createElement("p");
	menuEntry2.innerHTML = "<strong>Gyoza</strong> – Pan-fried Japanese dumplings filled with pork or vegetables.";
	menuEntry2.className = "menuEntry";
	menu.appendChild(menuEntry2);
	const menuEntry3 = document.createElement("p");
	menuEntry3.innerHTML = "<strong>Tempura</strong> – Lightly battered and fried vegetables and seafood, served with dipping sauce.";
	menuEntry3.className = "menuEntry";
	menu.appendChild(menuEntry3);
	const menuEntry4 = document.createElement("p");
	menuEntry4.innerHTML = "<strong>Sashimi</strong> – Thin slices of raw fish (salmon, tuna, etc.), served with wasabi and soy sauce.";
	menuEntry4.className = "menuEntry";
	menu.appendChild(menuEntry4);
	const menuEntry5 = document.createElement("p");
	menuEntry5.innerHTML = "<strong>Miso Soup</strong> – Traditional soup made with miso paste, tofu, and seaweed.";
	menuEntry5.className = "menuEntry";
	menu.appendChild(menuEntry5);
	
	//Mains
	const pMains = document.createElement("p");
	pMains.textContent = "Main";
	pMains.className = "title2";
	menu.appendChild(pMains);
	const menuEntry6 = document.createElement("p");
	menuEntry6.innerHTML = "<strong>Sushi (Assorted)</strong> – A selection of fresh sushi: nigiri, maki, and uramaki rolls.";
	menuEntry6.className = "menuEntry";
	menu.appendChild(menuEntry6);
	const menuEntry7 = document.createElement("p");
	menuEntry7.innerHTML = "<strong>Chirashi</strong> – A bowl of vinegared rice topped with slices of raw fish, vegetables, and a Japanese omelette.";
	menuEntry7.className = "menuEntry";
	menu.appendChild(menuEntry7);
	const menuEntry8 = document.createElement("p");
	menuEntry8.innerHTML = "<strong>Tonkatsu</strong> – Breaded and deep-fried pork cutlet, served with shredded cabbage and tonkatsu sauce.";
	menuEntry8.className = "menuEntry";
	menu.appendChild(menuEntry8);
	const menuEntry9 = document.createElement("p");
	menuEntry9.innerHTML = "<strong>Donburi</strong> – Rice bowls with various toppings";
	menuEntry9.className = "menuEntry";
	menu.appendChild(menuEntry9);
	const menuEntry10 = document.createElement("p");
	menuEntry10.innerHTML = "<strong>Ramen</strong> – Noodles served in a rich broth, with toppings like pork, egg, vegetables, and sometimes seaweed.";
	menuEntry10.className = "menuEntry";
	menu.appendChild(menuEntry10);
	const menuEntry11 = document.createElement("p");
	menuEntry11.innerHTML = "<strong>Udon</strong> – Thick wheat noodles served in a hot or cold broth, often with tempura or vegetables.";
	menuEntry11.className = "menuEntry";
	menu.appendChild(menuEntry11);

	//Desserts
	const pDesserts = document.createElement("p");
	pDesserts.textContent = "Desserts";
	pDesserts.className = "title2";
	menu.appendChild(pDesserts);
	const menuEntry12 = document.createElement("p");
	menuEntry12.innerHTML = "<strong>Mochi</strong> – Glutinous rice cake filled with ice cream or red bean paste.";
	menuEntry12.className = "menuEntry";
	menu.appendChild(menuEntry12);
	const menuEntry13 = document.createElement("p");
	menuEntry13.innerHTML = "<strong>Dorayaki</strong> – Sweet pancakes filled with red bean paste.";
	menuEntry13.className = "menuEntry";
	menu.appendChild(menuEntry13);
	const menuEntry14 = document.createElement("p");
	menuEntry14.innerHTML = "<strong>Matcha Cake</strong> – Soft cake made with green tea powder (matcha), served with a light cream.";
	menuEntry14.className = "menuEntry";
	menu.appendChild(menuEntry14);
	const menuEntry15 = document.createElement("p");
	menuEntry15.innerHTML = "<strong>Anmitsu</strong> – A dessert made with agar jelly, fruits, red bean paste, and syrup.";
	menuEntry15.className = "menuEntry";
	menu.appendChild(menuEntry15);

    }    

export default loadPage;
