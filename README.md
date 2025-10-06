# My Portfolio

A modern, responsive portfolio website with authentication and admin functionality built with React, Node.js, Express, and MongoDB.

## Features

- **Authentication System**: Login and signup functionality
- **Dynamic Portfolio Display**: Projects and skills fetched from database
- **Admin Panel**: Full CRUD operations for projects and skills
- **Contact Form**: Submit and view contact messages
- **Responsive Design**: Works on all devices
- **Modern UI**: Beautiful gradients and animations

## Tech Stack

### Frontend

- React 19
- Vite
- Bootstrap 5
- Custom CSS with modern styling

### Backend

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd my-portfolio
   ```

2. **Install frontend dependencies**

   ```bash
   npm install
   ```

3. **Install backend dependencies**

   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Set up environment variables**

   - Create a `.env` file in the root directory
   - Add the following variables:

   ```
   MONGODB_URI=mongodb://localhost:27017
   DB_NAME=portfolio_db
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   ```

5. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas and update the MONGODB_URI

### Running the Application

1. **Start the backend server**

   ```bash
   cd backend
   npm start
   ```

   The server will run on http://localhost:5000

2. **Start the frontend development server**

   ```bash
   # In a new terminal
   npm run dev
   ```

   The frontend will run on http://localhost:5173

3. **Access the application**
   - Open http://localhost:5173 in your browser
   - You'll see the login/signup page
   - Use `admin@example.com` as email to access admin features

## Admin Features

To access admin functionality:

1. Sign up with email: `admin@example.com`
2. After logging in, click the "Admin Panel" button
3. Manage projects and skills through the admin interface

## API Endpoints

### Authentication

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Projects

- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project (Admin only)
- `PUT /api/projects/:id` - Update project (Admin only)
- `DELETE /api/projects/:id` - Delete project (Admin only)

### Skills

- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create new skill (Admin only)
- `PUT /api/skills/:id` - Update skill (Admin only)
- `DELETE /api/skills/:id` - Delete skill (Admin only)

### Contact

- `POST /api/contact` - Submit contact form
- `GET /api/contacts` - Get all contact submissions

## Project Structure

```
my-portfolio/
├── src/
│   ├── components/
│   │   ├── Admin.jsx          # Admin panel component
│   │   ├── AuthContext.jsx    # Authentication context
│   │   ├── Dashboard.jsx      # Login/signup dashboard
│   │   ├── Login.jsx          # Login component
│   │   └── ...                # Other components
│   ├── App.jsx                # Main app component
│   └── main.jsx               # Entry point
├── backend/
│   ├── db/
│   │   ├── contact.js         # Contact model
│   │   └── user.js            # User model
│   └── server.js              # Backend server
├── .env                       # Environment variables
└── package.json               # Dependencies
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
