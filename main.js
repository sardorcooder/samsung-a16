const kamaytirish = document.querySelector(".kamaytirish");
const kopaytirish = document.querySelector(".kopaytirish");
const kichikRasm1 = document.querySelector('.kichik-rasm1');
const kichikRasm2 = document.querySelector('.kichik-rasm2');
const kichikRasm3 = document.querySelector('.kichik-rasm3');
const asosiyRasm = document.querySelector('.asosiyRasm');
const kattaDiv = document.querySelector('.konteyner');
const tur1 = document.querySelector('.tur-tugma1');
const tur2 = document.querySelector('.tur-tugma2');
const tur3 = document.querySelector('.tur-tugma3');
const rang1 = document.querySelector('.rang1');
const rang2 = document.querySelector('.rang2');
const rang3 = document.querySelector('.rang3');
const rang4 = document.querySelector('.rang4');
const rang5 = document.querySelector('.rang5');
const son = document.querySelector(".son");


kichikRasm1.addEventListener('click', function () {
  asosiyRasm.src = 'image copy.png';
  kichikRasm1.classList.add('aktiv');
  kichikRasm3.classList.remove('aktiv');
  kichikRasm2.classList.remove('aktiv');
});

kichikRasm2.addEventListener('click', function () {
  asosiyRasm.src = 'image.png';
  kichikRasm1.classList.remove('aktiv');
  kichikRasm3.classList.remove('aktiv');
  kichikRasm2.classList.add('aktiv');
});

kichikRasm3.addEventListener('click', function () {
  asosiyRasm.src = 'image copy 2.png';
  kichikRasm2.classList.remove('aktiv');
  kichikRasm3.classList.add('aktiv');
  kichikRasm1.classList.remove('aktiv');
  kichikRasm2.classList.remove('aktiv');
});

rang1.addEventListener('click', function () {
  kattaDiv.style.backgroundColor = 'silver';
});

rang2.addEventListener('click', function () {
  kattaDiv.style.backgroundColor = 'aqua'; 
});

rang3.addEventListener('click', function () {
  kattaDiv.style.backgroundColor = 'red'; 
});
rang4.addEventListener('click', function () {
  kattaDiv.style.backgroundColor = 'black'; 
});
rang5.addEventListener('click', function () {
  kattaDiv.style.backgroundColor = 'lime'; 
});

tur1.addEventListener('click', function () {
  tur1.classList.add('aktiv');
  tur2.classList.remove('aktiv');
  tur3.classList.remove('aktiv');
});

tur2.addEventListener('click', function () {
  tur2.classList.add('aktiv');
  tur1.classList.remove('aktiv');
  tur3.classList.remove('aktiv');
});

tur3.addEventListener('click', function () {
  tur3.classList.add('aktiv');
  tur1.classList.remove('aktiv');
  tur2.classList.remove('aktiv');
});

kopaytirish.addEventListener("click", () => {
  let miqdor = son.textContent;
  son.textContent = ++miqdor;
});

kamaytirish.addEventListener("click", () => {
  let miqdor = son.textContent;
  if (miqdor > 1) {
    son.textContent = --miqdor;
  }
  else if (kamaytirish.disabled = true) {}
});
