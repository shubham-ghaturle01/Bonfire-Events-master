import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import Modal from "../UI/Modal.jsx";
import ImagePicker from "../ImagePicker.jsx";
import { fetchSelectableImages } from "../../util/http.js";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import { queryClient } from "../../util/http.js";
import { showSuccessToast, showErrorToast } from "../UI/Toast.jsx";
import { createNewEvent } from "../../util/http.js";

export default function NewEvent() {
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate();

  const { data, isPending, isError } = useQuery({
    queryKey: ["images"],
    queryFn: ({ signal }) => fetchSelectableImages({ signal }),
  });

  function handleSelectImage(image) {
    setSelectedImage(image);
  }

  const { mutate, isPending: isSubmitting, isError: isSubmitError, error } = useMutation({
    mutationFn: createNewEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
      showSuccessToast("Event created successfully! 🎉");
      navigate("/events");
    },
    onError: () => {
      showErrorToast("Failed to create event. Please try again.");
    },
  });

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    mutate({ event: { ...data, image: selectedImage } });
  }

  return (
    <Modal onClose={() => navigate("../")}>
      <div style={{
        backgroundColor: '#ffffff',
        padding: '0',
        borderRadius: '12px',
        maxWidth: '500px',
        width: '100%',
        border: '1px solid #e0e0e0',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '1.2rem',
          borderBottom: '1px solid #e0e0e0',
          flexShrink: 0
        }}>
          <h2 style={{
            color: '#333',
            fontSize: '1.2rem',
            margin: '0',
            textAlign: 'center',
            fontWeight: 'bold'
          }}>
            Create New Event
          </h2>
        </div>
        
        <div style={{
          padding: '1.2rem',
          flex: 1,
          overflowY: 'auto'
        }}>
          <form onSubmit={handleSubmit} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem'
            }}>
              <label htmlFor='title' style={{
                color: '#333',
                fontSize: '13px',
                fontWeight: '600',
                marginBottom: '0.2rem'
              }}>📝 Event Title</label>
              <input
                type='text'
                id='title'
                name='title'
                required
                placeholder="Enter event title..."
                style={{
                  padding: '0.6rem',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  backgroundColor: '#ffffff',
                  color: '#333',
                  fontSize: '14px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#ff66b2';
                  e.currentTarget.style.outline = 'none';
                  e.currentTarget.style.boxShadow = '0 0 0 2px rgba(255,102,178,0.2)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#ddd';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem'
            }}>
              <label htmlFor='description' style={{
                color: '#333',
                fontSize: '13px',
                fontWeight: '600',
                marginBottom: '0.2rem'
              }}>📄 Description</label>
              <textarea
                id='description'
                name='description'
                required
                rows={2}
                placeholder="Describe your event..."
                style={{
                  padding: '0.6rem',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  backgroundColor: '#ffffff',
                  color: '#333',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#ff66b2';
                  e.currentTarget.style.outline = 'none';
                  e.currentTarget.style.boxShadow = '0 0 0 2px rgba(255,102,178,0.2)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#ddd';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                }}
              />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.8rem'
            }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem'
              }}>
                <label htmlFor='date' style={{
                  color: '#333',
                  fontSize: '13px',
                  fontWeight: '600',
                  marginBottom: '0.2rem'
                }}>📅 Date</label>
                <input
                  type='date'
                  id='date'
                  name='date'
                  required
                  min={new Date().toISOString().split('T')[0]}
                  style={{
                    padding: '0.6rem',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    backgroundColor: '#ffffff',
                    color: '#333',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#ff66b2';
                    e.currentTarget.style.outline = 'none';
                    e.currentTarget.style.boxShadow = '0 0 0 2px rgba(255,102,178,0.2)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#ddd';
                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                  }}
                />
              </div>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem'
              }}>
                <label htmlFor='time' style={{
                  color: '#333',
                  fontSize: '13px',
                  fontWeight: '600',
                  marginBottom: '0.2rem'
                }}>🕐 Time</label>
                <input
                  type='time'
                  id='time'
                  name='time'
                  required
                  style={{
                    padding: '0.6rem',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    backgroundColor: '#ffffff',
                    color: '#333',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#ff66b2';
                    e.currentTarget.style.outline = 'none';
                    e.currentTarget.style.boxShadow = '0 0 0 2px rgba(255,102,178,0.2)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#ddd';
                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                  }}
                />
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem'
            }}>
              <label htmlFor='location' style={{
                color: '#333',
                fontSize: '13px',
                fontWeight: '600',
                marginBottom: '0.2rem'
              }}>📍 Location</label>
              <input
                type='text'
                id='location'
                name='location'
                required
                placeholder="Enter event location..."
                style={{
                  padding: '0.6rem',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  backgroundColor: '#ffffff',
                  color: '#333',
                  fontSize: '14px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#ff66b2';
                  e.currentTarget.style.outline = 'none';
                  e.currentTarget.style.boxShadow = '0 0 0 2px rgba(255,102,178,0.2)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#ddd';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem'
            }}>
              <label style={{
                color: '#333',
                fontSize: '13px',
                fontWeight: '600',
                marginBottom: '0.2rem'
              }}>🖼️ Event Image</label>
              {isPending && (
                <div style={{
                  color: '#666',
                  fontSize: '13px',
                  textAlign: 'center',
                  padding: '0.8rem',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '6px',
                  border: '1px solid #ddd'
                }}>
                  Loading images...
                </div>
              )}
              {isError && (
                <ErrorBlock
                  title='Failed to load images'
                  message='Please try again later'
                />
              )}
              {data && (
                <div style={{
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  backgroundColor: '#f8f9fa',
                  padding: '0.8rem'
                }}>
                  <ImagePicker
                    images={data}
                    onSelect={handleSelectImage}
                    selectedImage={selectedImage}
                  />
                </div>
              )}
            </div>
          </form>
        </div>

        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '0.8rem 1.2rem',
          borderTop: '1px solid #e0e0e0',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '0.6rem',
          flexShrink: 0
        }}>
          <button 
            type='button' 
            onClick={() => navigate("../")}
            style={{
              background: '#ffffff',
              border: '1px solid #ddd',
              color: '#666',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              padding: '0.6rem 1.2rem',
              borderRadius: '6px',
              transition: 'all 0.3s ease',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#f8f9fa';
              e.currentTarget.style.borderColor = '#ff66b2';
              e.currentTarget.style.color = '#ff66b2';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.borderColor = '#ddd';
              e.currentTarget.style.color = '#666';
            }}
          >
            Cancel
          </button>
          <button 
            type='submit' 
            onClick={handleSubmit}
            disabled={isSubmitting}
            style={{
              backgroundColor: isSubmitting ? '#ccc' : '#ff66b2',
              color: 'white',
              border: 'none',
              padding: '0.6rem 1.5rem',
              borderRadius: '6px',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              fontSize: '13px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: isSubmitting ? 'none' : '0 2px 4px rgba(255,102,178,0.3)'
            }}
            onMouseOver={(e) => {
              if (!isSubmitting) {
                e.currentTarget.style.backgroundColor = '#ff88cc';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 3px 6px rgba(255,102,178,0.4)';
              }
            }}
            onMouseOut={(e) => {
              if (!isSubmitting) {
                e.currentTarget.style.backgroundColor = '#ff66b2';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(255,102,178,0.3)';
              }
            }}
          >
            {isSubmitting ? 'Creating...' : 'Create Event'}
          </button>
        </div>
        
        {isSubmitError && (
          <div style={{
            padding: '0.8rem 1.2rem',
            backgroundColor: '#fff5f5',
            borderTop: '1px solid #fed7d7',
            flexShrink: 0
          }}>
            <ErrorBlock
              title='Failed to create event'
              message={
                error.info?.message ||
                "Failed to create event. Please check your input and try again later."
              }
            />
          </div>
        )}
      </div>
    </Modal>
  );
}
