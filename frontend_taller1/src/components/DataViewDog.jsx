import { DataView } from 'primereact/dataview';
import { ProgressSpinner } from 'primereact/progressspinner';

export default function DataViewDog({ data, loading, error }) {
    
    const itemTemplate = (perro) => {
        return (
            <div className="col-12 col-md-6 col-lg-4 col-xl-3 p-2">
                <div 
                    className="card shadow-sm border-0 h-100" 
                    style={{ borderRadius: '1.5rem', overflow: 'hidden', cursor: 'pointer' }}
                >
                    <div style={{ height: '250px', position: 'relative' }}>
                        <img
                            src={perro.imagen}
                            alt={perro.raza}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>

                    <div className="card-body p-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <h6 className="card-title fw-bold m-0 text-dark" style={{ textTransform: 'capitalize' }}>
                                {perro.raza}
                            </h6>
                            <span className="badge bg-light text-secondary rounded-pill">#{perro.id}</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="d-flex flex-column align-items-center justify-content-center p-5" style={{ minHeight: '400px' }}>
                <ProgressSpinner style={{width: '50px', height: '50px'}} strokeWidth="4" />
                <h5 className="text-secondary mt-3 fw-light">Cargando galería...</h5>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger d-flex align-items-center shadow-sm" role="alert" style={{ borderRadius: '1rem' }}>
                <i className="pi pi-exclamation-triangle me-3 fs-4"></i>
                <div>{error}</div>
            </div>
        );
    }

    return (
        <DataView 
            value={data} 
            itemTemplate={itemTemplate} 
            paginator 
            rows={12} 
            layout="grid"
            pt={{ 
                root: { className: 'bg-transparent border-0' },
                header: { className: 'd-none' },
                content: { className: 'bg-transparent border-0 p-0' },
                grid: { className: 'row g-3' }
            }}
        />
    );
}