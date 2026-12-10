import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ImagePlus, Trash2, LogOut, Loader2, Upload } from "lucide-react";

const API_URL = "https://hashim-school-backend.onrender.com";

function AdminBanners() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("robot_admin_token");

  const [banners, setBanners] = useState([]);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetchBanners();
  }, []);

  // Bannerlarni olish
  const fetchBanners = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/banners`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Bannerlarni yuklab bo'lmadi");
      }

      setBanners(Array.isArray(data) ? data : data.banners || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Bitta rasm tanlash
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Faqat JPG, PNG yoki WEBP rasm tanlang!");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Rasm hajmi 5 MB dan oshmasligi kerak!");
      e.target.value = "";
      return;
    }

    setError("");
    setMessage("");
    setImage(file);

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setPreview(URL.createObjectURL(file));
  };

  // Yuklangan rasmdan URL olish
  const getUploadedImageUrl = (data) => {
    if (typeof data === "string") return data;

    if (Array.isArray(data)) {
      for (const item of data) {
        const result = getUploadedImageUrl(item);
        if (result) return result;
      }
    }

    if (data && typeof data === "object") {
      const possibleKeys = [
        "url",
        "image",
        "imageUrl",
        "display_url",
        "images",
        "urls",
        "data",
      ];

      for (const key of possibleKeys) {
        if (data[key]) {
          const result = getUploadedImageUrl(data[key]);
          if (result) return result;
        }
      }
    }

    return "";
  };

  // Banner qo'shish
  const handleAddBanner = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!image) {
      setError("Avval bitta rasm tanlang!");
      return;
    }

    setUploading(true);

    try {
      // Rasmni ImgBB ga yuklash
      const formData = new FormData();
      formData.append("images", image);

      const uploadResponse = await fetch(`${API_URL}/api/upload`, {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(uploadData.message || "Rasmni yuklashda xatolik!");
      }

      const imageUrl = getUploadedImageUrl(uploadData);

      if (!imageUrl) {
        throw new Error("Rasm URL manzili topilmadi!");
      }

      // Banner ma'lumotini bazaga saqlash
      const response = await fetch(`${API_URL}/api/banners`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          image: imageUrl,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Banner qo'shilmadi!");
      }

      setMessage("Banner muvaffaqiyatli qo'shildi!");

      setImage(null);
      setPreview("");

      const fileInput = document.getElementById("banner-image");
      if (fileInput) fileInput.value = "";

      await fetchBanners();
    } catch (err) {
      setError(err.message || "Xatolik yuz berdi!");
    } finally {
      setUploading(false);
    }
  };

  // Banner o'chirish
  const handleDelete = async (id) => {
    const confirmed = window.confirm("Ushbu bannerni o'chirishni xohlaysizmi?");

    if (!confirmed) return;

    setDeletingId(id);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/api/banners/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Banner o'chirilmadi!");
      }

      setBanners((prev) => prev.filter((banner) => banner._id !== id));
      setMessage("Banner o'chirildi!");
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId("");
    }
  };

  // Chiqish
  const handleLogout = () => {
    sessionStorage.removeItem("robot_admin_token");
    sessionStorage.removeItem("robot_admin_logged");

    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-7 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-600">HASHIM SCHOOL</p>

            <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Banner boshqaruvi
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Saytdagi banner rasmlarini boshqaring
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            <LogOut size={18} />
            Chiqish
          </button>
        </header>

        {/* XABARLAR */}
        {message && (
          <div className="mb-5 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-7 lg:grid-cols-[380px_1fr]">
          {/* BANNER QO'SHISH */}
          <form
            onSubmit={handleAddBanner}
            className="h-fit rounded-2xl bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <ImagePlus size={23} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">Yangi banner</h2>

                <p className="text-xs text-slate-500">
                  Bitta rasm tanlang va joylang
                </p>
              </div>
            </div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Banner rasmi
            </label>

            <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-blue-500">
              {preview ? (
                <img
                  src={preview}
                  alt="Banner ko'rinishi"
                  className="h-44 w-full object-contain"
                />
              ) : (
                <>
                  <Upload size={30} className="mb-3 text-slate-400" />

                  <span className="text-sm font-semibold text-slate-600">
                    Rasm tanlash
                  </span>

                  <span className="mt-1 text-xs text-slate-400">
                    PNG, JPG, WEBP · Maksimal 5 MB
                  </span>
                </>
              )}

              <input
                id="banner-image"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {image && (
              <p className="mt-3 break-all text-xs text-slate-500">
                Tanlangan rasm: {image.name}
              </p>
            )}

            <button
              type="submit"
              disabled={uploading || !image}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploading ? (
                <>
                  <Loader2 className="animate-spin" size={19} />
                  Yuklanmoqda...
                </>
              ) : (
                <>
                  <ImagePlus size={19} />
                  Banner qo'shish
                </>
              )}
            </button>
          </form>

          {/* BANNERLAR RO'YXATI */}
          <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Joylangan bannerlar
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Jami: {banners.length} ta banner
                </p>
              </div>

              <button
                type="button"
                onClick={fetchBanners}
                className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200"
              >
                Yangilash
              </button>
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <Loader2 className="animate-spin text-blue-600" size={30} />
              </div>
            ) : banners.length === 0 ? (
              <div className="rounded-xl bg-slate-50 py-16 text-center">
                <ImagePlus className="mx-auto mb-3 text-slate-300" size={38} />

                <p className="font-semibold text-slate-600">
                  Hozircha banner yo'q
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Chap tomondan rasm qo'shing
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {banners.map((banner) => (
                  <article
                    key={banner._id}
                    className="overflow-hidden rounded-xl border border-slate-200"
                  >
                    <img
                      src={banner.image}
                      alt="Banner"
                      className="h-44 w-full bg-slate-100 object-contain"
                    />

                    <div className="p-4">
                      <button
                        type="button"
                        onClick={() => handleDelete(banner._id)}
                        disabled={deletingId === banner._id}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-50 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:opacity-60"
                      >
                        {deletingId === banner._id ? (
                          <Loader2 className="animate-spin" size={17} />
                        ) : (
                          <Trash2 size={17} />
                        )}
                        Bannerni o'chirish
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default AdminBanners;
