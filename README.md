# React Simple Project (Login / Register / Home)

Простое React-приложение с авторизацией и регистрацией с использованием localStorage.
Была реализована регистрация и авторизация с сохранением данных в localStorage.При успешной регистрации редирект на страницу авторизации.После успешной авторизации редирект на страницу Home.Если же авторизация не удается , например неправильный пароль или аккаунт не создан , то выйдет ошибка "Wrong data"
Страница Home c header и footer.Header содержит всплывающее окно с информацией о пользователе и возможностью выйти из аккаунта.Добавлен простой CSS в темных цветах для Home page.

## Функционал

- Регистрация пользователя
- Вход в систему
- Сохранение данных в localStorage
- Cтраница Home
- Выход из аккаунта
- Тёмный  UI


## Технологии
- React
- React Router DOM
- JavaScript
- CSS
- localStorage
- React Icons

## Структура проекта
src/
├── assets/
│└── logo.png
├── components/
│├── Footer.css
│├── Footer.js
│├── Header.css
│└── Header.js
├── pages/
│ ├── Auth.css
│ ├── Login.js
│ ├── Register.js
│ └── Home.js
├── App.js
├── index.js
└── index.css

## Установка и запуск

### 1. Клонировать проект
bash
git clone https://github.com/SimpleService.git

### 2. Установить зависимости
npm install react-router-dom
npm install react-icons

### 3. Запустить
npm start

