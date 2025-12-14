import { FormEvent, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function RestockPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [qty, setQty] = useState("10");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api.post(`/sweets/${id}/restock`, { qty: Number(qty) });
      navigate("/admin");
    } catch (err: any) {
      setError(err?.response?.data?.error || "Restock failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card max-w-md space-y-4">
      <h2 className="text-lg font-semibold">Restock Sweet</h2>
      {error && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-2 text-xs text-red-200">
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Quantity to add</label>
          <input
            className="input"
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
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
            {loading ? "Restocking..." : "Restock"}
          </button>
        </div>
      </form>
    </div>
  );
}
