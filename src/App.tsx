import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Map from './components/Map';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/:pk" element={<Map />} />
        <Route path="/" element={
          <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="text-center">
              <p className="text-gray-600">Applikationen skal åbnes fra tildelt link</p>
              {import.meta.env.DEV && (
                <a
                  href="/mock"
                  className="mt-4 inline-block text-sm text-blue-700 underline"
                >
                  Åbn mock-kort til test
                </a>
              )}
            </div>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;