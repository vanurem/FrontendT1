import React from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Avatar } from 'primereact/avatar';
import { Tag } from 'primereact/tag';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="container py-5">
            
            <Card className="shadow-lg border-0 mb-5" style={{ borderRadius: '1.5rem', overflow: 'hidden' }}>
                <div className="row g-0 align-items-center">
                    <div className="col-md-7 p-4">
                        <Tag value="Taller 2 - React" severity="info" className="mb-3" rounded></Tag>
                        <h1 className="display-4 fw-bold text-secondary mb-3">
                            Bienvenido a <span style={{ color: '#6366f1' }}>DogView</span> 🐾
                        </h1>
                        <p className="lead text-muted mb-4" style={{ lineHeight: '1.8' }}>
                            Esta aplicación consulta la Dog CEO API en tiempo real, procesando datos externos
                            para generar automáticamente una galería visual y dinámica de diversas razas caninas.
                        </p>
                        
                        <div className="d-flex gap-3">
                            <Button 
                                label="Ver galería de perros" 
                                icon="pi pi-search" 
                                size="large" 
                                className='rounded'
                                onClick={() => navigate('/Implementacion')}
                            />
                            <Button 
                                label="Repositorio" 
                                icon="pi pi-github" 
                                size="large" 
                                severity="secondary" 
                                className='rounded'
                                text 
                                onClick={() => window.open('https://github.com/vanurem/FrontendT1/tree/Taller2', '_blank')}
                            />
                        </div>
                    </div>
                    <div className="col-md-5 d-none d-md-block rounded" style={{ overflow: 'hidden', height: '100%' }}>
                        <img 
                            src="https://images.dog.ceo/breeds/retriever-golden/n02099601_10.jpg" 
                            alt="Happy Dog" 
                            style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '400px' }}
                        />
                    </div>
                </div>
            </Card>

            <div className="row mt-5">
                <div className="col-md-6 mb-4">
                    <Card title="Equipo de Desarrollo" subTitle="Estudiantes USM" className="h-100 shadow-sm border-0" style={{ borderRadius: '1rem' }}>
                        <div className="d-flex flex-column gap-3 mt-3">
                            
                            <div className="d-flex align-items-center p-3 gap-4 rounded" style={{ backgroundColor: '#f8f9fa' }}>
                                <Avatar icon="pi pi-user" size="large" shape="circle" className="mr-3 bg-secondary" style={{color: '#ffffff' }} />
                                <div>
                                    <h5 className="mb-0 fw-bold">Zada Riquelme</h5>
                                    <small className="text-muted">Desarrolladora Frontend</small>
                                </div>
                            </div>

                            <div className="d-flex align-items-center p-3 gap-4 rounded" style={{ backgroundColor: '#f8f9fa' }}>
                                <Avatar icon="pi pi-user" size="large" shape="circle" className="mr-3" style={{ backgroundColor: '#6366f1', color: '#ffffff' }} />
                                <div>
                                    <h5 className="mb-0 fw-bold">Vania Reyes</h5>
                                    <small className="text-muted">Desarrolladora Frontend</small>
                                </div>
                            </div>

                        </div>
                    </Card>
                </div>

                <div className="col-md-6 mb-4">
                    <Card title="Tecnologías Usadas" subTitle="Herramientas del Proyecto" className="h-100 shadow-sm border-0" style={{ borderRadius: '1rem' }}>
                        <p className="mb-4 text-muted">El desarrollo implementa las siguientes librerías y estándares solicitados:</p>
                        
                        <div className="d-flex flex-wrap gap-2">
                            <Tag value="React 19" icon="pi pi-spin pi-cog" rounded severity="info"></Tag>
                            <Tag value="Vite" icon="pi pi-bolt" rounded severity="warning"></Tag>
                            <Tag value="PrimeReact" icon="pi pi-box" rounded severity="success"></Tag>
                            <Tag value="Bootstrap 5" icon="pi pi-th-large" rounded severity="primary"></Tag>
                            <Tag value="Fetch API" icon="pi pi-cloud" rounded severity="danger"></Tag>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}