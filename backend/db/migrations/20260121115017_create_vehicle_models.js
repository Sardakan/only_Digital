exports.up = function(knex) {
  return knex.schema.createTable('vehicle_models', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable(); // например, "Toyota Camry"
    
    // Внешний ключ на comfort_categories
    table
      .integer('category_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('comfort_categories')
      .onDelete('CASCADE'); // если категорию удалят — удалятся и модели

    table.timestamps(true, true); // created_at, updated_at
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('vehicle_models');
};