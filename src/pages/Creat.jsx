import React, { useEffect, useRef, useState } from "react";

const API_URL = "https://hashim-school-backend.onrender.com";

function Creat() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const fileInputRef = useRef(null);

  // Rasmlar uçun preview yaratish
  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));

    setPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  // Server javobini xavfsiz JSON formatida öqiş
  const readResponse = async (response) => {
    const text = await response.text();

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(
        `Server JSON qaytarmadi. HTTP status: ${response.status}. Javob: ${text.slice(0, 150)}`,
      );
    }

    if (!response.ok) {
      throw new Error(data.message || `Server xatosi: ${response.status}`);
    }

    return data;
  };

  // Rasmlarni tanlash
  const handleImages = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (selectedFiles.length > 5) {
      setMessage("Eng köpi bilan 5 ta rasm tanlaşingiz mumkin.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    const invalidFile = selectedFiles.find(
      (file) => !allowedTypes.includes(file.type),
    );

    if (invalidFile) {
      setMessage("Faqat JPG, PNG va WEBP formatidagi rasmlar mumkin.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    const largeFile = selectedFiles.find((file) => file.size > 5 * 1024 * 1024);

    if (largeFile) {
      setMessage("Har bir rasm hajmi 5 MB dan oşmasligi kerak.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    setFiles(selectedFiles);
    setMessage("");
  };

  // Bitta rasmni öçiriş
  const removeImage = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Formani yuborish
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !price || !description.trim()) {
      setMessage("Barça majburiy maydonlarni toldiring.");
      setMessageType("error");
      return;
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
      setMessage("Narxni töğri kiriting.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      let imageUrls = [];

      // 1. Rasmlarni ImgBB ga yuklash
      if (files.length > 0) {
        const formData = new FormData();

        files.forEach((file) => {
          formData.append("images", file);
        });

        const uploadResponse = await fetch(`${API_URL}/api/upload`, {
          method: "POST",
          body: formData,
        });

        const uploadData = await readResponse(uploadResponse);

        if (!uploadData.images || !Array.isArray(uploadData.images)) {
          throw new Error("Server rasmlar manzilini qaytarmadi.");
        }

        imageUrls = uploadData.images;
      }

      // 2. Mahsulotni MongoDB ga saqlash
      const productResponse = await fetch(`${API_URL}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          price: Number(price),
          description: description.trim(),
          images: imageUrls,
        }),
      });

      const productData = await readResponse(productResponse);

      console.log("Yangi mahsulot:", productData);

      // 3. Formani tozalash
      setTitle("");
      setPrice("");
      setDescription("");
      setFiles([]);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setMessage("Mahsulot muvaffaqiyatli qöşildi!");
      setMessageType("success");
    } catch (error) {
      console.error("Create error:", error);

      setMessage(error.message || "Server bilan boğlanişda xatolik yuz berdi.");

      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <span className="text-sm font-semibold text-blue-600">
            ROBOT SHOP
          </span>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Mahsulot qöşiş
          </h1>

          <p className="mt-2 text-gray-500">
            Dökoningizdagi yangi mahsulotni joylaştiring.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
        >
          {/* Mahsulot nomi */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Mahsulot nomi *
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masalan: Arduino Uno R3"
              required
              maxLength={150}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Narx */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Mahsulot narxi (söm) *
            </label>

            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="85000"
              min="0"
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Tavsif */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Mahsulot tavsifi *
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mahsulot haqida batafsil malumot yozing..."
              rows={5}
              required
              maxLength={3000}
              className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-1 text-right text-xs text-gray-400">
              {description.length}/3000
            </p>
          </div>

          {/* Rasmlar */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Mahsulot rasmlari
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center transition hover:border-blue-500 hover:bg-blue-50">
              <span className="text-4xl">📷</span>

              <span className="mt-3 font-semibold text-gray-700">
                Rasmlarni tanlang
              </span>

              <span className="mt-1 text-sm text-gray-400">JPG, PNG, WEBP</span>

              <span className="mt-1 text-xs text-gray-400">
                Maksimal 5 ta rasm, har biri 5 MB gaça
              </span>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleImages}
                className="hidden"
              />
            </label>

            {/* Tanlangan rasmlar */}
            {previews.length > 0 && (
              <div className="mt-5">
                <p className="mb-3 text-sm font-medium text-gray-700">
                  Tanlangan rasmlar ({files.length})
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                  {previews.map((preview, index) => (
                    <div
                      key={preview}
                      className="group relative overflow-hidden rounded-xl border"
                    >
                      <img
                        src={preview}
                        alt={`Mahsulot rasmi ${index + 1}`}
                        className="h-28 w-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white opacity-100 transition hover:bg-red-700"
                        aria-label="Rasmni öçiriş"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Xabar */}
          {message && (
            <div
              role="alert"
              className={`rounded-xl px-4 py-3 text-sm font-medium ${
                messageType === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Mahsulot yuklanmoqda..." : "Mahsulotni qöşiş"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Creat;
