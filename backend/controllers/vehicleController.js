const db = require("../utils/db");

// Основной метод: получение доступных авто
exports.getAvailableVehicles = async (req, res) => {
	try {
		const { from, to, model, category } = req.query;

		// 1. Проверяем обязательные параметры
		if (!from || !to) {
			return res.status(400).json({
				error: 'Требуются параметры "from" и "to" в формате ISO (например, 2025-04-05T10:00:00)',
			});
		}

		const startDateTime = new Date(from);
		const endDateTime = new Date(to);

		if (isNaN(startDateTime) || isNaN(endDateTime)) {
			return res.status(400).json({
				error: "Неверный формат даты. Используйте ISO (например, 2025-04-05T10:00:00)",
			});
		}

		const currentUser = {
			id: 1,
			name: "Иван Петров",
			position: "manager", // ← должность
		};

		// 2. Находим ID категорий, разрешённых для должности
		const allowedCategories = await db("position_comfort_levels")
			.join("position_allowed_categories", "position_comfort_levels.id", "position_allowed_categories.position_id")
			.join("comfort_categories", "position_allowed_categories.category_id", "comfort_categories.id")
			.where("position_comfort_levels.position", currentUser.position)
			.select("comfort_categories.id as category_id", "comfort_categories.name as category_name");

		if (allowedCategories.length === 0) {
			return res.json({ data: [], message: "Нет доступных категорий для вашей должности" });
		}

		const allowedCategoryIds = allowedCategories.map((c) => c.category_id);

		// 3. Строим запрос: доступные автомобили
		let query = db("vehicles")
			.join("vehicle_models", "vehicles.model_id", "vehicle_models.id")
			.join("comfort_categories", "vehicle_models.category_id", "comfort_categories.id")
			.join("drivers", "vehicles.driver_id", "drivers.id")
			.select(
				"vehicles.id",
				"vehicles.license_plate",
				"vehicle_models.name as model",
				"comfort_categories.name as category",
				db.raw("CONCAT(drivers.name, ' (тел. ', drivers.phone, ')') as driver_info"),
			)
			// Исключаем автомобили, которые заняты в этот интервал
			.whereNotExists(function () {
				this.select("*")
					.from("bookings")
					.whereRaw("bookings.vehicle_id = vehicles.id")
					.where("bookings.status", "confirmed")
					.whereRaw("? < bookings.end_datetime", [startDateTime])
					.whereRaw("? > bookings.start_datetime", [endDateTime]);
			})
			// Только авто из разрешённых категорий
			.whereIn("comfort_categories.id", allowedCategoryIds);

		// 4. Фильтры (если заданы)
		if (model) {
			query = query.whereRaw("LOWER(vehicle_models.name) LIKE ?", [`%${model.toLowerCase()}%`]);
		}

		if (category) {
			query = query.whereRaw("LOWER(comfort_categories.name) LIKE ?", [`%${category.toLowerCase()}%`]);
		}

		// 5. Выполняем запрос
		const vehicles = await query;

		// 6. Ответ
		res.json({
			count: vehicles.length,
			data: vehicles,
		});
	} catch (error) {
		console.error("Ошибка получения доступных авто:", error);
		res.status(500).json({ error: "Внутренняя ошибка сервера" });
	}
};
