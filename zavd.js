//     // <!-- ================= JAVASCRIPT ================= -->
//     <script>
//         // TASK 1 — Меню
//         document.getElementById('menu').addEventListener('click', e => {
//             if (e.target.tagName === 'LI') {
//                 console.log('Вибрано пункт меню:', e.target.textContent);
//             }
//         });

//         // TASK 2 — Картки
//         document.getElementById('cards').addEventListener('click', e => {
//             const card = e.target.closest('.card');
//             if (card) {
//                 const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
//                 card.style.backgroundColor = randomColor;
//             }
//         });

//         // TASK 3 — Панель кнопок
//         document.getElementById('toolbar').addEventListener('click', e => {
//             const button = e.target.closest('button');
//             if (button) {
//                 alert('Натиснута кнопка: ' + button.dataset.action);
//             }
//         });

//         // TASK 4 — Галерея
//         document.getElementById('gallery').addEventListener('click', e => {
//             const photo = e.target.closest('.photo');
//             if (photo) {
//                 alert('Номер фото: ' + photo.dataset.id);
//             }
//         });

//         // TASK 5 — Таблиця
//         document.getElementById('table').addEventListener('click', e => {
//             const td = e.target.closest('td');
//             if (td) {
//                 const row = td.parentElement;
//                 const rowIndex = Array.from(td.parentElement.parentElement.rows).indexOf(row) + 1;
//                 console.log('Номер рядка:', rowIndex);
//             }
//         });
//     </script>

// </body>
// </html>
