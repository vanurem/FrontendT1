export async function getDogs() {
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random/36');
        if (!response.ok) {
            throw new Error('Error al obtener los datos de los perros');
        }

        const data = await response.json();
        const listaUrls = data.message || [];

        const dataTransformada = listaUrls.map((url, index) => {
            const partes = url.split('/');
            const nombreRaza = partes[4] || 'Desconocida';

            return {
                id: index,
                imagen: url,
                raza: nombreRaza
            };
        });

        return dataTransformada; 
    } catch (error) {
        console.error('Error cargando dog data:', error);
        return [];
    }
}