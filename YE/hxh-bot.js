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

const $input = document.querySelector("input");

const $section = document.querySelector("section");

const URL =
	"http://10.69.4.8:3001/v1/cards?name=Ruler's Blessing(Blessing of Ruler)";

document.addEventListener("DOMContentLoaded", () => {
	console.log("DEBUT");

	fetch(URL).then(async (response) => {
		console.log("FINI");

		$section.innerHTML = "";

		const data = await response.json();
		console.log(data);

		for (let i = 0; i < data.length; i++) {
			const carte = data[i];

			const cardElem = createCard(
				carte.number,
				carte.name,
				carte.rank,
				carte.description,
				carte.image,
			);

			$section.appendChild(cardElem);
		}
	});

	$section.innerHTML = "LOADING";
});
