"use strict";

const loginName = document.querySelector('#loginName');
const loginPassword = document.querySelector('#loginPassword');
const loginForm = document.querySelector('#loginForm');

const users = [
    { name: "Ivan", password: "abc123XYZ" },
    { name: "Oksana", password: "pass987654" },
    { name: "Petro", password: "Qwerty2026" },
    { name: "Olena", password: "Secure!456" },
    { name: "Andriy", password: "RandomPass1" }
];

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = loginName.value.trim();
    const password = loginPassword.value.trim();

    const foundUser = users.find(u => u.name === username && u.password === password);

    console.log(foundUser ? "Login successful!" : "Invalid username or password!");
});


const tasksContainer = document.querySelector('.tasks');
const newTaskForm = document.querySelector('#newTask');
const newTaskInput = newTaskForm.querySelector('input[type="text"]');


newTaskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = newTaskInput.value.trim();
    if (!text) return;

    const task = document.createElement('div');
    task.className = 'task';

    task.innerHTML = `
        <div class="text">${text}</div>
        <div class="del"></div>
        <div class="chek"><input type="checkbox"></div>
    `;

    tasksContainer.insertBefore(task, newTaskForm);
    newTaskInput.value = '';
});


tasksContainer.addEventListener('click', (e) => {

    if (e.target.classList.contains('del')) {
        const task = e.target.closest('.task');
        task.remove();
    }

    if (e.target.type === 'checkbox') {
        const task = e.target.closest('.task');
        task.classList.toggle('done', e.target.checked);
    }
});