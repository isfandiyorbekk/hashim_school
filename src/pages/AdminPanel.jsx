import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, LogOut, Package, RefreshCw, X } from "lucide-react";

const API_URL = "https://hashim-school-backend.onrender.com";

function AdminPanel() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    if (sessionStorage.getItem("robot_admin_logged") !== "true") {
      navigate("/admin/login", { replace: true });
      return;
    }

    getProducts();
  }, []);

  const readResponse = async (response) => {
    const text = await response.text();

    let data = {};
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Serverdan noto'g'ri javob keldi.");
      }
    }

    if (!response.ok) {
      throw new Error(data.message || `Server xatosi: ${response.status}`);
    }

    return data;
  };

  const getProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/products`);
      const data = await readResponse(response);

      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.products)
          ? data.products
          : Array.isArray(data.data)
            ? data.data
            : [];

      setProducts(list);
    } catch (err) {
      setError(err.message || "Mahsulotlarni yuklab bo'lmadi.");
    } finally {
      setLoading(false);
    }
  };

  const handleImages = (e) => {
    const selected = Array.from(e.target.files || []);

    if (selected.length > 5) {
      setError("Eng ko'pi bilan 5 ta rasm tanlashingiz mumkin.");
      e.target.value = "";
      return;
    }

    const invalid = selected.find(
      (file) =>
        !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        file.size > 5 * 1024 * 1024,
    );

    if (invalid) {
      setError("Faqat JPG, PNG yoki WEBP, 5 MB gacha rasm yuklang.");
      e.target.value = "";
      return;
    }

    setError("");
    setImages(selected);
    setPreviews(selected.map((file) => URL.createObjectURL(file)));
  };

  const resetForm = () => {
    previews.forEach((url) => URL.revokeObjectURL(url));
    setTitle("");
    setPrice("");
    setDescription("");
    setImages([]);
    setPreviews([]);
  };

  const addProduct = async (e) => {
    e.preventDefault();

    if (!title.trim() || !price || !description.trim()) {
      setError("Barcha maydonlarni to'ldiring.");
      return;
    }

    if (Number(price) < 0) {
      setError("Narx manfiy bo'lishi mumkin emas.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      let imageUrls = [];

      if (images.length > 0) {
        const formData = new FormData();

        images.forEach((image) => {
          formData.append("images", image);
        });

        const uploadResponse = await fetch(`${API_URL}/api/upload`, {
          method: "POST",
          body: formData,
        });

        const uploadData = await readResponse(uploadResponse);

        imageUrls =
          uploadData.images ||
          uploadData.imageUrls ||
          uploadData.urls ||
          uploadData.data?.images ||
          [];

        if (!Array.isArray(imageUrls) || imageUrls.length === 0) {
          throw new Error("Rasmlar serverga yuklanmadi.");
        }
      }

      const response = await fetch(`${API_URL}/api/products`, {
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

      await readResponse(response);

      resetForm();
      setMessage("Mahsulot muvaffaqiyatli qo'shildi!");
      await getProducts();
    } catch (err) {
      setError(err.message || "Mahsulot qo'shishda xatolik yuz berdi.");
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (id) => {
    const confirmed = window.confirm(
      "Ushbu mahsulotni butunlay o'chirmoqchimisiz?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setMessage("");

      const response = await fetch(`${API_URL}/api/products/${id}`, {
        method: "DELETE",
      });

      await readResponse(response);

      setProducts((prev) => prev.filter((item) => item._id !== id));
      setMessage("Mahsulot o'chirildi.");
    } catch (err) {
      setError(err.message || "Mahsulotni o'chirib bo'lmadi.");
    } finally {
      setDeletingId(null);
    }
  };

  const logout = () => {
    sessionStorage.removeItem("robot_admin_logged");
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5">
          <div>
            <p className="text-sm font-bold text-blue-600">ROBOT SHOP</p>
            <h1 className="mt-1 text-2xl font-bold text-gray-900">
              Admin boshqaruv paneli
            </h1>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-600 hover:bg-red-100"
          >
            <LogOut size={18} />
            Chiqish
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-7 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Package size={25} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Jami mahsulotlar</p>
            <h2 className="text-2xl font-bold">{products.length}</h2>
          </div>
        </div>

        {error && (
          <div className="mb-5 flex items-center justify-between rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
            <button onClick={() => setError("")}>
              <X size={18} />
            </button>
          </div>
        )}

        {message && (
          <div className="mb-5 flex items-center justify-between rounded-xl bg-green-50 p-4 text-sm text-green-700">
            {message}
            <button onClick={() => setMessage("")}>
              <X size={18} />
            </button>
          </div>
        )}

        <section className="mb-10 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-6 text-xl font-bold text-gray-900">
            Yangi mahsulot qo'shish
          </h2>

          <form onSubmit={addProduct} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Mahsulot nomi
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masalan: Arduino Uno"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Narxi (so'm)
              </label>
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Masalan: 150000"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Mahsulot haqida
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mahsulot haqida ma'lumot yozing..."
                rows="4"
                className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Mahsulot rasmlari (5 tagacha)
              </label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleImages}
                className="block w-full rounded-xl border border-gray-200 p-3 text-sm"
              />

              {previews.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {previews.map((url, index) => (
                    <img
                      key={index}
                      src={url}
                      alt={`Tanlangan rasm ${index + 1}`}
                      className="h-28 w-full rounded-xl object-cover"
                    />
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <Plus size={20} />
              {saving ? "Saqlanmoqda..." : "Mahsulot qo'shish"}
            </button>
          </form>
        </section>

        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Mavjud mahsulotlar
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Mahsulotlarni ko'rish va o'chirish.
              </p>
            </div>

            <button
              onClick={getProducts}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold hover:bg-gray-100 disabled:opacity-50"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
              Yangilash
            </button>
          </div>

          {loading ? (
            <p className="rounded-2xl bg-white p-8 text-center text-gray-500">
              Mahsulotlar yuklanmoqda...
            </p>
          ) : products.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center text-gray-500">
              Hozircha mahsulotlar mavjud emas.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article
                  key={product._id}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                >
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="h-52 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-52 items-center justify-center bg-gray-100 text-gray-400">
                      <Package size={45} />
                    </div>
                  )}

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900">
                      {product.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm text-gray-500">
                      {product.description}
                    </p>

                    <p className="mt-4 text-lg font-bold text-blue-600">
                      {new Intl.NumberFormat("uz-UZ").format(
                        Number(product.price) || 0,
                      )}{" "}
                      so'm
                    </p>

                    <button
                      onClick={() => deleteProduct(product._id)}
                      disabled={deletingId === product._id}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 py-3 font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 size={18} />
                      {deletingId === product._id
                        ? "O'chirilmoqda..."
                        : "E'lonni o'chirish"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminPanel;
