exports.up = function (knex) {
	return knex.schema.createTable("vehicles", (table) => {
		table.increments("id").primary();

		// Связь с моделью
		table.integer("model_id").unsigned().notNullable().references("id").inTable("vehicle_models").onDelete("CASCADE");

		// Госномер
		table.string("license_plate", 20).notNullable().unique();

		// Связь с водителем
		table.integer("driver_id").unsigned().notNullable().references("id").inTable("drivers").onDelete("CASCADE");

		table.timestamps(true, true);
	});
};

exports.down = function (knex) {
	return knex.schema.dropTable("vehicles");
};
