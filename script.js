const container = document.getElementById('characters-container');
const API_URL = 'https://thesimpsonsapi.com/api/characters';
const CDN_URL = 'https://cdn.thesimpsonsapi.com/500'; // Usamos 500px para calidad balanceada

// Función para obtener los datos de la API
async function getCharacters() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        // La API devuelve los personajes en la propiedad "results"
        renderCharacters(data.results);
    } catch (error) {
        console.error("Error al obtener personajes:", error);
        container.innerHTML = `<p class="loading">Error al cargar datos. Inténtalo de nuevo más tarde.</p>`;
    }
}

// Función para pintar los personajes en el HTML
function renderCharacters(characters) {
    container.innerHTML = ''; 

    characters.forEach(char => {
        const card = document.createElement('div');
        card.classList.add('card');

        // Lógica para asignar clase de color según el status
        // Convertimos a minúsculas para evitar problemas de comparación
        const status = char.status ? char.status.toLowerCase() : '';
        
        if (status === 'alive') {
            card.classList.add('alive');
        } else if (status === 'deceased') {
            card.classList.add('deceased');
        }

        const imageUrl = `${CDN_URL}${char.portrait_path}`;

        card.innerHTML = `
            <img src="${imageUrl}" alt="${char.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/500x500?text=No+Image'">
            <div class="card-info">
                <h2>${char.name}</h2>
                <p><strong>Ocupación:</strong> ${char.occupation || 'Desconocida'}</p>
                <p><strong>Edad:</strong> ${char.age || '?'}</p>
                <p class="phrases"><em>"${char.phrases[0] || '...'}"</em></p>
                <span class="status">${char.status}</span>
            </div>
        `;
        container.appendChild(card);
    });
}

// Iniciar la aplicación
getCharacters();