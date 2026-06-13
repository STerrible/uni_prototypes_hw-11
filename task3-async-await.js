// Задание 3. Работа с async/await
// Та же логика, что в задании 2, но с async/await и try...catch.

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

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function fetchData(url) {
  await delay(2000);

  const data = mockApi[url];

  if (!data) {
    throw new Error(`Данные по адресу ${url} не найдены`);
  }

  return data;
}

async function loadFirstUserInfo() {
  try {
    const users = await fetchData('/users');
    console.log('Список пользователей:', users);

    // Дополнительная задержка между запросами, чтобы явно показать паузу.
    await delay(1000);

    const firstUser = users[0];
    const userInfo = await fetchData(`/users/${firstUser.id}`);
    console.log('Информация о первом пользователе:', userInfo);
  } catch (error) {
    console.error('Ошибка при загрузке данных:', error.message);
  }
}

loadFirstUserInfo();
