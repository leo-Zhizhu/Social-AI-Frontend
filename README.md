# Social AI - AI-Powered Social Media Platform

A modern, full-featured social media application built with React that integrates OpenAI's DALL-E 3 for AI-generated image creation. Users can create posts, upload media, browse collections, and interact with AI-generated content.

## 🚀 Technical Features

### Core Functionality
- **User Authentication**: Secure login and registration system with JWT token-based authentication
- **AI Image Generation**: Integration with OpenAI's DALL-E 3 API for generating images from text prompts
- **Media Management**: Upload, view, and delete images/videos with a beautiful photo gallery interface
- **Advanced Search**: Multi-mode search functionality supporting:
  - Browse all posts
  - Search by keywords
  - Search by username
- **Post Creation**: Create posts with custom messages and media attachments
- **Responsive Design**: Modern, mobile-friendly UI built with Material-UI and Ant Design

### UI/UX Features
- **Photo Gallery**: Interactive lightbox with fullscreen, slideshow, thumbnails, and zoom capabilities
- **Responsive Navigation Bar**: Adaptive app bar that adjusts to different screen sizes
- **Real-time Feedback**: Toast notifications for user actions (success, error, info)
- **Loading States**: Visual feedback during AI image generation and API calls
- **Dark Theme**: Modern dark-themed interface for comfortable viewing

## 🛠️ Tech Stack

### Frontend Framework
- **React 18.3.1**: Modern React with hooks and functional components
- **React Router DOM 6.30.2**: Client-side routing and navigation

### UI Libraries
- **Material-UI (MUI) 7.3.5**: Comprehensive component library with Material Design
- **Ant Design 4.24.16**: Enterprise-class UI design language
- **Styled Components 6.1.19**: CSS-in-JS styling solution

### Media & Visualization
- **react-photo-album 2.3.1**: Beautiful photo gallery component
- **yet-another-react-lightbox 3.19.0**: Advanced lightbox with plugins (fullscreen, slideshow, thumbnails, zoom)

### API & AI Integration
- **Axios 1.6.7**: HTTP client for API requests
- **OpenAI SDK 4.56.0**: Official OpenAI JavaScript SDK for DALL-E 3 integration

### Development Tools
- **React Scripts 5.0.1**: Create React App tooling
- **Testing Library**: Comprehensive testing utilities

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (v6 or higher) or **yarn**
- **OpenAI API Key** (for AI image generation feature)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/leo-Zhizhu/Social-AI-Frontend.git
   cd Social-AI-Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your configuration:
   ```env
   REACT_APP_BASE_URL=https://your-backend-api-url.com
   REACT_APP_OPENAI_KEY=your_openai_api_key_here
   ```
   
   **Getting an OpenAI API Key:**
   - Visit [OpenAI Platform](https://platform.openai.com/api-keys)
   - Sign up or log in to your account
   - Navigate to API Keys section
   - Create a new secret key
   - Copy and paste it into your `.env` file

4. **Start the development server**
   ```bash
   npm start
   ```
   
   The application will open at [http://localhost:3000](http://localhost:3000)

## 📖 User Guide

### Getting Started

1. **Register/Login**
   - Navigate to the login page
   - Click "Register" to create a new account or use existing credentials
   - Upon successful registration/login, you'll be redirected to the main feed

2. **Create Posts**
   - Click the "Create Post" button in the navigation bar
   - Fill in your message/description
   - Upload an image or video file
   - Click "Upload" to publish your post

3. **Generate AI Images**
   - Go to the "Create" page
   - Enter a text prompt describing the image you want to generate
   - Click the generate button and wait for the AI to create your image
   - Once generated, you can upload it as a post

4. **Browse Collection**
   - Navigate to the "Collection" page to view all posts
   - Use the search bar to filter posts:
     - **All**: View all posts from all users
     - **Keyword**: Search posts by keywords in descriptions
     - **User**: Search posts by specific username
   - Click on any image to view it in fullscreen lightbox mode
   - Delete your own posts using the delete button

5. **View Posts**
   - Click on any image in the gallery to open the lightbox
   - Use lightbox controls for:
     - Fullscreen view
     - Slideshow mode
     - Thumbnail navigation
     - Zoom in/out

### Navigation

- **Home/Login**: Authentication page (redirects to create page if logged in)
- **Create**: AI image generation and post creation
- **Collection**: Browse and search all posts
- **Logout**: Sign out from your account

## 📁 Project Structure

```
social-ai/
├── public/                 # Static assets
│   ├── index.html
│   └── ...
├── src/
│   ├── components/         # React components
│   │   ├── App.js         # Main app component with auth state
│   │   ├── Main.js        # Router configuration
│   │   ├── Landing.js     # AI image generation page
│   │   ├── Collection.js  # Post collection and search
│   │   ├── PhotoGallery.js # Image gallery component
│   │   ├── PostForm.js    # Post creation form
│   │   ├── Login.js        # Login component
│   │   ├── Register.js     # Registration component
│   │   ├── SearchBar.js   # Search functionality
│   │   ├── CreatePostButton.js # Post creation modal
│   │   └── ResponsiveAppBar.js # Navigation bar
│   ├── styles/            # CSS stylesheets
│   │   ├── index.css      # Global styles
│   │   ├── Collection.css
│   │   ├── Login.css
│   │   ├── Register.css
│   │   └── SearchBar.css
│   ├── constants.js       # App constants and configuration
│   ├── index.js           # Application entry point
│   └── ...
├── .env.example           # Environment variables template
├── .gitignore            # Git ignore rules
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🔐 Security Notes

- **Environment Variables**: Never commit your `.env` file to version control
- **API Keys**: Keep your OpenAI API key secure and never expose it in client-side code
- **Authentication**: Tokens are stored in localStorage (consider using httpOnly cookies for production)
- **CORS**: Ensure your backend API has proper CORS configuration

## 🚀 Available Scripts

- `npm start`: Runs the app in development mode
- `npm test`: Launches the test runner
- `npm run build`: Builds the app for production
- `npm run eject`: Ejects from Create React App (one-way operation)

## 🌐 API Integration

The application expects a backend API with the following endpoints:

- `POST /signup` - User registration
- `POST /signin` - User login
- `POST /upload` - Upload post with media
- `GET /search` - Search posts (supports `?keywords=`, `?user=` query params)
- `DELETE /post/:postId` - Delete a post

All authenticated requests require a Bearer token in the Authorization header.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is private and proprietary.

## 🐛 Troubleshooting

### Common Issues

1. **OpenAI API Errors**
   - Verify your API key is correct in `.env`
   - Check your OpenAI account has sufficient credits
   - Ensure the API key has proper permissions

2. **Backend Connection Issues**
   - Verify `REACT_APP_BASE_URL` in `.env` is correct
   - Check CORS settings on the backend
   - Ensure the backend server is running

3. **Build Errors**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again
   - Clear npm cache: `npm cache clean --force`

## 📧 Support

For issues and questions, please open an issue on the GitHub repository.

---

Built with ❤️ using React and OpenAI
