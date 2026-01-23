import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { uploadArtwork } from "../api/artworkService";

const AddArtworkForm = ({
  onUploadSuccess,
}: {
  onUploadSuccess: () => void;
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    artist: "",
    price: "",
    description: "",
  });

  const handleClear = () => {
    setFormData({
      title: "",
      artist: "",
      price: "",
      description: "",
    });

    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setFile(null);
    setPreview(null);

    const fileInput = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    if (fileInput) fileInput.value = "";
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);

      const objectUrl = URL.createObjectURL(selectedFile);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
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
      await uploadArtwork(data); // Uses auth token automatically

      onUploadSuccess();
      alert("Artwork uploaded successfully!");
      handleClear();
    } catch (error: unknown) {
      console.error("Upload failed:", error);
      alert("Upload failed. Please make sure you're logged in.");
    } finally {
      setIsLoading(false);
    }
  };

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

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Uploading..." : "Upload to Gallery"}
      </button>
    </form>
  );
};

export default AddArtworkForm;
