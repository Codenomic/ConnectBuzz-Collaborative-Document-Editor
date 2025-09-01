# ConnectBuzz

A real-time collaborative code editor that enables multiple developers to code together seamlessly. Built with React, Node.js, and WebSocket technology for instant synchronization across all connected clients.

## Features

- **Real-time Collaboration**: Multiple users can edit code simultaneously with instant synchronization
- **Syntax Highlighting**: Full syntax highlighting support for various programming languages
- **User Presence**: See who's online and currently editing
- **Download Functionality**: Export your collaborative work as files
- **Elegant UI**: Clean black & white theme with subtle animations
- **Responsive Design**: Works seamlessly across desktop and mobile devices

## Tech Stack

- **Frontend**: React.js with modern hooks and components
- **Backend**: Node.js with Express.js
- **Real-time Communication**: Socket.io for WebSocket connections
- **Code Editor**: CodeMirror for syntax highlighting and editing
- **Styling**: CSS3 with custom animations and transitions
- **Build Tool**: Next.js for optimized production builds

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- MongoDB (for session storage)

### Setup Instructions

1. **Clone the repository**
   \`\`\`bash
   git clone <your-repo-url>
   cd ConnectBuzz
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Environment Variables**
   Create a `.env` file in the root directory and add:
   \`\`\`
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   REACT_APP_BACKEND_URL=http://localhost:5000
   \`\`\`

4. **Start the development servers**
   
   **Backend Server:**
   \`\`\`bash
   cd server
   node index.js
   \`\`\`
   
   **Frontend Development Server:**
   \`\`\`bash
   npm start
   \`\`\`

5. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## Usage

1. **Create or Join a Room**: Enter a room ID to start collaborating
2. **Invite Others**: Share the room ID with your team members
3. **Start Coding**: Begin typing and see real-time updates from all participants
4. **Download Work**: Use the download feature to save your collaborative code
5. **See Active Users**: View all currently connected users in the sidebar

## Project Structure

\`\`\`
ConnectBuzz/
├── src/
│   ├── components/
│   │   ├── Home.js          # Landing page component
│   │   ├── EditorPage.js    # Main editor interface
│   │   ├── Editor.js        # CodeMirror editor wrapper
│   │   ├── Client.js        # User avatar component
│   │   └── Download.js      # File download functionality
│   ├── App.js               # Main React application
│   ├── Socket.js            # WebSocket client configuration
│   └── Actions.js           # Client-side action handlers
├── server/
│   ├── index.js             # Express server and Socket.io setup
│   └── Actions.js           # Server-side action handlers
├── public/
│   ├── images/              # Logo and branding assets
│   ├── index.html           # HTML template
│   └── manifest.json        # PWA manifest
└── README.md
\`\`\`

## API Endpoints

- `GET /` - Serves the React application
- WebSocket events:
  - `join` - Join a collaboration room
  - `code-change` - Broadcast code changes
  - `sync-code` - Synchronize code state
  - `leave` - Leave the current room

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have questions, please open an issue on GitHub or contact the development team.

## Acknowledgments

- CodeMirror for the excellent code editor component
- Socket.io for real-time communication capabilities
- React community for the robust ecosystem
