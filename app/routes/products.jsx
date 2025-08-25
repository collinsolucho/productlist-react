import { Link } from "react-router";
import { getDesserts } from "../models/desserts";

export async function loader({ params }) {
  let productId = params.id;
  let desserts = await getDesserts();
  let dessert = desserts.find((item) => item._id.toString() === productId);

  return {
    ...dessert,
    _id: dessert._id.toString(), // Ensure _id is a string
  };
}

export default function ({ loaderData }) {
  return (
    <main className="p-6">
      <Link
        key={loaderData._id}
        to={`/products/${loaderData._id}/edit`}
        className="flex flex-col md:flex-row items-start gap-4 border p-4 rounded shadow hover:bg-gray-700 transition"
      >
        <img
          src={loaderData.imageurl}
          alt={loaderData.name}
          className="order-1 w-40 h-40 object-cover rounded"
        />
        <div className="flex flex-col">
          <h1 className="text-xl font-bold">{loaderData.name}</h1>
          <h2 className="text-md text-gray-600">{loaderData.category}</h2>
          <p className="text-lg text-green-600">${loaderData.price}</p>
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </button>
      </Link>
    </main>
  );
}
