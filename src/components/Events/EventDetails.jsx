import { Link, Outlet, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "../Header.jsx";
import { useQuery, useMutation } from "@tanstack/react-query";
import { fetchEvent, deleteEvent, queryClient, submitFeedback, fetchEventFeedback } from "../../util/http.js";
import LoadingIndicator from "../UI/LoadingIndicator.jsx";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import Modal from "../UI/Modal.jsx";
export default function EventDetails() {
  const [isDeleting, setIsDeleting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  function handleStartDelete() {
    setIsDeleting(true);
  }
  function handleStopDelete() {
    setIsDeleting(false);
  }

  function handleStartFeedback() {
    setShowFeedbackModal(true);
  }

  function handleStopFeedback() {
    setShowFeedbackModal(false);
    setFeedback("");
  }

  function handleCloseSuccess() {
    setShowSuccessModal(false);
  }

  function toggleDescriptionExpansion() {
    setIsDescriptionExpanded(!isDescriptionExpanded);
  }

  function handleFeedbackSubmit(event) {
    event.preventDefault();
    submitFeedbackMutation({ eventId: id, feedback });
  }
  const navigate = useNavigate();
  const params = useParams();
  const id = params.id;

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["events", id],
    queryFn: ({ signal }) => fetchEvent({ id, signal }),
  });

  const { data: feedbackData, isPending: feedbackPending } = useQuery({
    queryKey: ["feedback", id],
    queryFn: ({ signal }) => fetchEventFeedback({ eventId: id, signal }),
  });

  const {
    mutate: submitFeedbackMutation,
    isPending: isSubmittingFeedback,
    isError: isFeedbackError,
    error: feedbackError,
  } = useMutation({
    mutationFn: submitFeedback,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feedback", id] });
      setFeedback("");
      setShowFeedbackModal(false);
      setShowSuccessModal(true);
    },
  });

  const {
    mutate,
    isPending: isPendingDeletion,
    isError: isErrorDeleting,
    error: deletingError,
  } = useMutation({
    mutationFn: deleteEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["events"],
        refetchType: "none",
      });
      navigate("/events");
    },
  });
  function handleDelete() {
    mutate({ id: id });
  }
  let content;
  if (isPending) {
    content = (
      <div style={{ textAlign: "center" }}>
        <LoadingIndicator />
      </div>
    );
  }
  if (isError) {
    content = (
      <ErrorBlock
        title='Failed to fetch detail'
        message={
          error.info?.message ||
          "Server is not responding. please try again later"
        }
      />
    );
  }

  if (data) {
    const formattedDate = new Date(data.date).toLocaleDateString("en-Us", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    content = (
      <>
        {isDeleting && (
          <Modal onClose={handleStopDelete}>
            <h1>Are you Sure?</h1>
            <p>Do you really want to delete this event? </p>
            <div className='form-actions'>
              {isPendingDeletion && <p>Deleting, please wait...</p>}
              {!isPendingDeletion && (
                <>
                  <button className='button-text' onClick={handleStopDelete}>
                    Close
                  </button>
                  <button className='button' onClick={handleDelete}>
                    Delete
                  </button>
                </>
              )}
            </div>
            {isErrorDeleting && (
              <ErrorBlock
                title='failed to delete event'
                message={
                  deletingError.info?.message || "Failed to delete event"
                }
              />
            )}
          </Modal>
        )}
        <header style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '1rem' }}>{data.title}</h1>
          <nav style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={handleStartDelete}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Delete
            </button>
            <Link 
              to='edit' 
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                textDecoration: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                display: 'inline-block'
              }}
            >
              Edit
            </Link>
          </nav>
        </header>
        
        <div style={{ 
          display: 'flex', 
          gap: '2rem',
          alignItems: 'flex-start',
          marginTop: '1.5rem'
        }}>
          <div id='event-details-content' style={{ 
            flex: 1,
            display: 'flex', 
            flexDirection: 'column'
          }}>
            <img 
              src={`http://localhost:3000/${data.image}`} 
              alt={data.title} 
              style={{ 
                width: '100%', 
                height: '250px', 
                objectFit: 'cover', 
                borderRadius: '12px',
                border: '2px solid #444',
                marginBottom: '1rem'
              }} 
            />
            <div id='event-details-info' style={{ 
              backgroundColor: '#2a2a2a', 
              padding: '1.5rem', 
              borderRadius: '12px',
              flex: 1
            }}>
              <div>
                <div style={{ marginBottom: '1rem' }}>
                  <p id='event-details-location' style={{ color: '#ff66b2', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                    📍 {data.location}
                  </p>
                  <time dateTime={`${data.date}${data.time}`} style={{ color: '#888', fontSize: '0.9rem' }}>
                    📅 {formattedDate} @ {data.time}
                  </time>
                </div>
                <div>
                  <p id='event-details-description' style={{ 
                    color: '#e0e0e0', 
                    lineHeight: '1.6',
                    margin: '0 0 0.5rem 0',
                    overflow: isDescriptionExpanded ? 'visible' : 'hidden',
                    display: isDescriptionExpanded ? 'block' : '-webkit-box',
                    WebkitLineClamp: isDescriptionExpanded ? 'unset' : '3',
                    WebkitBoxOrient: 'vertical',
                    textOverflow: isDescriptionExpanded ? 'initial' : 'ellipsis'
                  }}>
                    {data.description}
                  </p>
                  {data.description && data.description.length > 150 && (
                    <button
                      onClick={toggleDescriptionExpansion}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ff66b2',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        padding: '0',
                        textDecoration: 'underline',
                        fontWeight: '500'
                      }}
                    >
                      {isDescriptionExpanded ? 'Show Less' : 'Load More'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className='feedback-section' style={{ 
            flex: 1,
            backgroundColor: '#1a1a1a', 
            padding: '1.5rem', 
            borderRadius: '12px',
            border: '1px solid #444',
            display: 'flex',
            flexDirection: 'column',
            maxHeight: '600px',
            overflow: 'hidden'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ color: '#fff', margin: 0, fontSize: '1.3rem' }}>Event Feedback</h3>
              <button 
                onClick={handleStartFeedback}
                style={{ 
                  backgroundColor: '#ff66b2', 
                  color: 'white', 
                  border: 'none', 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '6px', 
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                Add Feedback
              </button>
            </div>
            
            {/* Display existing feedback */}
            {feedbackData && feedbackData.length > 0 && (
              <div style={{ 
                flex: 1, 
                overflowY: 'auto', 
                paddingRight: '0.5rem',
                maxHeight: '450px'
              }}>
                <h4 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1rem' }}>What others are saying:</h4>
                {feedbackData.map((item) => (
                  <div key={item.id} style={{ 
                    backgroundColor: '#2a2a2a', 
                    padding: '1rem', 
                    marginBottom: '0.75rem', 
                    borderRadius: '8px',
                    border: '1px solid #444'
                  }}>
                    <p style={{ margin: '0 0 0.5rem 0', color: '#e0e0e0', lineHeight: '1.4', fontSize: '0.9rem' }}>
                      {item.feedback}
                    </p>
                    <small style={{ color: '#888', fontSize: '0.8rem' }}>
                      {new Date(item.timestamp).toLocaleDateString()}
                    </small>
                  </div>
                ))}
              </div>
            )}
            
            {feedbackData && feedbackData.length === 0 && (
              <div style={{ 
                flex: 1, 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'center', 
                alignItems: 'center',
                textAlign: 'center'
              }}>
                <p style={{ color: '#888', fontStyle: 'italic', marginBottom: '1.5rem' }}>
                  No feedback yet. Be the first to share your thoughts!
                </p>
                <button 
                  onClick={handleStartFeedback}
                  style={{ 
                    backgroundColor: '#ff66b2', 
                    color: 'white', 
                    border: 'none', 
                    padding: '0.75rem 1.5rem', 
                    borderRadius: '6px', 
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  Share Your Feedback
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Feedback Modal */}
        {showFeedbackModal && (
          <Modal onClose={handleStopFeedback}>
            <div style={{ 
              padding: '0',
              width: '100%',
              boxSizing: 'border-box'
            }}>
              <h2 style={{ 
                color: '#1d161a', 
                marginBottom: '1.5rem',
                fontSize: '1.5rem',
                textAlign: 'center'
              }}>Share Your Feedback</h2>
              <form onSubmit={handleFeedbackSubmit}>
                <div className='control' style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor='feedback' style={{ 
                    color: '#3c4249', 
                    display: 'block', 
                    marginBottom: '0.5rem',
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase'
                  }}>
                    Your Feedback
                  </label>
                  <textarea
                    id='feedback'
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows='4'
                    placeholder='Tell us what you thought about this event...'
                    style={{ 
                      width: '100%', 
                      padding: '0.5rem', 
                      border: '1px solid #ccc', 
                      borderRadius: '4px', 
                      backgroundColor: '#fff', 
                      color: '#1d161a',
                      fontSize: '1.1rem',
                      fontFamily: 'inherit',
                      resize: 'vertical',
                      minHeight: '100px',
                      boxSizing: 'border-box'
                    }}
                    required
                  />
                </div>
                <div className='form-actions' style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                  <button 
                    type='button' 
                    className='button-text'
                    onClick={handleStopFeedback}
                    style={{ 
                      background: 'transparent', 
                      border: 'none', 
                      color: '#3f0c26', 
                      cursor: 'pointer',
                      fontSize: 'inherit',
                      fontWeight: 'bold',
                      padding: '0.5rem 1rem'
                    }}
                  >
                    Cancel
                  </button>
                  <button 
                    type='submit' 
                    className='button'
                    disabled={isSubmittingFeedback}
                    style={{
                      font: 'inherit',
                      cursor: isSubmittingFeedback ? 'not-allowed' : 'pointer',
                      padding: '0.5rem 1.5rem',
                      border: 'none',
                      backgroundColor: isSubmittingFeedback ? '#ccc' : '#e30d7c',
                      color: '#fff',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      fontSize: 'inherit'
                    }}
                  >
                    {isSubmittingFeedback ? 'Submitting...' : 'Submit Feedback'}
                  </button>
                </div>
              </form>
              
              {isFeedbackError && (
                <ErrorBlock
                  title='Failed to submit feedback'
                  message={feedbackError.info?.message || 'Please try again later.'}
                />
              )}
            </div>
          </Modal>
        )}

        {/* Success Modal */}
        {showSuccessModal && (
          <Modal onClose={handleCloseSuccess}>
            <div style={{ 
              textAlign: 'center', 
              padding: '1rem',
              color: '#1d161a'
            }}>
              <div style={{ 
                width: '60px', 
                height: '60px', 
                backgroundColor: '#28a745', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                margin: '0 auto 1.5rem'
              }}>
                <span style={{ color: 'white', fontSize: '24px' }}>✓</span>
              </div>
              <h2 style={{ color: '#1d161a', marginBottom: '0.5rem' }}>Thank You!</h2>
              <p style={{ color: '#3c4249', marginBottom: '1.5rem' }}>
                Your feedback has been submitted successfully.
              </p>
              <button 
                onClick={handleCloseSuccess}
                className='button'
                style={{
                  font: 'inherit',
                  cursor: 'pointer',
                  padding: '0.5rem 2rem',
                  border: 'none',
                  backgroundColor: '#e30d7c',
                  color: '#fff',
                  borderRadius: '4px',
                  fontWeight: 'bold'
                }}
              >
                OK
              </button>
            </div>
          </Modal>
        )}
      </>
    );
  }
  console.log(data);
  return (
    <>
      <Outlet />
      <Header>
        <Link to='/events' className='nav-item'>
          View all Events
        </Link>
      </Header>
      <article id='event-details' style={{ 
        padding: '2rem', 
        maxWidth: '1200px', 
        margin: '0 auto',
        minHeight: '100vh',
        boxSizing: 'border-box'
      }}>
        {content}
      </article>
    </>
  );
}
