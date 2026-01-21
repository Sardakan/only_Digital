exports.up = function (knex) {
	return knex.schema.createTable("drivers", (table) => {
		table.increments("id").primary();
		table.string("name", 100).notNullable();
		table.string("phone", 20).notNullable();
		table.integer("user_id").unsigned().nullable(); // Убрали .references() — пока нет таблицы users
		table.timestamps(true, true);
	});
};

exports.down = function (knex) {
	return knex.schema.dropTable("drivers");
};
