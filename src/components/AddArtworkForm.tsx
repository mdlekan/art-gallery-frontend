import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import axios from "axios";

const AddArtworkForm = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false); // Removed underscore since we use it now
  const [preview, setPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    artist: "",
    price: "",
    description: "",
  });

  const handleClear = () => {
    // 1. Reset the text fields
    setFormData({
      title: "",
      artist: "",
      price: "",
      description: "",
    });

    // 2. Clear the file and the preview
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setFile(null);
    setPreview(null);

    // 3. Reset the actual file input element (the browser's "Choose File" text)
    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    if (fileInput) fileInput.value = "";
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(e.target.files[0]);

      // Create the preview URL
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreview(objectUrl);
      // Optional: Clean up memory when the component unmounts or preview changes
      return () => URL.revokeObjectURL(objectUrl);
    }
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    const data = new FormData();
    data.append("file", file);
    data.append("title", formData.title);
    data.append("artist", formData.artist);
    data.append("price", formData.price);
    data.append("description", formData.description);

    try {
      setIsLoading(true);
      // Replace "..." with your actual endpoint
      const response = await axios.post(
        "http://localhost:8080/api/artworks/upload",
        data,
        { timeout: 5000 }
      );
      alert("Artwork uploaded successfully!");
      console.log(response.data);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        if (error.code === "ECONNABORTED") {
          alert(
            "The server took too long to respond. This is common on restricted office networks!"
          );
        } else if (error.code === "ERR_NETWORK") {
          alert("Network error. Your firewall might be blocking AWS S3.");
        } else {
          alert(`Upload failed: ${error.message}`);
        }
      } else {
        console.error("An unexpected error occurred:", error);
      }
    } finally {
      setIsLoading(false);
    }
  }; // <--- handleSubmit ENDS HERE

  // THE MAIN RETURN MUST BE HERE, AT THE COMPONENT LEVEL
  return (
    <form onSubmit={handleSubmit} className="upload-form">
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleInputChange}
        required
      />
      <input
        type="text"
        name="artist"
        placeholder="Artist"
        value={formData.artist}
        onChange={handleInputChange}
        required
      />
      <input
        type="text"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleInputChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleInputChange}
        required
      />
      <input type="file" onChange={handleFileChange} required />

      {/* Preview Section */}
      {preview && (
        <div style={{ marginTop: "10px", textAlign: "center" }}>
          <p>Preview:</p>
          <img
            src={preview}
            alt="Artwork preview"
            style={{
              maxWidth: "100%",
              maxHeight: "300px",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          />
        </div>
      )}
      {/* Use isLoading to disable button and change text */}
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Uploading..." : "Upload to Gallery"}
      </button>
    </form>
  );
};

export default AddArtworkForm;
