import { Link } from 'react-router-dom';

import meetupImg from '../../assets/meetup.jpg';

export default function EventsIntroSection() {
  return (
    <section
      className="content-section"
      id="overview-section"
      style={{ 
        backgroundImage: `url(${meetupImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(34, 44, 49, 0.9) 0%, rgba(17, 29, 50, 0.8) 100%)',
        zIndex: 1
      }}></div>
      
      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        maxWidth: '800px',
        padding: '0 2rem'
      }}>
        <h1 style={{
          fontSize: '4rem',
          fontWeight: 'bold',
          color: '#fff',
          marginBottom: '2rem',
          lineHeight: '1.2',
          textShadow: '2px 4px 8px rgba(0, 0, 0, 0.3)',
          animation: 'fadeInUp 1s ease-out'
        }}>
          BONFIRE EVENTS
        </h1>
        
        <h2 style={{
          fontSize: '2.5rem',
          color: '#fff',
          marginBottom: '1.5rem',
          lineHeight: '1.3',
          textShadow: '1px 2px 4px rgba(0, 0, 0, 0.3)',
          animation: 'fadeInUp 1s ease-out 0.2s',
          animationFillMode: 'both'
        }}>
          Connect with amazing people<br />
          or <strong style={{ color: '#ff66b2', fontWeight: 'bold' }}>find a new passion</strong>
        </h2>
        
        <p style={{
          fontSize: '1.3rem',
          color: '#d9e2f1',
          marginBottom: '3rem',
          lineHeight: '1.6',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
          animation: 'fadeInUp 1s ease-out 0.4s',
          animationFillMode: 'both'
        }}>
          Anyone can organize and join events on Bonfire Events!
        </p>
        
        <div style={{
          animation: 'fadeInUp 1s ease-out 0.6s',
          animationFillMode: 'both'
        }}>
          <Link 
            to="/events/new" 
            className="button"
            style={{
              backgroundColor: '#ff66b2',
              color: '#fff',
              padding: '1.2rem 2.5rem',
              borderRadius: '50px',
              textDecoration: 'none',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              boxShadow: '0 8px 25px rgba(255, 102, 178, 0.3)',
              transition: 'all 0.3s ease',
              display: 'inline-block',
              border: '2px solid transparent'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#e64a9b';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 35px rgba(255, 102, 178, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#ff66b2';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 102, 178, 0.3)';
            }}
          >
            Create your first event
          </Link>
        </div>
        
        <div style={{
          marginTop: '4rem',
          animation: 'fadeInUp 1s ease-out 0.8s',
          animationFillMode: 'both'
        }}>
          <div style={{
            display: 'flex',
            gap: '2rem',
            justifyContent: 'center',
            flexWrap: 'nowrap',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            <Link 
              to="/events/all" 
              style={{
                textAlign: 'center',
                textDecoration: 'none',
                color: '#fff',
                transition: 'transform 0.3s ease',
                display: 'block',
                padding: '1.5rem 1rem',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                flex: '1',
                minWidth: '200px'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 102, 178, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 102, 178, 0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <div style={{
                fontSize: '3rem',
                color: '#ff66b2',
                marginBottom: '0.5rem'
              }}>🎯</div>
              <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Find Events</h3>
              <p style={{ color: '#b6cad5', fontSize: '1rem' }}>Discover amazing events near you</p>
            </Link>
            
            <Link 
              to="/events/new" 
              style={{
                textAlign: 'center',
                textDecoration: 'none',
                color: '#fff',
                transition: 'transform 0.3s ease',
                display: 'block',
                padding: '1.5rem 1rem',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                flex: '1',
                minWidth: '200px'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 102, 178, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 102, 178, 0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <div style={{
                fontSize: '3rem',
                color: '#ff66b2',
                marginBottom: '0.5rem'
              }}>🚀</div>
              <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Create Events</h3>
              <p style={{ color: '#b6cad5', fontSize: '1rem' }}>Organize your own gatherings</p>
            </Link>
            
            <Link 
              to="/events" 
              style={{
                textAlign: 'center',
                textDecoration: 'none',
                color: '#fff',
                transition: 'transform 0.3s ease',
                display: 'block',
                padding: '1.5rem 1rem',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                flex: '1',
                minWidth: '200px'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 102, 178, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 102, 178, 0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <div style={{
                fontSize: '3rem',
                color: '#ff66b2',
                marginBottom: '0.5rem'
              }}>🤝</div>
              <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Connect</h3>
              <p style={{ color: '#b6cad5', fontSize: '1rem' }}>Meet like-minded people</p>
            </Link>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
