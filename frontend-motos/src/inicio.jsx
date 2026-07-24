export default function Inicio({ onNavegar }) {
  const modulos = [
    {
      id: 'productos',
      titulo: 'Gestión de Productos',
      descripcion: 'Administra el inventario, precios y refacciones de la tienda.',
      icono: '🏍️',
      badge: 'Inventario'
    },
    {
      id: 'proveedores',
      titulo: 'Gestión de Proveedores',
      descripcion: 'Controla la información de contacto, teléfonos y direcciones.',
      icono: '🏭',
      badge: 'Alianzas'
    },
    {
      id: 'clientes',
      titulo: 'Gestión de Clientes',
      descripcion: 'Base de datos de compradores, correos y números de contacto.',
      icono: '👥',
      badge: 'CRM'
    },
    {
      id: 'compras',
      titulo: 'Gestión de Compras',
      descripcion: 'Registro de entradas de almacén y control de adquisiciones.',
      icono: '📦',
      badge: 'Finanzas'
    },
  ];

  return (
    <div style={{ backgroundColor: '#090d16', minHeight: '100vh', color: '#f8fafc', padding: '2.5rem', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '1150px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        
        {/* Header Superior del Dashboard */}
        <header style={{ backgroundColor: '#111827', border: '1px solid #1f2937', padding: '2rem', borderRadius: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)' }}>
          <div style={{ maxWidth: '600px' }}>
            <div style={{ display: 'inline-block', backgroundColor: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              ⚡ Sistema Web Dinámico
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#ffffff', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span>🏍️</span> Refaccionaria de Motos
            </h1>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: '1.5', margin: 0 }}>
          
            </p>
          </div>

          <div style={{ backgroundColor: '#030712', border: '1px solid #1f2937', padding: '1.25rem 1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div>
              <span style={{ display: 'block', fontSize: '10px', textTransform: 'uppercase', color: '#64748b', fontWeight: '700', letterSpacing: '0.05em' }}>Estado del Servidor</span>
              <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#34d399', display: 'inline-block', boxShadow: '0 0 10px #34d399' }}></span>
                Conectado (Puerto 3000)
              </span>
            </div>
          </div>
        </header>

        {/* Grid de Módulos */}
        <div>
          <h2 style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', paddingLeft: '0.25rem' }}>
            Módulos Principales
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {modulos.map((mod) => (
              <div 
                key={mod.id}
                onClick={() => onNavegar(mod.id)}
                style={{
                  backgroundColor: '#111827',
                  border: '1px solid #1f2937',
                  borderRadius: '1.5rem',
                  padding: '1.75rem',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#3b82f6';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#1f2937';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                    <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '1rem', backgroundColor: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                      {mod.icono}
                    </div>
                    <span style={{ backgroundColor: '#1f2937', color: '#cbd5e1', fontSize: '11px', fontWeight: '600', padding: '0.25rem 0.75rem', borderRadius: '9999px', border: '1px solid #374151' }}>
                      {mod.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#ffffff', margin: '0 0 0.5rem 0' }}>
                    {mod.titulo}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: '1.5', margin: 0 }}>
                    {mod.descripcion}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid #1f2937', marginTop: '1.5rem', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', fontWeight: 'bold', color: '#60a5fa' }}>
                  <span>Acceder al módulo</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer style={{ maxWidth: '1150px', margin: '3rem auto 0 auto', borderTop: '1px solid #111827', paddingTop: '1.5rem', textAlign: 'center', fontSize: '0.75rem', color: '#475569' }}>
        Panel Administrativo Profesional • Desarrollado con React, Tailwind CSS y Node.js
      </footer>
    </div>
  );
}