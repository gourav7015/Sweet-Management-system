import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import SweetCard from "../components/SweetCard";
import SearchFilters from "../components/SearchFilters";

type Sweet = {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
};

export default function DashboardPage() {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchSweets = async (useFilters = false) => {
    setLoading(true);
    setError(null);
    try {
      let res;
      if (useFilters && (name || category || minPrice || maxPrice)) {
        const params: any = {};
        if (name) params.name = name;
        if (category) params.category = category;
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;
        res = await api.get("/sweets/search", { params });
      } else {
        res = await api.get("/sweets");
      }
      setSweets(res.data);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Failed to load sweets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const handlePurchase = async (id: number) => {
    try {
      await api.post(`/sweets/${id}/purchase`);
      fetchSweets(true);
    } catch (err: any) {
      alert(err?.response?.data?.error || "Purchase failed");
    }
  };

  const resetFilters = () => {
    setName("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    fetchSweets();
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Sweets Dashboard
          </h1>
          <p className="text-xs text-slate-400">
            Browse, search and purchase sweets. Admins can manage inventory.
          </p>
        </div>
        {user?.role === "admin" && (
          <button
            className="btn-primary"
            onClick={() => navigate("/admin/sweets/new")}
          >
            + Add Sweet
          </button>
        )}
      </div>

      <SearchFilters
        name={name}
        category={category}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onChange={(field, value) => {
          if (field === "name") setName(value);
          if (field === "category") setCategory(value);
          if (field === "minPrice") setMinPrice(value);
          if (field === "maxPrice") setMaxPrice(value);
        }}
        onSearch={() => fetchSweets(true)}
        onReset={resetFilters}
      />

      {loading && <p className="text-sm text-slate-300">Loading sweets...</p>}
      {error && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-2 text-xs text-red-200">
          {error}
        </p>
      )}

      {!loading && !error && sweets.length === 0 && (
        <p className="text-sm text-slate-400">No sweets found.</p>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sweets.map((sweet) => (
          <SweetCard
            key={sweet.id}
            sweet={sweet}
            isAdmin={user?.role === "admin"}
            onPurchase={() => handlePurchase(sweet.id)}
            onEdit={() => navigate(`/admin/sweets/${sweet.id}/edit`)}
            onDelete={async () => {
              if (!confirm("Delete this sweet?")) return;
              try {
                await api.delete(`/sweets/${sweet.id}`);
                fetchSweets(true);
              } catch (err: any) {
                alert(err?.response?.data?.error || "Delete failed");
              }
            }}
            onRestock={() => navigate(`/admin/sweets/${sweet.id}/restock`)}
          />
        ))}
      </div>
    </main>
  );
}
