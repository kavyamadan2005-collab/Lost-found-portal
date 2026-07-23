import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem',
        alignItems: 'center'
      }}>
        {/* Left Side - Hero Content */}
        <div style={{ color: 'white' }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            marginBottom: '1.5rem',
            lineHeight: '1.2'
          }}>
            Lost & Found Portal
          </h1>
          <p style={{
            fontSize: '1.25rem',
            marginBottom: '2rem',
            opacity: 0.95,
            lineHeight: '1.6'
          }}>
            Reunite with your lost items using AI-powered image matching. 
            Our smart system uses YOLOv8 deep learning to match lost and found items instantly.
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            marginTop: '2rem'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              padding: '1.5rem',
              borderRadius: '12px',
              flex: 1
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>AI Matching</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                Advanced image recognition
              </p>
            </div>
            <div style={{
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              padding: '1.5rem',
              borderRadius: '12px',
              flex: 1
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚡</div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Fast Results</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                Instant similarity scores
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Card */}
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '3rem',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
        }}>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: '700',
            marginBottom: '1rem',
            color: '#1f2937',
            textAlign: 'center'
          }}>
            Welcome Back
          </h2>
          <p style={{
            textAlign: 'center',
            color: '#6b7280',
            marginBottom: '2rem'
          }}>
            Sign in to access your account or create a new one
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button
              onClick={() => navigate('/login')}
              style={{
                padding: '1rem 2rem',
                fontSize: '1.1rem',
                fontWeight: '600',
                border: 'none',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: '100%'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              🔑 Sign In
            </button>

            <button
              onClick={() => navigate('/register')}
              style={{
                padding: '1rem 2rem',
                fontSize: '1.1rem',
                fontWeight: '600',
                border: '2px solid #667eea',
                borderRadius: '12px',
                background: 'white',
                color: '#667eea',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: '100%'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#f3f4f6';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'white';
              }}
            >
              🎉 Create Account
            </button>

            <div style={{
              marginTop: '1.5rem',
              padding: '1.5rem',
              background: '#f9fafb',
              borderRadius: '12px',
              border: '1px solid #e5e7eb'
            }}>
              <p style={{
                fontSize: '0.9rem',
                color: '#6b7280',
                marginBottom: '0.75rem',
                fontWeight: '600'
              }}>
                📝 Demo Credentials:
              </p>
              <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: '0.25rem 0' }}>
                Email: <strong>a@gmail.com</strong>
              </p>
              <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: '0.25rem 0' }}>
                Password: <strong>123456</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
