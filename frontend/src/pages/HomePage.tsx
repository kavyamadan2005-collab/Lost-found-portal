import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  return (
    <main>
      <div style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#1f2937' }}>
          Welcome to Lost & Found Portal
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#6b7280', marginBottom: '3rem', textAlign: 'center' }}>
          Choose an action to get started
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          maxWidth: '1200px',
          width: '100%'
        }}>
          <button
            onClick={() => navigate('/lost/new')}
            style={{
              padding: '2rem',
              fontSize: '1.2rem',
              fontWeight: '600',
              background: '#dc2626',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(220, 38, 38, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(220, 38, 38, 0.3)';
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>📝</div>
            Post Lost Item
          </button>

          <button
            onClick={() => navigate('/found/new')}
            style={{
              padding: '2rem',
              fontSize: '1.2rem',
              fontWeight: '600',
              background: '#059669',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(5, 150, 105, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(5, 150, 105, 0.3)';
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>✅</div>
            Post Found Item
          </button>

          <button
            onClick={() => navigate('/search')}
            style={{
              padding: '2rem',
              fontSize: '1.2rem',
              fontWeight: '600',
              background: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(37, 99, 235, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🔍</div>
            Search Items
          </button>

          <button
            onClick={() => navigate('/matches')}
            style={{
              padding: '2rem',
              fontSize: '1.2rem',
              fontWeight: '600',
              background: '#7c3aed',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(124, 58, 237, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(124, 58, 237, 0.3)';
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎯</div>
            View Matches
          </button>
        </div>
      </div>
    </main>
  );
}

export default HomePage;
