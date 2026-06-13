// Задание 2. Работа с Promise
// Имитация запросов к API с задержкой в 2 секунды.

const mockApi = {
  '/users': [
    { id: 1, name: 'Анна', email: 'anna@example.com' },
    { id: 2, name: 'Иван', email: 'ivan@example.com' },
  ],
  '/users/1': {
    id: 1,
    name: 'Анна',
    email: 'anna@example.com',
    role: 'Frontend developer',
  },
};

function fetchData(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = mockApi[url];

      if (data) {
        resolve(data);
      } else {
        reject(new Error(`Данные по адресу ${url} не найдены`));
      }
    }, 2000);
  });
}

fetchData('/users')
  .then((users) => {
    console.log('Список пользователей:', users);

    const firstUser = users[0];
    return fetchData(`/users/${firstUser.id}`);
  })
  .then((userInfo) => {
    console.log('Информация о первом пользователе:', userInfo);
  })
  .catch((error) => {
    console.error('Ошибка при загрузке данных:', error.message);
  });
