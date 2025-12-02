import React, { useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Cute cartoon avatar stickers (no emojis)
const FUN_STICKERS = [
  "https://cdn-icons-png.flaticon.com/512/706/706830.png",
  "https://cdn-icons-png.flaticon.com/512/706/706882.png",
  "https://cdn-icons-png.flaticon.com/512/706/706837.png",
  "https://cdn-icons-png.flaticon.com/512/706/706890.png",
  "https://cdn-icons-png.flaticon.com/512/706/706895.png",
  "https://cdn-icons-png.flaticon.com/512/706/706843.png",
];

const Profilepic = () => {
  const navigate = useNavigate();

  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState("");
  const [selectedSticker, setSelectedSticker] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileInput = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedSticker("");
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleStickerSelect = (url) => {
    setSelectedFile(null);
    setSelectedSticker(url);
    setPreview(url);
  };

  const handleUpload = async () => {
    if (!selectedFile && !selectedSticker) {
      window.alert("Please choose an image or a sticker!");
      return;
    }

    setLoading(true);

    try {
      let response;

      if (selectedFile) {
        const fd = new FormData();
        fd.append("profilePic", selectedFile);

        response = await axios.post(
          "http://localhost:3000/api/auth/upload-profilepic",
          fd,
          { withCredentials: true }
        );
      } else {
        response = await axios.post(
          "http://localhost:3000/api/auth/upload-profilepic",
          { avatarUrl: selectedSticker },
          { withCredentials: true }
        );
      }

      window.alert("Profile picture uploaded!");
      navigate("/");

    } catch (err) {
      console.error(err);
      window.alert("Upload failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-[#eef1f6] to-[#d7dce3] px-4 relative">

      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#b8c4f533] blur-[120px] opacity-50"></div>
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[500px] h-[250px] bg-[#c9ffe833] blur-[160px] opacity-40"></div>
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md bg-white/50 backdrop-blur-xl border border-white/40 shadow-xl rounded-2xl p-10 text-center">

        <h1 className="text-3xl font-semibold text-gray-800 mb-2">
          Choose Profile Picture
        </h1>

        <p className="text-sm text-gray-600 mb-6">
          Upload from device or pick a cartoon avatar
        </p>

        {/* Single Preview */}
        <div className="w-40 h-40 mx-auto rounded-full bg-gray-200 overflow-hidden shadow-md flex items-center justify-center">
          {preview ? (
            <img src={preview} alt="preview" className="w-full h-full object-cover" />
          ) : (
            <span className="text-gray-400 text-sm">No Image</span>
          )}
        </div>

        {/* Upload From Device */}
        <button
          type="button"
          onClick={() => fileInputRef.current.click()}
          className="mt-6 w-full py-3 rounded-xl font-semibold bg-white border border-gray-300 hover:bg-gray-50 shadow-sm transition"
        >
          Choose From Device
        </button>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInput}
          className="hidden"
        />

        {/* Fun Cartoon Stickers */}
        <p className="text-sm text-gray-600 mt-6 mb-3">
          Or pick a fun cartoon avatar
        </p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {FUN_STICKERS.map((url, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleStickerSelect(url)}
              className={`rounded-full p-2 border ${
                selectedSticker === url
                  ? "border-blue-500 shadow-md"
                  : "border-transparent"
              }`}
            >
              <img
                src={url}
                alt="sticker"
                className="w-16 h-16 object-contain"
              />
            </button>
          ))}
        </div>

        {/* Upload Button */}
        <button
          
          onClick={handleUpload}
          disabled={loading}
          className={`w-full py-3 rounded-xl font-semibold text-white shadow-md transition ${
            loading ? "bg-gray-500" : "bg-gray-900 hover:bg-gray-800"
          }`}
        >
          {loading ? "Uploading..." : "Upload & Continue"}
        </button>

        {/* Skip */}
        <button
          onClick={() => navigate("/")}
          className="mt-4 w-full py-2 rounded-xl bg-white border border-gray-300 text-sm hover:bg-gray-50"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
};

export default Profilepic;
