# Домашнее задание 11 к теме 13

Дисциплина: **Разработка прототипов программных решений**  
Тема: **Работа браузера и асинхронность. Event Loop, Compositor Loop и потоки в браузере**

## Состав проекта

- `task1-event-loop.js` — демонстрация Event Loop: синхронный код, `Promise.then()` и `setTimeout()`.
- `task2-promises.js` — цепочка асинхронных операций через `Promise` и обработка ошибок через `.catch()`.
- `task3-async-await.js` — версия задания 2 с `async/await`, `delay(ms)` и `try...catch`.
- `task4-progress-bar.html` — HTML-страница с прогресс-баром асинхронной задачи на 5 секунд.
- `task5-reaction-game.html` — необязательная игра на скорость реакции с таймерами.

## Как проверить

Откройте HTML-файлы в браузере или запустите JavaScript-файлы через Node.js:

```bash
node task1-event-loop.js
node task2-promises.js
node task3-async-await.js
```

Для заданий 4 и 5 откройте соответствующие `.html` файлы в браузере.
