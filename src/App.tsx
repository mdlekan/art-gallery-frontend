import { useEffect, useState } from "react";
import type { Artwork } from "./types/Artwork";
import { fetchArtworks } from "./api/artworkService";
import ArtCard from "./components/ArtCard";
import "./App.css";
import AddArtworkForm from "./components/AddArtworkForm";

function App() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);

  useEffect(() => {
    fetchArtworks().then(setArtworks).catch(console.error);
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Mike Lekan Art Gallery</h1>
      </header>

      <main>
        {/* 1. PUT THE FORM AT THE TOP */}
        <section className="admin-section">
          <h2>Add New Artwork</h2>
          <AddArtworkForm />
        </section>

        <hr />

        {/* 2. THE GALLERY GRID FOLLOWS BELOW */}
        <section className="gallery-section">
          <h2>Gallery Collection</h2>
          <div className="art-grid">
            {artworks.map((art) => (
              <ArtCard key={art.id} artwork={art} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
