import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "../../util/http.js";
import LoadingIndicator from "../UI/LoadingIndicator.jsx";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import EventItem from "./EventItem.jsx";
import { Link } from "react-router-dom";
import Header from "../Header.jsx";

export default function AllEvents() {
  const { data, isPending, error, isError } = useQuery({
    queryKey: ["events"],
    queryFn: ({ signal }) => fetchEvents({ signal }),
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
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1.5rem',
        padding: '0',
        margin: '0',
        listStyle: 'none'
      }}>
        {data.map((event, index) => (
          <li key={event.id} style={{
            animation: `fadeInUp 0.6s ease-out ${index * 0.05}s`,
            animationFillMode: 'both'
          }}>
            <EventItem event={event} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      <Header>
        <Link to='/events/new' className='button'>
          New Event
        </Link>
        <Link to='/events' style={{ marginLeft: '1rem', color: '#b6cad5', textDecoration: 'none' }}>
          ← Back to Events
        </Link>
      </Header>
      <section className='content-section' id='all-events-section' style={{
        backgroundColor: '#1a1d29',
        padding: '4rem 2rem',
        minHeight: '100vh'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <header style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h1 style={{
              fontSize: '3.5rem',
              color: '#fff',
              marginBottom: '1rem',
              position: 'relative',
              display: 'inline-block',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
            }}>
              All Events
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
            </h1>
            <p style={{
              color: '#b6cad5',
              fontSize: '1.2rem',
              maxWidth: '700px',
              margin: '2rem auto 0',
              lineHeight: '1.6',
              fontWeight: '400'
            }}>
              Browse through all available events and find your perfect match. From workshops to social gatherings, discover amazing experiences!
            </p>
          </header>
          
          <div style={{
            position: 'relative',
            padding: '0 1rem'
          }}>
            {content}
          </div>
          
          {data && data.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              color: '#b6cad5'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>No events found</h3>
              <p style={{ marginBottom: '2rem' }}>Be the first to create an amazing event!</p>
              <Link 
                to="/events/new" 
                className="button"
                style={{
                  backgroundColor: '#ff66b2',
                  color: '#fff',
                  padding: '1rem 2rem',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  display: 'inline-block'
                }}
              >
                Create New Event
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
          
          @media (max-width: 1200px) {
            .events-list {
              grid-template-columns: repeat(3, 1fr) !important;
            }
          }
          
          @media (max-width: 900px) {
            .events-list {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          
          @media (max-width: 600px) {
            .events-list {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>
    </>
  );
}
