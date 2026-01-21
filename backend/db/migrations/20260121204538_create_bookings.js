exports.up = function (knex) {
	return knex.schema.createTable("bookings", (table) => {
		table.increments("id").primary();

		// Какой автомобиль
		table.integer("vehicle_id").unsigned().notNullable().references("id").inTable("vehicles").onDelete("CASCADE");

		// Кто забронировал
		table.integer("employee_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");

		// Время начала и окончания
		table.dateTime("start_datetime").notNullable();
		table.dateTime("end_datetime").notNullable();

		// Статус
		table
			.enu("status", ["confirmed", "cancelled"], {
				useNative: true,
				existingType: false,
				enumName: "booking_status",
			})
			.defaultTo("confirmed");

		table.timestamps(true, true);

		// Индекс для быстрого поиска по времени
		table.index(["vehicle_id", "start_datetime", "end_datetime"]);
	});
};

exports.down = function (knex) {
	return knex.schema.dropTable("bookings");
};
