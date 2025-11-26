import React from "react";
import { useData } from "../services/DataProvider.jsx";
import { Button } from "primereact/button";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { ProgressSpinner } from "primereact/progressspinner";

export default function Implementacion() {
  const { data, loading, error, fetchData } = useData();

  const imageBodyTemplate = (rowData) => {
    return <img src={rowData} alt="dog" style={{ width: "100px" }} />;
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Implementación del Proyecto</h2>

      <Button label="Recargar datos" icon="pi pi-refresh" onClick={fetchData} />

      {loading && (
        <div style={{ textAlign: "center", margin: "2rem 0" }}>
          <ProgressSpinner />
        </div>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <DataTable value={data} responsiveLayout="scroll">
          <Column header="Imagen" body={imageBodyTemplate} />
        </DataTable>
      )}
    </div>
  );
}
