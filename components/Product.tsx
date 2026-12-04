interface ProductProps {
  name: string;
  price: number;
  onAdd: () => void;
}

export default function Product({
  name,
  price,
  onAdd
}: ProductProps) {
  return (
    <div className="border rounded p-4">
      <h2 className="text-xl font-bold">{name}</h2>

      <p>${price.toFixed(2)}</p>

      <button
        onClick={onAdd}
        className="bg-blue-600 text-white p-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}