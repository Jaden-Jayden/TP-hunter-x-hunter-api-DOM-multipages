function createCard(nombre, titre, rank, description, img) {
	const cardElement = document.createElement("div");
	const cardPrependElement = document.createElement("div");
	const cardAppendElement = document.createElement("div");
	const cardBoxElement = document.createElement("div");
	const spanNumberElement = document.createElement("span");
	const spanTitreElement = document.createElement("span");
	const spanRankElement = document.createElement("span");
	const imageElement = document.createElement("img");
	const pElement = document.createElement("p");
	const btnCloseElement = document.createElement("button");

	cardElement.classList.add("card");
	cardPrependElement.classList.add("card-prepend");
	cardBoxElement.classList.add("card-box");
	cardAppendElement.classList.add("card-append");

	spanNumberElement.classList.add("card-box", "bold");
	spanTitreElement.classList.add("card-box", "bold");
	spanRankElement.classList.add("card-box", "bold");

	pElement.classList.add("card-box", "card-description");

	btnCloseElement.classList.add("card-close");

	imageElement.setAttribute("src", img);
	imageElement.setAttribute("alt", nombre);

	spanTitreElement.textContent = titre;
	spanRankElement.textContent = rank;
	spanNumberElement.textContent = nombre;
	pElement.textContent = description;
	btnCloseElement.textContent = "X";

	cardElement.appendChild(cardPrependElement);
	cardElement.appendChild(cardBoxElement);
	cardElement.appendChild(cardAppendElement);
	cardElement.appendChild(btnCloseElement);

	cardPrependElement.appendChild(spanNumberElement);
	cardPrependElement.appendChild(spanTitreElement);
	cardPrependElement.appendChild(spanRankElement);

	cardBoxElement.appendChild(imageElement);

	cardAppendElement.appendChild(pElement);

	return cardElement;
}

function resetSectionGallery() {
	galleryElement.remove();

	galleryElement = document.createElement("section");
	galleryElement.classList.add("gallery");

	mainElement.appendChild(galleryElement);
}

function displayOneCard(card) {
	const cardElement = createCard(
		card.number,
		card.name,
		card.rank,
		card.description,
		card.image,
	);

	

	galleryElement.appendChild(cardElement);
}

const API_URL = "http://localhost:3000/v1";

const mainElement = document.querySelector(".app");
const inputSearch = document.querySelector("#filter-search");
const btnSearch = document.querySelector("#btn-search");

let galleryElement = document.querySelector(".gallery");

// Coder ici
