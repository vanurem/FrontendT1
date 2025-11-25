import { Menubar } from 'primereact/menubar';
import { useNavigate, useLocation } from 'react-router-dom';

export default function BarraNavegacion() {
    const navegar = useNavigate();
    const ubicacion = useLocation();

    const opcionesMenu = [
        {
            label: '🐾 Inicio',
            command: () => navegar('/Home'),
            template: (item, options) => (
                <a
                    className={`p-menuitem-link ${ubicacion.pathname === '/Home' ? 'active-navbar-item' : ''}`}
                    onClick={options.onClick}
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                    <span className="ms-2">{item.label}</span>
                </a>
            )
        },
        {
            label: '🦴 Datos de perros',
            command: () => navegar('/Implementacion'),
            template: (item, options) => (
                <a
                    className={`p-menuitem-link ${ubicacion.pathname === '/Implementacion' ? 'active-navbar-item' : ''}`}
                    onClick={options.onClick}
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                    <span className="ms-2">{item.label}</span>
                </a>
            )
        }
    ];

    const inicio = (
        <span className="navbar-marca fw-bold fs-4 ms-2" style={{ color: '#2c3e50' }}>
            DogInfo
        </span>
    );

    return (
        <div className="card p-0">
            <div className="d-flex align-items-center" style={{ minHeight: '56px' }}>
                <Menubar model={opcionesMenu} start={inicio} className="w-100 barra-menubar" />
            </div>
        </div>
    );
}