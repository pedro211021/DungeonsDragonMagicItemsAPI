export default async function mostrarHome() {
  const appContainer = document.getElementById("app");
  appContainer.innerHTML = "<h2>Cargando ítems mágicos...</h2>";

  try {
    // 1️⃣ Obtener lista de ítems mágicos
    const response = await fetch("https://www.dnd5eapi.co/api/2014/magic-items");
    const data = await response.json();
    const items = data.results;

    // Limpiar contenedor
    appContainer.innerHTML = "<h2>Magic Items</h2>";

    // 2️⃣ Crear tarjetas para cada ítem
    items.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("app-card");

      card.innerHTML = `
        <div class="app-info">
          <h2>${item.name}</h2>
          <p><strong>Index:</strong> ${item.index}</p>
          <button class="ver-detalle" data-id="${item.index}">
            Ver detalles
          </button>
        </div>
      `;

      appContainer.appendChild(card);
    });

    // 3️⃣ Configurar botones "Ver detalles"
    document.querySelectorAll(".ver-detalle").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const index = e.target.dataset.id;
        mostrarDetalles(index);
      });
    });

  } catch (error) {
    console.error("Error al cargar los datos:", error);
    appContainer.innerHTML = "<p>Error al cargar los ítems mágicos 😢</p>";
  }
}


// 📌 FUNCIÓN PARA VER DETALLES DE UN ÍTEM
async function mostrarDetalles(index) {
  const appContainer = document.getElementById("app");
  appContainer.innerHTML = "<h2>Cargando detalles...</h2>";

  try {
    const response = await fetch(`https://www.dnd5eapi.co/api/2014/magic-items/${index}`);
    const item = await response.json();

    appContainer.innerHTML = `
      <div class="detalle-card">
        <h2>${item.name}</h2>
        <p><strong>Tipo:</strong> ${item.type}</p>
        <p><strong>Rareza:</strong> ${item.rarity}</p>
        <p><strong>Descripción:</strong></p>
        <p>${item.desc ? item.desc.join("<br><br>") : "Sin descripción disponible."}</p>

        <button id="volverHome">Volver</button>
      </div>
    `;

    // Botón para volver al Home
    document.getElementById("volverHome").addEventListener("click", mostrarHome);

  } catch (error) {
    console.error("Error al cargar detalles:", error);
    appContainer.innerHTML = "<p>Error al cargar el detalle 😢</p>";
  }
}
