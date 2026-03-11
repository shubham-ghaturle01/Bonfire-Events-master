# Bonfire Events

A modern, responsive event management platform built with React and Vite. Discover, create, and manage events with a beautiful user interface and comprehensive feedback system.

## 🌟 Features

### **Event Management**
- 📅 **Browse Events**: View all upcoming events with detailed information
- 🔍 **Search Events**: Find events by title, description, or location
- ➕ **Create Events**: Add new events with images, dates, and locations
- ✏️ **Edit Events**: Update existing event information
- 🗑️ **Delete Events**: Remove events with confirmation

### **User Experience**
- 🎨 **Modern UI**: Clean, responsive design with smooth animations
- 📱 **Mobile Friendly**: Fully responsive layout for all devices
- 🔔 **Toast Notifications**: Real-time feedback for user actions
- 🖼️ **Image Picker**: Visual image selection for events
- 📝 **Feedback System**: Submit and view event feedback

### **Technical Features**
- ⚡ **Fast Performance**: Built with Vite for optimal speed
- 🔄 **Real-time Updates**: React Query for data synchronization
- 🎯 **Component Architecture**: Modular, reusable React components
- 🌐 **RESTful API**: Backend service for data management
- 📊 **Rich Data**: Comprehensive events and feedback data

## 🚀 Getting Started

### **Prerequisites**
- Node.js 16+ 
- npm or yarn

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/shubham-ghaturle01/Bonfire-Events-master.git
   cd Bonfire-Events-master
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   cd ..
   ```

3. **Start the development servers**
   ```bash
   # Start backend server (port 3000)
   npm run server
   
   # In a new terminal, start frontend (port 5173)
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
Bonfire-Events-master/
├── backend/                 # Backend API server
│   ├── data/               # JSON data files
│   │   ├── events.json     # Events data
│   │   ├── feedback.json   # Feedback data
│   │   └── images.json     # Image data
│   ├── public/             # Static images
│   └── app.js              # Express server
├── src/
│   ├── components/         # React components
│   │   ├── Events/         # Event-related components
│   │   └── UI/             # UI components
│   ├── assets/             # Static assets
│   ├── util/               # Utility functions
│   └── main.jsx            # App entry point
├── public/                 # Public files
└── README.md
```

## 🎯 Key Components

### **Events System**
- **Events.jsx**: Main events page with navigation
- **EventItem.jsx**: Individual event card component
- **EventDetails.jsx**: Detailed event view with feedback
- **NewEvent.jsx**: Event creation form
- **EditEvent.jsx**: Event editing form
- **EventForm.jsx**: Reusable form component

### **UI Components**
- **Modal.jsx**: Custom modal component
- **Toast.jsx**: Notification system
- **ImagePicker.jsx**: Image selection component
- **ErrorBlock.jsx**: Error display component
- **LoadingIndicator.jsx**: Loading spinner

### **Data Management**
- **http.js**: API communication utilities
- **React Query**: Data fetching and caching
- **JSON Backend**: Simple RESTful API

## 🛠️ Available Scripts

### **Frontend Scripts**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### **Backend Scripts**
```bash
npm run server       # Start backend server
npm run dev          # Start backend in development mode
```

## 🎨 Design Features

### **Styling**
- **Modern Design**: Clean, minimalist interface
- **Responsive Layout**: Works on all screen sizes
- **Smooth Animations**: CSS transitions and hover effects
- **Color Scheme**: Pink accent colors with neutral backgrounds
- **Typography**: Clean, readable fonts

### **User Interactions**
- **Hover Effects**: Interactive buttons and links
- **Form Validation**: Real-time input validation
- **Loading States**: Visual feedback during data operations
- **Error Handling**: User-friendly error messages
- **Success Feedback**: Toast notifications for successful actions

## 📊 Data Structure

### **Event Object**
```json
{
  "id": "6710",
  "title": "React Workshop for Beginners",
  "description": "Join us for an intensive hands-on React workshop...",
  "date": "2024-04-15",
  "time": "18:00",
  "location": "Tech Hub, San Francisco",
  "image": "women-coding.jpg"
}
```

### **Feedback Object**
```json
{
  "id": "1001",
  "eventId": "6710",
  "feedback": "Amazing React workshop! The instructor explained...",
  "timestamp": "2024-04-15T20:30:00.000Z"
}
```

## 🔧 Technologies Used

### **Frontend**
- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **React Router**: Client-side routing
- **React Query**: Data fetching and state management
- **CSS3**: Custom styling with animations

### **Backend**
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **CORS**: Cross-origin resource sharing

### **Development**
- **ESLint**: Code linting and formatting
- **Git**: Version control
- **JSON Data**: Simple data storage

## 🌐 API Endpoints

### **Events**
- `GET /events` - Get all events
- `GET /events/:id` - Get specific event
- `POST /events` - Create new event
- `PUT /events/:id` - Update event
- `DELETE /events/:id` - Delete event

### **Feedback**
- `GET /feedback` - Get all feedback
- `POST /feedback` - Submit new feedback
- `GET /feedback?eventId=:id` - Get feedback for specific event

### **Images**
- `GET /images` - Get available images

## 🎯 Usage Examples

### **Creating an Event**
1. Click "New Event" button
2. Fill in event details (title, description, date, time, location)
3. Select an image from the image picker
4. Click "Create Event"

### **Submitting Feedback**
1. Click on any event to view details
2. Scroll to feedback section
3. Write your feedback
4. Click "Submit Feedback"

### **Searching Events**
1. Use the search bar in the Find Event section
2. Type keywords (title, location, description)
3. View filtered results in real-time

## 🚀 Deployment

### **Frontend Deployment**
```bash
npm run build
# Deploy the dist/ folder to your hosting service
```

### **Backend Deployment**
```bash
# Set PORT environment variable
# Deploy to hosting service with Node.js support
```
<img width="552" height="735" alt="image" src="https://github.com/user-attachments/assets/658c36ad-4c9b-42bd-9e05-bb5e983d81a4" />
<img width="552" height="735" alt="image" src="https://github.com/user-attachments/assets/61865adc-5304-42cb-9aa8-0772f3bc2942" />
<img width="552" height="735" alt="image" src="https://github.com/user-attachments/assets/235071bb-f0fa-43a3-92b6-edf36bcd3228" />
<img width="1224" height="797" alt="image" src="https://github.com/user-attachments/assets/e8539eec-9043-4667-92e2-275d52514600" />
<img width="1224" height="797" alt="image" src="https://github.com/user-attachments/assets/d5734f65-b134-4335-adca-32eff0ffec49" />


## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite team for the fast build tool
- The open-source community for inspiration and tools

## 📞 Contact

For questions or suggestions, please open an issue on GitHub or contact the project maintainer.

---

**Built with ❤️ using React, Vite, and modern web technologies**
