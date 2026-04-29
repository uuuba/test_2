// "use strict";

// const box = document.querySelector('#box');

// console.log(`offsetWidth: ${box.offsetWidth}`);
// console.log(`clientWidth: ${box.clientWidth}`);

// console.log(`scrollwidth: ${box.scrollWidth}`);
// console.log(`scrolHeight: ${box.scrollHeight}`);

// console.log(`clientTop: ${box.clientTop}`);
// console.log(`clientleft:${box.clientLeft}`);


"use strict";

// Прокрутка блоку #box1
const box1 = document.querySelector("#box1");
const res = document.querySelector('#res1');

box1.addEventListener('scroll', () => {
    if (box1.scrollTop >= box1.scrollHeight - box1.clientHeight - 50) {
        res.innerText = 'About bottom';
    } else {
        res.innerText = '';
    }
});

// Кнопка GoTop
const goTop = document.querySelector("#goTop"); // виправлено селектор

window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (scrollPosition + windowHeight >= documentHeight - 10) {
        goTop.classList.add("active");
    } else {
        goTop.classList.remove("active");
    }
});

goTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Модалка
document.querySelector('#openmodal').addEventListener('click', () => {
    document.querySelector('.overlay').classList.add('show'); // виправлено клас
    document.documentElement.style.overflow = 'hidden'; // виправлено 'hiden' -> 'hidden'
});

// Закриття модалки по кліку на оверлей
document.querySelector('.overlay').addEventListener('click', (e) => {
    if (e.target === document.querySelector('.overlay')) {
        document.querySelector('.overlay').classList.remove('show');
        document.documentElement.style.overflow = 'auto'; // дозволяємо скролити
    }
});
