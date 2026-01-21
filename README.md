# Система бронирования служебных автомобилей

Веб-приложение для выбора доступного служебного автомобиля на заданное время с учётом должности сотрудника.

## 🛠 Технологии

- **Бэкенд**: Node.js + Express + Knex
- **База данных**: PostgreSQL (в Docker)
- **Фронтенд**: HTML, CSS, JS
- **Миграции и seed**: Knex

## Запуск

1. Запустите базу:
   ```bash
   docker-compose up -d
   Установи зависимости бэкенда:
   ```

bash
cd backend
npm install
Запустите миграции и seed:

bash
npm run migrate
npm run seed
Запустите сервер:

bash
npm run dev
Запустите фронтенд:

bash
cd frontend
npx serve
или

bash
npx http-server
Открой: http://localhost:"Порт"
Порт используйте тот который будет выведен в консоли