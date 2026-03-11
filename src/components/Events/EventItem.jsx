import { Link } from "react-router-dom";

export default function EventItem({ event }) {
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className='event-item' style={{
      backgroundColor: '#2a2d3a',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
      transition: 'all 0.3s ease',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      cursor: 'pointer'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-8px)';
      e.currentTarget.style.boxShadow = '0 16px 48px rgba(255, 102, 178, 0.2)';
      e.currentTarget.style.borderColor = 'rgba(255, 102, 178, 0.3)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    }}>
      <div style={{ position: 'relative', overflow: 'hidden', height: '200px' }}>
        <img 
          src={`http://localhost:3000/${event.image}`} 
          alt={event.title} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'scale(1.05)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'scale(1)';
          }}
        />
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.7) 100%)',
          pointerEvents: 'none'
        }}></div>
      </div>
      
      <div className='event-item-content' style={{
        padding: '1.5rem',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}>
        <div>
          <h2 style={{
            color: '#fff',
            fontSize: '1.4rem',
            marginBottom: '1rem',
            lineHeight: '1.3',
            fontWeight: 'bold',
            textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)'
          }}>{event.title}</h2>
          
          <div style={{ marginBottom: '1rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '0.5rem',
              color: '#ff66b2',
              fontSize: '0.9rem',
              fontWeight: '500'
            }}>
              <span style={{ marginRight: '0.5rem' }}>📅</span>
              <span className='event-item-date'>{formattedDate}</span>
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              color: '#b6cad5',
              fontSize: '0.9rem'
            }}>
              <span style={{ marginRight: '0.5rem' }}>📍</span>
              <span className='event-item-location'>{event.location}</span>
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '1.5rem' }}>
          <Link 
            to={`/events/${event.id}`} 
            className='button'
            style={{
              display: 'inline-block',
              width: '100%',
              textAlign: 'center',
              backgroundColor: '#ff66b2',
              color: '#fff',
              padding: '0.8rem 1.5rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '1rem',
              fontWeight: 'bold',
              transition: 'all 0.3s ease',
              border: '2px solid transparent'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#e64a9b';
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 102, 178, 0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#ff66b2';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
