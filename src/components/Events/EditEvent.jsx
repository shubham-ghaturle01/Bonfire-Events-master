import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";

import Modal from "../UI/Modal.jsx";
import EventForm from "./EventForm.jsx";
import { fetchEvent, updateEvent, queryClient } from "../../util/http.js";
import LoadingIndicator from "../UI/LoadingIndicator.jsx";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import { showSuccessToast, showErrorToast } from "../UI/Toast.jsx";

export default function EditEvent() {
  const navigate = useNavigate();
  const params = useParams();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["events", params.id],
    queryFn: ({ signal }) => fetchEvent({ signal, id: params.id }),
  });

  const { mutate, isPending: isSubmitting } = useMutation({
    mutationFn: updateEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({ queryKey: ["events", params.id] });
      showSuccessToast("Event updated successfully! 🎉");
      navigate("../");
    },
    onError: () => {
      showErrorToast("Failed to update event. Please try again.");
    },
    onMutate: async (data) => {
      const newEvent = data.event;

      await queryClient.cancelQueries({ queryKey: ["events", params.id] });
      const previousEvent = queryClient.getQueryData(["events", params.id]);

      queryClient.setQueryData(["events", params.id], newEvent);

      return { previousEvent };
    },
    onError: (error, data, context) => {
      queryClient.setQueryData(["events", params.id], context.previousEvent);
    },
    onSettled: () => {
      queryClient.invalidateQueries(["events", params.id]);
    },
  });

  function handleSubmit(formData) {
    mutate({ id: params.id, event: formData });
  }

  function handleClose() {
    navigate("../");
  }

  let content;

  if (isPending) {
    content = (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem'
      }}>
        <LoadingIndicator />
      </div>
    );
  }

  if (isError) {
    content = (
      <>
        <ErrorBlock
          title='Failed to load event'
          message={
            error.info?.message ||
            "Failed to load event. Please check your inputs and try again later."
          }
        />
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: '1rem'
        }}>
          <Link 
            to='../' 
            style={{
              background: '#ff66b2',
              color: 'white',
              padding: '0.5rem 1.5rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#ff88cc';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#ff66b2';
            }}
          >
            Okay
          </Link>
        </div>
      </>
    );
  }

  if (data) {
    content = (
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        maxWidth: '500px',
        width: '100%',
        border: '1px solid #e0e0e0',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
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
            Update Event
          </h2>
        </div>
        
        <div style={{
          padding: '1.2rem',
          flex: 1,
          overflowY: 'auto'
        }}>
          <EventForm inputData={data} onSubmit={handleSubmit} />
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
          <Link 
            to='../' 
            style={{
              background: '#ffffff',
              border: '1px solid #ddd',
              color: '#666',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              padding: '0.6rem 1.2rem',
              borderRadius: '6px',
              textDecoration: 'none',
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
          </Link>
          <button 
            type='submit' 
            form='event-form'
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
            {isSubmitting ? 'Updating...' : 'Update'}
          </button>
        </div>
      </div>
    );
  }

  return <Modal onClose={handleClose}>{content}</Modal>;
}
