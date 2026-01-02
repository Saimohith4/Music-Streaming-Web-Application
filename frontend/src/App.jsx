import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Player from "./components/Player";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Songs from "./pages/Songs";
import Admin from "./pages/Admin";
import Favourites from "./pages/Favourites";
import Profile from "./pages/Profile";

function App() {
  const [currentSong, setCurrentSong] = useState(null);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* ✅ SINGLE, CORRECT SONGS ROUTE */}
        <Route
          path="/songs"
          element={
            <ProtectedRoute>
              <Songs
                setCurrentSong={setCurrentSong}
                currentSong={currentSong}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/favourites"
          element={
            <ProtectedRoute>
              <Favourites />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>

      {/* 🔥 GLOBAL PLAYER – never unmounts */}
      <Player currentSong={currentSong} />
    </BrowserRouter>
  );
}

export default App;
