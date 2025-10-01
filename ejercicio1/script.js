const select = document.querySelector('#character-list');
const img = document.querySelector('.character-image');

const loadCharacters = async () => {
    try {
        const res = await fetch('https://thronesapi.com/api/v2/Characters');
        const characters = await res.json();

        characters.forEach(character => {
            const option = document.createElement('option');
            option.value = character.imageUrl;
            option.textContent = character.fullName;
            select.appendChild(option);
        });

        if(characters.length > 0) {
            img.src = characters[0].imageUrl;
        }
        select.addEventListener('change', (event) => {
            img.src = event.target.value;
        })
    } catch (error) {
        console.error('Error cargando el personaje:', error);
    }
} 

loadCharacters();