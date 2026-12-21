
import { useState } from "react";
import Navbar from "./components/Navbar";
import ImageUploader from "./components/ImageUploader";
import "./App.css";

function App() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  return (
    <div className="app">
      <Navbar />

      <main>
        <section className="hero">
          <div className="eyebrow">
            ✦ AI POWERED IMAGE UNDERSTANDING
          </div>

          <h1>
            Turn images into
            <br />
            <span>meaningful words.</span>
          </h1>

          <p>
            Upload any image and let artificial intelligence
            describe what's happening inside it.
          </p>
        </section>

        <section className="workspace" id="workspace">
          <div className="section-heading">
            <div>
              <span className="step-label">01 / UPLOAD</span>
              <h2>Your image</h2>
            </div>
          </div>

          <ImageUploader onImageSelect={setSelectedImage} />

          <button
            className="generate-btn"
            disabled={!selectedImage}
          >
            Generate Caption →
          </button>
        </section>
      </main>
    </div>
  );
}

export default App;
