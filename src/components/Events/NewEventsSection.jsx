import { Link } from 'react-router-dom';
import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "../../util/http.js";
import LoadingIndicator from "../UI/LoadingIndicator.jsx";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import EventItem from "./EventItem.jsx";

export default function NewEventsSection() {
  const { data, isPending, error, isError } = useQuery({
    queryKey: ["events", { max: 3 }],
    queryFn: ({ signal }) => fetchEvents({ signal, max: 3 }),
    staleTime: 5000,
  });
  let content;

  if (isPending) {
    content = <LoadingIndicator />;
  }

  if (isError) {
    content = (
      <ErrorBlock
        title='An error occurred'
        message={error.info?.message || "failed to fetch events"}
      />
    );
  }

  if (data) {
    content = (
      <ul className='events-list' style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2rem',
        padding: '0',
        margin: '0',
        listStyle: 'none',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {data.map((event, index) => (
          <li key={event.id} style={{
            animation: `fadeInUp 0.6s ease-out ${index * 0.1}s`,
            animationFillMode: 'both'
          }}>
            <EventItem event={event} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section className='content-section' id='new-events-section' style={{
      backgroundColor: '#1a1d29',
      padding: '4rem 2rem',
      position: 'relative',
      minHeight: '600px'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <header style={{
          textAlign: 'center',
          marginBottom: '4rem'
        }}>
          <h2 style={{
            fontSize: '3rem',
            color: '#fff',
            marginBottom: '1rem',
            position: 'relative',
            display: 'inline-block',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
          }}>
            Recently added events
            <div style={{
              position: 'absolute',
              bottom: '-12px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '80px',
              height: '4px',
              backgroundColor: '#ff66b2',
              borderRadius: '2px'
            }}></div>
          </h2>
          <p style={{
            color: '#b6cad5',
            fontSize: '1.2rem',
            maxWidth: '700px',
            margin: '2rem auto 0',
            lineHeight: '1.6',
            fontWeight: '400'
          }}>
            Discover the latest events added by our community. From workshops to meetups, find your next adventure!
          </p>
        </header>
        
        <div style={{
          position: 'relative',
          padding: '0 1rem'
        }}>
          {content}
        </div>
        
        {data && data.length > 0 && (
          <div style={{
            textAlign: 'center',
            marginTop: '4rem'
          }}>
            <Link 
              to="/events/all" 
              style={{
                display: 'inline-block',
                backgroundColor: 'transparent',
                color: '#ff66b2',
                padding: '1rem 2.5rem',
                borderRadius: '50px',
                textDecoration: 'none',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                border: '2px solid #ff66b2',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(255, 102, 178, 0.2)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#ff66b2';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 102, 178, 0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#ff66b2';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 102, 178, 0.2)';
              }}
            >
              View All Events →
            </Link>
          </div>
        )}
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
        
        @media (max-width: 1024px) {
          .events-list {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        
        @media (max-width: 768px) {
          .events-list {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
