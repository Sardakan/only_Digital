exports.seed = async function (knex) {
	// Очищаем в правильном порядке
	await knex("bookings").del();
	await knex("vehicles").del();
	await knex("drivers").del();
	await knex("users").del();
	await knex("position_allowed_categories").del();
	await knex("position_comfort_levels").del();
	await knex("vehicle_models").del();
	await knex("comfort_categories").del();

	// 1. Категории
	await knex("comfort_categories").insert([{ name: "Первая" }, { name: "Вторая" }, { name: "Третья" }]);
	const categories = await knex("comfort_categories").select("id", "name");

	const firstCategoryId = categories.find((c) => c.name === "Первая").id;
	const secondCategoryId = categories.find((c) => c.name === "Вторая").id;
	const thirdCategoryId = categories.find((c) => c.name === "Третья").id;

	// 2. Должности
	await knex("position_comfort_levels").insert([{ position: "director" }, { position: "manager" }, { position: "employee" }]);
	const positions = await knex("position_comfort_levels").select("id", "position");

	const directorPos = positions.find((p) => p.position === "director").id;
	const managerPos = positions.find((p) => p.position === "manager").id;
	const employeePos = positions.find((p) => p.position === "employee").id;

	// Привязка категорий к должностям
	await knex("position_allowed_categories").insert([
		{ position_id: directorPos, category_id: firstCategoryId },
		{ position_id: directorPos, category_id: secondCategoryId },
		{ position_id: managerPos, category_id: secondCategoryId },
		{ position_id: managerPos, category_id: thirdCategoryId },
		{ position_id: employeePos, category_id: thirdCategoryId },
	]);

	// 3. Модели авто
	await knex("vehicle_models").insert([
		{ name: "Mercedes S-Class", category_id: firstCategoryId },
		{ name: "BMW 5 Series", category_id: secondCategoryId },
		{ name: "Toyota Camry", category_id: secondCategoryId },
		{ name: "Kia Rio", category_id: thirdCategoryId },
	]);
	const models = await knex("vehicle_models").select("id", "name");

	const mercedesId = models.find((m) => m.name === "Mercedes S-Class").id;
	const bmwId = models.find((m) => m.name === "BMW 5 Series").id;
	const toyotaId = models.find((m) => m.name === "Toyota Camry").id;
	const kiaId = models.find((m) => m.name === "Kia Rio").id;

	// 4. Водители
	await knex("drivers").insert([
		{ name: "Андрей Смирнов", phone: "+7 (912) 345-67-81" },
		{ name: "Дмитрий Петров", phone: "+7 (912) 345-67-82" },
		{ name: "Сергей Иванов", phone: "+7 (912) 345-67-83" },
		{ name: "Алексей Кузнецов", phone: "+7 (912) 345-67-84" },
	]);
	const drivers = await knex("drivers").select("id", "name");

	// 5. Пользователи
	await knex("users").insert([
		{ name: "Иван Петров", email: "ivan@example.com", position: "manager" },
		{ name: "Ольга Сидорова", email: "olga@example.com", position: "director" },
		{ name: "Алексей Козлов", email: "alex@example.com", position: "employee" },
	]);
	const users = await knex("users").select("id", "name", "position");

	// 6. Автомобили
	await knex("vehicles").insert([
		{ model_id: mercedesId, license_plate: "A001AA", driver_id: drivers[0].id },
		{ model_id: bmwId, license_plate: "B002BB", driver_id: drivers[1].id },
		{ model_id: toyotaId, license_plate: "C003CC", driver_id: drivers[2].id },
		{ model_id: kiaId, license_plate: "D004DD", driver_id: drivers[3].id },
	]);
	const vehicles = await knex("vehicles").select("id", "license_plate");

	// 7. Бронирования
	const mercedesVehicleId = vehicles.find((v) => v.license_plate === "A001AA").id;
	const toyotaVehicleId = vehicles.find((v) => v.license_plate === "C003CC").id;
	const directorId = users.find((u) => u.name === "Ольга Сидорова").id;
	const managerId = users.find((u) => u.name === "Иван Петров").id;

	await knex("bookings").insert([
		{
			vehicle_id: mercedesVehicleId,
			employee_id: directorId,
			start_datetime: "2025-04-05 09:00:00",
			end_datetime: "2025-04-05 11:00:00",
			status: "confirmed",
		},
		{
			vehicle_id: toyotaVehicleId,
			employee_id: managerId,
			start_datetime: "2025-04-05 13:00:00",
			end_datetime: "2025-04-05 15:00:00",
			status: "confirmed",
		},
	]);
};
