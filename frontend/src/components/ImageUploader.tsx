
import { useRef, useState, type DragEvent, type ChangeEvent } from "react";
import { ImagePlus, Upload, X, Check } from "lucide-react";

interface ImageUploaderProps {
  onImageSelect: (file: File | null) => void;
}

const ImageUploader = ({ onImageSelect }: ImageUploaderProps) => {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImage = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    const imageUrl = URL.createObjectURL(file);

    setImage(file);
    setPreview(imageUrl);
    setError("");
    onImageSelect(file);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleImage(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    handleImage(event.dataTransfer.files[0]);
  };

  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview(null);
    setError("");
    onImageSelect(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="uploader-container">
      {preview ? (
        <div className="preview-card">
          <button
            className="remove-image-btn"
            onClick={removeImage}
            aria-label="Remove image"
            type="button"
          >
            <X size={18} />
          </button>

          <img src={preview} alt="Selected image preview" />

          <div className="image-details">
            <div>
              <strong>{image?.name}</strong>
              <span>
                {image && (image.size / (1024 * 1024)).toFixed(2)} MB
              </span>
            </div>
            <Check size={20} className="success-icon" />
          </div>
        </div>
      ) : (
        <div
          className={`upload-area ${dragActive ? "drag-active" : ""}`}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              fileInputRef.current?.click();
            }
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={handleFileChange}
          />

          <div className="upload-icon">
            <ImagePlus size={30} />
          </div>

          <h3>Drop your image here</h3>
          <p>or click to browse from your device</p>

          <button
            className="browse-btn"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              fileInputRef.current?.click();
            }}
          >
            <Upload size={16} />
            Choose image
          </button>

          <span className="file-info">
            JPG, PNG, WEBP · Maximum 10 MB
          </span>
        </div>
      )}

      {error && <p className="upload-error">{error}</p>}
    </div>
  );
};

export default ImageUploader;
