import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ImagePicker from "../ImagePicker.jsx";
import { fetchSelectableImages } from "../../util/http.js";
import ErrorBlock from "../UI/ErrorBlock.jsx";

export default function EventForm({ inputData, onSubmit, children }) {
  const [selectedImage, setSelectedImage] = useState(inputData?.image);
  const { data, isPending, isError } = useQuery({
    queryKey: ["images"],
    queryFn: ({ signal }) => fetchSelectableImages({ signal }),
  });

  function handleSelectImage(image) {
    setSelectedImage(image);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    onSubmit({ ...data, image: selectedImage });
  }

  return (
    <form id='event-form' onSubmit={handleSubmit} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
      <div className='control' style={{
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
          defaultValue={inputData?.title ?? ""}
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

      <div className='control' style={{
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
          defaultValue={inputData?.description ?? ""}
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

      <div className='controls-row' style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0.8rem'
      }}>
        <div className='control' style={{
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
            defaultValue={inputData?.date ?? ""}
            required
            min={new Date().toISOString().split('T')[0]}
            style={{
              padding: '0.6rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              backgroundColor: '#ffffff',
              color: '#333',
              fontSize: '14px',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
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

        <div className='control' style={{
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
            defaultValue={inputData?.time ?? ""}
            required
            style={{
              padding: '0.6rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              backgroundColor: '#ffffff',
              color: '#333',
              fontSize: '14px',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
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

      <div className='control' style={{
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
          defaultValue={inputData?.location ?? ""}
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

      <div className='control' style={{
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

      <div className='form-actions' style={{ marginTop: '0.5rem' }}>
        {children}
      </div>
    </form>
  );
}
