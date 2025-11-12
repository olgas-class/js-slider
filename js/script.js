/**
 * Dati: array di oggetti
 *
 */
const immagesArray = [
  {
    image: "img/01.jpg",
    title: "Svezia",
    text: "Scandinavia's blend of nature and innovation.",
  },
  {
    image: "img/02.jpg",
    title: "Norvegia",
    text: "Fjords, mountains, and coastal charm in Nordic splendor.",
  },
  {
    image: "img/03.jpg",
    title: "Alaska",
    text: "Untamed wilderness and rugged beauty in the Last Frontier.",
  },
  {
    image: "img/04.jpg",
    title: "Gran Canyon",
    text: "Nature's masterpiece, a colorful tapestry of cliffs.",
  },
  {
    image: "img/05.jpg",
    title: "Skyrim",
    text: "Epic Nordic fantasy with dragons and ancient magic.",
  },
];

/**
 * Elementi del DOM
 */
const sliderFigure = document.querySelector("#slider-image");
const nextBtn = document.querySelector(".forward");
const backBtn = document.querySelector(".back");
const thumbsElem = document.querySelector(".thumbs");
const sliderElem = document.querySelector(".slider");

/**
 * ________________________
 * Stato globale:
 * la slide attiva (index numerico)
 * timer
 */
let activeIndex = 0;
let timer = null;

/** __________________________
 * Fasi di applicazione:
 * Al caricamento della pagina
 * - imposto indexAttivo a 0
 * - mostriamo la slide attiva
 * - stampiamo i thumb
 * - iniziaTimer()
 */
const thumbElemsArray = [];

for (let i = 0; i < immagesArray.length; i++) {
  const { image, title } = immagesArray[i];
  const imageElem = document.createElement("img");
  imageElem.src = image;
  image.alt = title;
  imageElem.addEventListener("click", () => {
    // Al click sul thumb
    //salvare l'indice cliccato come quello attivo
    // mostraImmagine(indice)
    thumbElemsArray[activeIndex].classList.remove("active");
    activeIndex = i;
    showActiveImage();
  });
  thumbsElem.append(imageElem);
  thumbElemsArray.push(imageElem);
}

showActiveImage();

iniziaTimer();

/**
 * Al click sul bottone avanti
 *      mostraImmagineSuccessiva()
 */
nextBtn.addEventListener("click", showNexImage);

/**
 * Al click sul bottone indietro
 *      mostraImmaginePrecedente
 */
backBtn.addEventListener("click", showPrevImage);
/**
 *
 *
 * Al mouseOver
 *      Fermare il timer (clearInterval)
 */

sliderElem.addEventListener("mouseenter", () => {
  clearInterval(timer);
});
/**
 * Al mouseLeave
 *    iniziaTimer()
 */
sliderElem.addEventListener("mouseleave", iniziaTimer);
/**
 *
 * FUNZIONI
 *  mostraImmagineSuccessiva() {
 *      se l'indice === array.length - 1
 *        imposto l'indice a 0
 *      altrimenti
 *        aumenta l'indice attivo
 *      mostraImmagine(indiceAttivo)
 * }
 */
function showNexImage() {
  thumbElemsArray[activeIndex].classList.remove("active");
  if (activeIndex === immagesArray.length - 1) {
    activeIndex = 0;
  } else {
    activeIndex++;
  }
  showActiveImage();
}

/**
 * mostraImmaginePrecedente() {
 *      se l'indice === 0
 *         imposto indice ad array.length - 1
 *      altrimenti
 *          decremento di 1 indice
 *      mostraImmagine(indiceAttivo)
 * }
 */
function showPrevImage() {
  thumbElemsArray[activeIndex].classList.remove("active");
  if (activeIndex === 0) {
    activeIndex = immagesArray.length - 1;
  } else {
    activeIndex--;
  }
  showActiveImage();
}

/** mostraImmagine(indice) {
 *    mostro l'immagine corrente
 *    mostro il thumb corrente
 *
 * }
 */
function showActiveImage() {
  thumbElemsArray[activeIndex].classList.add("active");
  const { title, text, image } = immagesArray[activeIndex];
  sliderFigure.innerHTML = `
          <figcaption>
            <h2>${title}</h2>
            <p>${text}</p>
          </figcaption>
          <img src="${image}" alt="" />`;
}
/**
 * iniziaTimer() {
 *    parte il timer che ogni 3 secondi
 *    mostraImmagineSuccessiva()
 * }
 *
 */
function iniziaTimer() {
  timer = setInterval(showNexImage, 3000);
}
