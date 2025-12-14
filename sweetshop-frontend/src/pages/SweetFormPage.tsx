import { FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const categories = ["Chocolate", "Candy", "Gummy", "Traditional", "Other"];

export default function SweetFormPage({ mode }: { mode: "create" | "edit" }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = mode === "edit";

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Chocolate");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("0");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && id) {
      (async () => {
        try {
          const res = await api.get("/sweets");
          const sweet = res.data.find((s: any) => s.id === Number(id));
          if (sweet) {
            setName(sweet.name);
            setCategory(sweet.category);
            setPrice(String(sweet.price));
            setQuantity(String(sweet.quantity));
          }
        } catch {
          // ignore
        }
      })();
    }
  }, [id, isEdit]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload = {
        name,
        category,
        price: Number(price),
        quantity: Number(quantity),
      };
      if (isEdit && id) {
        await api.put(`/sweets/${id}`, payload);
      } else {
        await api.post("/sweets", payload);
      }
      navigate("/admin");
    } catch (err: any) {
      setError(err?.response?.data?.error || "Save failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card max-w-lg space-y-4">
      <h2 className="text-lg font-semibold">
        {isEdit ? "Edit Sweet" : "Add New Sweet"}
      </h2>

      {error && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-2 text-xs text-red-200">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Name</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Category</label>
          <select
            className="input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Price (₹)</label>
          <input
            className="input"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Quantity</label>
          <input
            className="input"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:bg-slate-800"
            onClick={() => navigate("/admin")}
          >
            Cancel
          </button>
          <button className="btn-primary" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
