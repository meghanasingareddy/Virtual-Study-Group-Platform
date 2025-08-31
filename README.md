# Virtual Study Group Platform

A comprehensive online platform where students can create/join study groups based on subjects, schedule virtual meetings, and share resources with gamified participation rewards.

## Features

### 🎯 Core Features
- **Group Management**: Create and join study groups based on subjects
- **Real-time Chat**: Group chat functionality for seamless communication
- **Video Calls**: Integrated video calling for virtual study sessions
- **Resource Sharing**: Upload and share notes, links, PDFs, and other study materials
- **Scheduling System**: Schedule study sessions with calendar integration
- **Reminders**: Automated reminders for upcoming sessions
- **Polls & Quizzes**: Interactive polls and quizzes for group practice
- **Gamification**: Points system and achievements to encourage participation

### 🎨 User Interface
- Modern, responsive design with smooth animations
- Dark mode support
- Intuitive navigation with dashboard overview
- Mobile-friendly interface
- Beautiful gradient backgrounds and card-based layouts

### 📱 Sections
1. **Dashboard**: Overview of activities, stats, and upcoming sessions
2. **My Groups**: Manage your study groups with chat and video call options
3. **Resources**: Browse and upload shared study materials
4. **Schedule**: Calendar view with session scheduling
5. **Profile**: User profile with achievements and settings

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (optional, for development server)

### Installation

1. Clone or download the project files
2. Navigate to the project directory
3. Open `index.html` in your web browser

### Development Server (Optional)

For a better development experience with live reload:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Or use a simple HTTP server:

```bash
npm start
```

## Usage

### Creating a Study Group
1. Navigate to "My Groups" section
2. Click "Create Group" button
3. Fill in group details (name, subject, description)
4. Choose privacy settings (public/private)
5. Click "Create Group"

### Joining a Study Group
1. Go to "My Groups" section
2. Use the search bar to find groups by subject
3. Click "Join Group" on any available group

### Starting a Chat or Video Call
1. In your group card, click "Chat" or "Video Call"
2. For chat: Type messages and press Enter to send
3. For video calls: Use controls to manage audio/video/screen sharing

### Uploading Resources
1. Go to "Resources" section
2. Click "Upload Resource"
3. Choose resource type (PDF, Link, Notes, Video)
4. Fill in details and select target group
5. Upload your resource

### Scheduling Sessions
1. Navigate to "Schedule" section
2. Click "Schedule Session"
3. Fill in session details (title, group, date, time)
4. Add description and set duration
5. Save the session

## Technical Details

### Technologies Used
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with Flexbox/Grid, CSS animations
- **Icons**: Font Awesome 6.0
- **Responsive Design**: Mobile-first approach

### File Structure
```
StudyGroupPlatform/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── app.js             # JavaScript functionality
├── package.json       # Project configuration
└── README.md          # This file
```

### Key Features Implementation
- **Navigation**: Single-page application with section switching
- **Modals**: Reusable modal system for forms and interactions
- **Real-time Updates**: Dynamic content updates without page refresh
- **Local Storage**: Saves user preferences (dark mode, etc.)
- **Responsive Design**: Adapts to different screen sizes

## Customization

### Adding New Subjects
Edit the `group-subject` select options in `index.html`:
```html
<option value="new-subject">New Subject</option>
```

### Modifying Color Scheme
Update CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
}
```

### Adding New Resource Types
1. Add option to resource type select in HTML
2. Update `getResourceIcon()` function in `app.js`
3. Add corresponding icon class

## Future Enhancements

### Planned Features
- Real-time messaging with WebSocket integration
- WebRTC implementation for actual video calls
- File upload functionality with cloud storage
- Push notifications for reminders
- Advanced calendar features with recurring events
- User authentication and authorization
- Database integration for persistent data
- Mobile app development
- AI-powered study recommendations

### Backend Integration
For full functionality, consider implementing:
- Node.js/Express server
- Socket.io for real-time communication
- MongoDB/PostgreSQL for data persistence
- JWT authentication
- File upload handling
- Email notification system

## Browser Support
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
MIT License - feel free to use this project for educational purposes.

## Support
For questions or issues, please create an issue in the project repository.

---

**Note**: This is a frontend-only implementation. For production use, you'll need to implement backend services for real-time communication, data persistence, and user authentication.
