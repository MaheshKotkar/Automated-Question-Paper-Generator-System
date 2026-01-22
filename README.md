# Automated Question Paper Generator System

A full-stack MERN application for automatically generating question papers based on predefined academic rules such as subject, difficulty level, marks distribution, and question types.

## 🚀 Features

### Admin / Teacher Features
- **Authentication**: Secure JWT-based login and registration
- **Subject Management**: Create, edit, and delete subjects
- **Chapter Management**: Organize chapters within subjects
  **Question Bank**: Comprehensive question management with:
  - Question text
  - Subject and chapter association
  - Difficulty levels (Easy, Medium, Hard)
  - Question types (MCQ, Short Answer, Long Answer)
  - Marks allocation
  - MCQ options support
- **Pattern-Based Generation**: Create custom question paper patterns with:
  - Section-wise configuration
  - Marks distribution per section
  - Difficulty distribution (Easy/Medium/Hard percentages)
  - Question type specification
- **Intelligent Selection Algorithm**:
  - Random question selection using Fisher-Yates shuffle
  - Automatic difficulty distribution
  - Duplicate question prevention
  - Section-wise allocation
- **Paper Preview**: View generated papers before download
- **PDF Export**: Download generated papers as formatted PDF
- **History**: View and manage previously generated papers

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **jsPDF** - PDF generation
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas connection)

### Backend Setup

1. Navigate to server directory:
\`\`\`bash
cd server
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Configure environment variables:
   - Copy \`.env.example\` to \`.env\`
   - Update MongoDB URI if needed
   - Update JWT secret for production

4. Start the server:
\`\`\`bash
npm start
\`\`\`

Server will run on **http://localhost:5000**

### Frontend Setup

1. Navigate to client directory:
\`\`\`bash
cd client
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

Client will run on **http://localhost:5173**

## 📖 Usage Guide

### 1. Register & Login
- Create a new account at `/register`
- Login with your credentials at `/login`

### 2. Set Up Question Bank
1. **Add Subjects**: Navigate to Subjects → Add subject details
2. **Add Chapters**: Navigate to Chapters → Select subject and add chapters
3. **Add Questions**: Navigate to Question Bank → Fill in question details
   - Select subject and chapter
   - Enter question text
   - Choose difficulty and question type
   - Assign marks
   - For MCQ: Add options

### 3. Generate Question Paper
1. Navigate to **Generate Paper**
2. Enter paper title, subject, and total marks
3. Configure sections:
   - Section name
   - Marks for the section
   - Question type (MCQ/Short/Long)
   - Difficulty distribution (must sum to 100%)
4. Click **Generate Question Paper**
5. View the preview and download as PDF

### 4. View History
- Navigate to **Paper History** to view all generated papers
- Click on any paper to view details and download PDF

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Subjects
- `GET /api/subjects` - Get all subjects
- `POST /api/subjects` - Create subject
- `PUT /api/subjects/:id` - Update subject
- `DELETE /api/subjects/:id` - Delete subject

### Chapters
- `GET /api/chapters?subject=:id` - Get chapters by subject
- `POST /api/chapters` - Create chapter
- `PUT /api/chapters/:id` - Update chapter
- `DELETE /api/chapters/:id` - Delete chapter

### Questions
- `GET /api/questions?subject=&difficulty=&questionType=` - Get filtered questions
- `POST /api/questions` - Create question
- `PUT /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question

### Question Papers
- `POST /api/question-papers/generate` - Generate new paper
- `GET /api/question-papers` - Get all generated papers
- `GET /api/question-papers/:id` - Get single paper with questions
- `DELETE /api/question-papers/:id` - Delete paper

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile devices (375px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt (10 rounds)
- Protected API routes
- Input validation
- CORS enabled

## 🎨 UI/UX Features

- Modern, clean interface
- Gradient authentication pages
- Color-coded module cards
- Interactive hover effects
- Smooth animations
- Loading states
- Error handling with user-friendly messages
- Badge system for question types and difficulty

## 📝 Project Structure

\`\`\`
automated-question-paper-generator/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Subject.js
│   │   ├── Chapter.js
│   │   ├── Question.js
│   │   └── QuestionPaper.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── subjects.js
│   │   ├── chapters.js
│   │   ├── questions.js
│   │   └── questionPapers.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── questionSelector.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Subjects.jsx
│   │   │   ├── Chapters.jsx
│   │   │   ├── Questions.jsx
│   │   │   ├── GeneratePaper.jsx
│   │   │   ├── PaperPreview.jsx
│   │   │   └── PaperHistory.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── pdfGenerator.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
\`\`\`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Developer

Built with ❤️ using the MERN stack

---

**Happy Teaching! 📚✨**
