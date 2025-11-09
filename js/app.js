const title = document.getElementById('title');
title.textContent = 'Новый заголовок через JS';

const texts = document.querySelectorAll('.text');
texts.forEach(el => console.log(el.textContent));


const box = document.querySelector('.box');
box.style.width = '150px';
box.style.height = '150px';

const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
box.style.backgroundColor = randomColor;

box.classList.add('active');


const link = document.getElementById('site');
link.href = 'https://google.com';
link.target = '_blank';
link.title = 'Переход на Google';   
link.textContent = 'Google';


const btn = document.getElementById('btn');
const info = document.getElementById('info');
let clicked = false;

btn.addEventListener('click', () => {
    if (!clicked) {
        info.textContent = 'Ты нажал кнопку!';
        clicked = true;
    } else {
        info.textContent = 'Еще раз!';
    }
});


const fruits = ['Яблоко', 'Банан', 'Апельсин'];
const list = document.getElementById('list');
const clearBtn = document.getElementById('clear');

fruits.forEach(fruit => {
    const li = document.createElement('li');
    li.textContent = fruit;
    list.appendChild(li);
});

clearBtn.addEventListener('click', () => {
    list.innerHTML = '';
});


const nameInput = document.getElementById('nameInput');
const helloBtn = document.getElementById('helloBtn');
const output = document.getElementById('output');

helloBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name) {
        output.textContent = `Привет, ${name}!`;
    } else {
        output.textContent = 'Введите имя!';
    }
});