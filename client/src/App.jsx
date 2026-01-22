import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import Chapters from './pages/Chapters';
import Questions from './pages/Questions';
import GeneratePaper from './pages/GeneratePaper';
import PaperPreview from './pages/PaperPreview';
import PaperHistory from './pages/PaperHistory';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import Features from './pages/Features';
import HowItWorks from './pages/HowItWorks';
import FAQ from './pages/FAQ';

import './App.css';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    {/* Public routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/contact" element={<ContactUs />} />
                    <Route path="/features" element={<Features />} />
                    <Route path="/how-it-works" element={<HowItWorks />} />
                    <Route path="/faq" element={<FAQ />} />

                    {/* Protected routes */}
                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } />

                    <Route path="/subjects" element={
                        <ProtectedRoute>
                            <Subjects />
                        </ProtectedRoute>
                    } />

                    <Route path="/chapters" element={
                        <ProtectedRoute>
                            <Chapters />
                        </ProtectedRoute>
                    } />

                    <Route path="/questions" element={
                        <ProtectedRoute>
                            <Questions />
                        </ProtectedRoute>
                    } />

                    <Route path="/generate" element={
                        <ProtectedRoute>
                            <GeneratePaper />
                        </ProtectedRoute>
                    } />

                    <Route path="/preview/:id" element={
                        <ProtectedRoute>
                            <PaperPreview />
                        </ProtectedRoute>
                    } />

                    <Route path="/history" element={
                        <ProtectedRoute>
                            <PaperHistory />
                        </ProtectedRoute>
                    } />

                    {/* Default redirect */}
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
