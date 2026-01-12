import { useData } from "../services/DataProvider.jsx";
import { Button } from "primereact/button";
import DataViewDog from "./DataViewDog.jsx";

export default function Implementacion() {
  const { data, loading, error, fetchData } = useData();

  return (
    <div className="container py-5">
      
      <div className="d-flex justify-content-between align-items-end mb-5">
          <div>
            <h1 className="fw-bold display-6 mb-2" style={{ color: '#2c3e50' }}>
                Galería de <span style={{ color: '#6366f1' }}>Perros</span>
            </h1>
            <p className="text-muted m-0">Explora nuestra colección de imágenes actualizada en tiempo real.</p>
          </div>
          
          <Button 
            label="Recargar" 
            icon="pi pi-refresh" 
            onClick={fetchData} 
            className="rounded"
            outlined 
            severity="secondary"
            size="small"
          />
      </div>

      <DataViewDog data={data} loading={loading} error={error} />
    </div>
  );
}