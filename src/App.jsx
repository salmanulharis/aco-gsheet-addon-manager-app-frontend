// src/App.js
import React from 'react'; 
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './context/ProtectedRoute';
import Navbar from './components/Navbar'; // Import Navbar
import { Provider } from 'react-redux';
import store from './redux/store';

// Import components
import SignUp from './pages/users/SignUpPage';
import Dashboard from './pages/users/Dashboard';
import Login from './pages/users/LoginPage';

const App = () => {
  return (
    <AuthProvider>
      <Provider store={store}>
        <Router>
          <div className="app">
            <Navbar /> {/* Add Navbar here */}
            <main className="main-content">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route path="/" element={<Navigate to="/dashboard" />} />
              </Routes>
            </main>
          </div>
        </Router>
      </Provider>
    </AuthProvider>
  );
};

export default App;