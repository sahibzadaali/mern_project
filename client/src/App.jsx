import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ItemList from './components/ItemList';
import AuthPage from './components/AuthPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (user) => {
    setIsAuthenticated(true);
  };

  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/auth" replace />;
    }
    return children;
  };

  return (
    <Router>
      <div className="app-container">
        <nav>
          <ul>
            <li>MERN CRUD App</li>
            {isAuthenticated && (
              <li><button onClick={() => setIsAuthenticated(false)} className="secondary">Logout</button></li>
            )}
          </ul>
        </nav>

        <Routes>
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <ItemList />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/auth" 
            element={
              isAuthenticated ? <Navigate to="/" replace /> : <AuthPage onLogin={handleLogin} />
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
