export async function getDogs() {
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random/30');
        if (!response.ok) {
            throw new Error('Error al obtener los datos de los perros');
        }

        const data = await response.json();
        return data.message || []; 
    } catch (error) {
        console.error('Error cargando dog data:', error);
        return [];
    }
}