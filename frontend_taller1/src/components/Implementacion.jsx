import { useEffect } from 'react';

export default function Implementacion() {
    useEffect(() => {
        document.title = 'Implementación - DogInfo';
    }, []);

    return (
        <div>
            <h1>Implementación de DogInfo</h1>
            <p>Esta es la página de implementación.</p>
        </div>
    );
}
