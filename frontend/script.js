document.addEventListener("DOMContentLoaded", () => {
	const form = document.getElementById("search-form");
	const resultsContainer = document.getElementById("results");
	const loadingIndicator = document.getElementById("loading");
	const errorElement = document.getElementById("error");

	// Слушаем отправку формы
	form.addEventListener("submit", async (e) => {
		e.preventDefault(); // Не перезагружаем страницу

		// Скрываем предыдущие результаты и ошибки
		resultsContainer.innerHTML = "";
		errorElement.classList.add("hidden");
		loadingIndicator.classList.remove("hidden");

		// Собираем данные из формы
		const from = document.getElementById("from").value;
		const to = document.getElementById("to").value;
		const model = document.getElementById("model").value.trim();
		const category = document.getElementById("category").value.trim();

		// Формируем URL с параметрами
		const params = new URLSearchParams({ from, to });
		if (model) params.append("model", model);
		if (category) params.append("category", category);

		const apiUrl = `http://localhost:3000/api/vehicles/available?${params}`;

		try {
			const response = await fetch(apiUrl);

			if (!response.ok) {
				throw new Error(`Ошибка ${response.status}: ${response.statusText}`);
			}

			const data = await response.json();

			// Скрываем индикатор загрузки
			loadingIndicator.classList.add("hidden");

			// Показываем результаты
			if (data.count === 0) {
				resultsContainer.innerHTML = "<p>❌ Нет доступных автомобилей по вашему запросу.</p>";
				return;
			}

			// Рисуем карточки автомобилей
			data.data.forEach((vehicle) => {
				const carCard = document.createElement("div");
				carCard.className = "car-card";

				carCard.innerHTML = `
          <h3>${vehicle.model}</h3>
          <p><strong>Госномер:</strong> <span class="license-plate">${vehicle.license_plate}</span></p>
          <p><strong>Категория:</strong> ${vehicle.category}</p>
          <p class="driver"><strong>Водитель:</strong> ${vehicle.driver_info}</p>
        `;

				resultsContainer.appendChild(carCard);
			});
		} catch (err) {
			loadingIndicator.classList.add("hidden");
			errorElement.textContent = `Ошибка: ${err.message}`;
			errorElement.classList.remove("hidden");
			console.error("Fetch error:", err);
		}
	});
});
