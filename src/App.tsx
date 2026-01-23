import { useEffect, useState } from "react";
import type { Artwork } from "./types/Artwork";
import { fetchArtworks, deleteArtwork } from "./api/artworkService";
import ArtCard from "./components/ArtCard";
import AddArtworkForm from "./components/AddArtworkForm";
import Login from "./components/Login";
import { useAuth } from "./context/AuthContext";
import "./App.css";

const App = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [showLogin, setShowLogin] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  const loadArtWorks = () => {
    fetchArtworks().then(setArtworks).catch(console.error);
  };

  useEffect(() => {
    loadArtWorks();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await deleteArtwork(id);
      setArtworks(artworks.filter((art) => art.id !== id));
    } catch (error) {
      console.error("Failed to delete artwork:", error);
      alert("Failed to delete artwork. Please try again.");
    }
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      logout();
      setShowLogin(false);
    }
  };

  // Show login modal
  if (showLogin && !isAuthenticated) {
    return <Login onLoginSuccess={() => setShowLogin(false)} />;
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>Mike Lekan Art Gallery</h1>

        <div className="header-actions">
          {isAuthenticated ? (
            <>
              <span className="user-info">Welcome, {user?.userName}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <button onClick={() => setShowLogin(true)} className="login-btn">
              Login
            </button>
          )}
        </div>
      </header>

      {/* Only show upload form if authenticated */}
      {isAuthenticated && (
        <div className="upload-section">
          <AddArtworkForm onUploadSuccess={loadArtWorks} />
        </div>
      )}

      <div className="art-grid">
        {artworks.map((art) => (
          <ArtCard
            key={art.id}
            artwork={art}
            onDelete={handleDelete}
            canDelete={isAuthenticated}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
