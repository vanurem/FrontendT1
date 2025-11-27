import { Menubar } from 'primereact/menubar';
import { useNavigate, useLocation } from 'react-router-dom';

export default function BarraNavegacion() {
    const navegar = useNavigate();
    const ubicacion = useLocation();

    const itemRenderer = (item, options) => (
        <a 
            className={`d-flex align-items-center p-menuitem-link ${ubicacion.pathname === item.path ? 'active-navbar-item' : ''}`}
            onClick={(e) => {
                options.onClick(e);
                item.command();
            }}
            style={{ 
                cursor: 'pointer', 
                padding: '0.8rem 1.5rem', 
                borderRadius: '12px',
                gap: '10px',
                textDecoration: 'none'
            }}
        >
            <span className={`${item.icon} fs-5 text-primary`}></span>
            <span className="fw-medium text-dark">{item.label}</span>
        </a>
    );

    const opcionesMenu = [
        {
            label: 'Inicio',
            icon: 'pi pi-th-large',
            path: '/Home',
            className: 'ms-4',
            command: () => navegar('/Home'),
            template: itemRenderer
        },
        {
            label: 'Galería',
            icon: 'pi pi-camera',
            path: '/Implementacion',
            className: 'ms-4',
            command: () => navegar('/Implementacion'),
            template: itemRenderer
        }
    ];

    const inicio = (
        <div 
            className="d-flex align-items-center me-5 h-100" 
            style={{ cursor: 'pointer' }}
            onClick={() => navegar('/Home')}
        >
            <span className="fw-bold fs-3" style={{ color: '#6366f1', fontFamily: 'var(--font-family)', lineHeight: '1' }}>
                DogView 🐾
            </span>
        </div>
    );

    return (
        <div className="shadow-sm sticky-top bg-white" style={{ zIndex: 1000 }}>
            <div className="container-fluid px-4 px-md-5">
                <Menubar 
                    model={opcionesMenu} 
                    start={inicio} 
                    className="border-0 bg-transparent py-0" 
                    style={{ minHeight: '80px', display: 'flex', alignItems: 'center' }}
                />
            </div>
        </div>
    );
}