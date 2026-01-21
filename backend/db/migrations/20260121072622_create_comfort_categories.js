exports.up = function (knex) {
	return knex.schema.createTable("comfort_categories", (table) => {
		table.increments("id").primary(); // id SERIAL PRIMARY KEY
		table.string("name", 50).notNullable().unique(); // название категории
		table.timestamps(true, true); // created_at, updated_at
	});
};

exports.down = function (knex) {
	return knex.schema.dropTable("comfort_categories");
};
