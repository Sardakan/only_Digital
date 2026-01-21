exports.up = function (knex) {
	// Таблица с должностями
	return (
		knex.schema
			.createTable("position_comfort_levels", (table) => {
				table.increments("id").primary();
				table.string("position", 100).notNullable().unique();
				table.timestamps(true, true);
			})

			// Промежуточная таблица для связи "many to many"
			.createTable("position_allowed_categories", (table) => {
				table.integer("position_id").unsigned().notNullable().references("id").inTable("position_comfort_levels").onDelete("CASCADE");

				table.integer("category_id").unsigned().notNullable().references("id").inTable("comfort_categories").onDelete("CASCADE");

				// Первичный ключ — пара
				table.primary(["position_id", "category_id"]);
			})
	);
};

exports.down = function (knex) {
	return knex.schema.dropTable("position_allowed_categories").dropTable("position_comfort_levels");
};
