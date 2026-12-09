import React, { useEffect, useState } from "react";
import {
  Search,
  ShoppingBag,
  RefreshCw,
  Package,
  Image as ImageIcon,
} from "lucide-react";

const API_URL = "https://hashim-school-backend.onrender.com";

function Dokon() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Mahsulotlarni backenddan oliş
  const getProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/products`);
      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Serverdan notöğıri javob keldi.");
      }

      if (!response.ok) {
        throw new Error(data.message || "Mahsulotlarni olişda xatolik.");
      }

      const productList = Array.isArray(data)
        ? data
        : data.products || data.data || [];

      setProducts(productList);
    } catch (err) {
      console.error("Products error:", err);
      setError(err.message || "Server bilan boğlanib bölmedi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Qidiruv
  const filteredProducts = products.filter((product) => {
    const value = search.toLowerCase();

    return (
      product.title?.toLowerCase().includes(value) ||
      product.description?.toLowerCase().includes(value)
    );
  });

  // Narx formatlaş
  const formatPrice = (price) => {
    return new Intl.NumberFormat("uz-UZ").format(price) + " söm";
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
              <ShoppingBag size={16} />
              ROBOT SHOP
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl">
              Robototexnika mahsulotlari
            </h1>

            <p className="mt-4 text-base leading-7 text-blue-100 sm:text-lg">
              Robototexnika, elektronika va texnologiya uçun kerakli
              mahsulotlarni şu yerdan toping.
            </p>
          </div>

          {/* SEARCH */}
          <div className="mt-8 max-w-xl">
            <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-2 shadow-lg">
              <Search className="shrink-0 text-gray-400" size={22} />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Mahsulot qidiriş..."
                className="w-full bg-transparent py-3 text-gray-800 outline-none placeholder:text-gray-400"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="text-sm font-medium text-blue-600"
                >
                  Tozalaş
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        {/* SECTION HEADER */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Barça mahsulotlar
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {loading
                ? "Mahsulotlar yuklanmoqda..."
                : `${filteredProducts.length} ta mahsulot topildi`}
            </p>
          </div>

          <button
            onClick={getProducts}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            Yangilaş
          </button>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="h-56 bg-gray-200" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-3/4 rounded bg-gray-200" />
                  <div className="h-4 w-full rounded bg-gray-200" />
                  <div className="h-6 w-1/2 rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white px-6 py-12 text-center">
            <Package className="mx-auto text-red-400" size={45} />

            <h3 className="mt-4 text-xl font-bold text-gray-800">
              Xatolik yuz berdi
            </h3>

            <p className="mt-2 text-gray-500">{error}</p>

            <button
              onClick={getProducts}
              className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
            >
              Qayta uriniş
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center">
            <ShoppingBag size={55} className="mx-auto text-gray-300" />

            <h3 className="mt-5 text-xl font-bold text-gray-800">
              {search
                ? "Mahsulot topilmadi"
                : "Hozirça mahsulotlar mavjud emas"}
            </h3>

            <p className="mt-2 text-gray-500">
              {search
                ? "Boşqa mahsulot nomini qidirib köring."
                : "Yangi mahsulotlar tez orada joylaştiriladi."}
            </p>
          </div>
        )}

        {/* PRODUCT CARDS */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product._id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* IMAGE */}
                <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gray-100">
                  {product.images?.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-gray-300">
                      <ImageIcon size={48} />
                      <span className="mt-2 text-sm">Rasm mavjud emas</span>
                    </div>
                  )}

                  {product.images?.length > 1 && (
                    <span className="absolute bottom-3 right-3 rounded-lg bg-black/60 px-3 py-1 text-xs font-medium text-white">
                      +{product.images.length - 1} rasm
                    </span>
                  )}
                </div>

                {/* CONTENT */}
                <div className="p-5">
                  <h3 className="line-clamp-1 text-lg font-bold text-gray-900">
                    {product.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <p className="text-xl font-bold text-blue-600">
                      {formatPrice(product.price)}
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                      <Package size={15} />
                      Robot Shop mahsuloti
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dokon;
