import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { useState, useEffect } from 'react';
import Navbar from './components/navbar';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Teams from './pages/Teams';
import CreateTeam from './pages/CreateTeam';
import Login from './pages/Login';
import TeamChat from "./pages/TeamChat";
import TeamPage from "./pages/TeamPage";
import PrivateRoute from './components/PrivateRoute';
import { HelmetProvider } from 'react-helmet-async';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode === 'true';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  return (
    <AuthProvider>
      <HelmetProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Home />} />
              <Route
                path="/profile"
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                }
              />
              <Route
  path="/teams"
  element={
    <PrivateRoute>
      <Teams />
    </PrivateRoute>
  }
/>

              <Route
                path="/create-team"
                element={
                  <PrivateRoute>
                    <CreateTeam />
                  </PrivateRoute>
                }
              />

              {/* <Route path="/team/:teamId" element={
                <PrivateRoute>
                  <TeamChat />
                </PrivateRoute>
                } /> */}

                <Route path="/team/:teamId" element={
  <PrivateRoute>
    <TeamPage />
  </PrivateRoute>
} />

<Route path="/team/:teamId/chat" element={
  <PrivateRoute>
    <TeamChat />
  </PrivateRoute>
} />



  <Route
    path="/team-list"
    element={
      <PrivateRoute>
        <TeamChat />
      </PrivateRoute>
    }
  />
            </Routes>
          </main>

          <Toaster
            position="top-right"
            toastOptions={{
              className: 'dark:bg-gray-800 dark:text-white',
              style: {
                background: darkMode ? '#1f2937' : '#fff',
                color: darkMode ? '#fff' : '#000',
              },
            }}
          />
        </div>
      </Router>
      </HelmetProvider>
    </AuthProvider>
  );
}

export default App;

