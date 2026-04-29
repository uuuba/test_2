document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#todo-form');
    const input = document.querySelector('#todo-input');
    const todoList = document.querySelector('#todo-list');
    const error = document.querySelector('#error');
    const clearBtn = document.querySelector('#clear-done');


    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const taskText = input.value.trim();
        if (!taskText) {
            error.textContent = "Введіть текст справи!";
            return;
        }

        error.textContent = "";

        const li = document.createElement('li');
        li.textContent = taskText;

       
        li.addEventListener('click', () => {
            li.style.textDecoration = li.style.textDecoration === 'line-through' ? 'none' : 'line-through';
        });

        todoList.appendChild(li);
        input.value = '';
    });

    
    clearBtn.addEventListener('click', () => {
        const items = todoList.querySelectorAll('li');
        items.forEach(li => {
            if (li.style.textDecoration === 'line-through') {
                li.remove();
            }
        });
    });
});