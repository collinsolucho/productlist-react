// import { Dessert } from "lucide-react";
import { Form, data, redirect } from "react-router";
import { addDessert as addDessertToDB } from "../models/desserts";
import {
  getSession,
  commitSession,
  setSuccessMessage,
  setErrorMessage,
} from "../.server/session";

export async function action({ request }) {
  let session = await getSession(request.headers.get("cookie"));
  let formData = await request.formData();
  let name = formData.get("name");
  let category = formData.get("category");
  let price = formData.get("price");
  let imageurl = formData.get("img");
  let dessert = {
    name,
    category,
    price: Number(price),
    imageurl,
  };
  let result = await addDessertToDB(dessert);
  if (result.acknowledged) {
    setSuccessMessage(session, "dessert added succesfully!");
  } else {
    setErrorMessage(session, "failed to add desserts. please try again");
  }
  return redirect("/", {
    headers: {
      "set-cookie": await commitSession(session),
    },
  });
}

export default function Add() {
  return (
    <div className="max-w-md mx-auto p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Add New Product
      </h2>
      <Form method="post" className="space-y-4">
        {/* Product Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Product Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter product name"
            className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Category
          </label>
          <input
            type="text"
            name="category"
            id="category"
            placeholder="e.g. meat,vegetables e.t.c"
            className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Price */}
        <div>
          <label
            htmlFor="price"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Price (KSh)
          </label>
          <input
            type="number"
            name="price"
            id="price"
            placeholder="Enter price"
            className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Image URL */}
        <div>
          <label
            htmlFor="imageurl"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Image URL
          </label>
          <input
            type="url"
            name="img"
            id="imageurl"
            placeholder="https://example.com/product.jpg"
            className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Add Product
        </button>
      </Form>
    </div>
  );
}
