const express = require("express");
const cors = require("cors");
require("dotenv").config();

const vehicleRoutes = require("./routes/vehicleRoutes"); // 👈 добавь эту строку

const app = express();

app.use(cors());
app.use(express.json());

// 👇 Подключаем маршруты
app.use("/api/vehicles", vehicleRoutes);

// Тестовый маршрут
app.get("/", (req, res) => {
	res.json({ message: "Сервер работает! Добро пожаловать в систему бронирования автомобилей." });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
	console.log(`Сервер запущен на http://localhost:${PORT}`);
	console.log(`API доступно: http://localhost:${PORT}/api/vehicles/available`);
});
