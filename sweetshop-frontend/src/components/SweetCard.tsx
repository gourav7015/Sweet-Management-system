type Sweet = {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
};

type Props = {
  sweet: Sweet;
  isAdmin: boolean;
  onPurchase: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onRestock: () => void;
};

export default function SweetCard({
  sweet,
  isAdmin,
  onPurchase,
  onEdit,
  onDelete,
  onRestock,
}: Props) {
  const outOfStock = sweet.quantity <= 0;

  return (
    <div className="card flex flex-col justify-between gap-3">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold">{sweet.name}</h3>
            <p className="text-xs text-pink-300">{sweet.category}</p>
          </div>
          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200">
            ₹ {sweet.price.toFixed(2)}
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-400">
          In stock:{" "}
          <span className={outOfStock ? "text-red-400" : "text-emerald-400"}>
            {sweet.quantity}
          </span>
        </p>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          className="btn-primary flex-1"
          onClick={onPurchase}
          disabled={outOfStock}
        >
          {outOfStock ? "Out of stock" : "Purchase"}
        </button>

        {isAdmin && (
          <div className="flex gap-2 text-xs">
            <button
              onClick={onEdit}
              className="rounded-lg border border-slate-700 px-2 py-1 text-slate-200 hover:bg-slate-800"
            >
              Edit
            </button>
            <button
              onClick={onRestock}
              className="rounded-lg border border-emerald-500/60 px-2 py-1 text-emerald-300 hover:bg-emerald-500/10"
            >
              Restock
            </button>
            <button
              onClick={onDelete}
              className="rounded-lg border border-red-500/60 px-2 py-1 text-red-300 hover:bg-red-500/10"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
