import { updateDessert, getDesserts, removeDessert } from "../models/desserts";
import { redirect, Form, useNavigation, useSubmit } from "react-router";
import {
  getSession,
  commitSession,
  setErrorMessage,
  setSuccessMessage,
} from "../.server/session";

export async function loader({ params }) {
  let productId = params.id;
  let desserts = await getDesserts();
  let dessert = desserts.find((item) => item._id.toString() === productId);

  return {
    ...dessert,
    _id: dessert._id.toString(), // Ensure _id is a string
  };
}

export async function action({ request }) {
  let session = await getSession(request.headers.get("cookie"));
  let formData = await request.formData();
  let update = formData.get("update");
  let id = formData.get("_id");

  switch (update) {
    case "update": {
      let updateData = {
        //Builds an object called updateData with the updated info.
        name: formData.get("name"),
        category: formData.get("category"),
        price: parseFloat(formData.get("price")),
        imageurl: formData.get("imageurl"),
      };
      let result = await updateDessert(id, updateData);
      if (result.acknowledged) {
        setSuccessMessage(session, "dessert updated succesfully!");
      } else {
        setErrorMessage(session, "failed to update desserts. please try again");
      }

      //This calls a function updateDessert to update the dessert record in the database using the ID and the new data

      return redirect("/", {
        headers: {
          "set-cookie": await commitSession(session),
        },
      });
    }
    case "delete": {
      let result = await removeDessert(id);
      if (result.acknowledged) {
        setSuccessMessage(session, "dessert deleted succesfully!");
      } else {
        setErrorMessage(session, "failed to delete desserts. please try again");
      }

      return redirect("/", {
        headers: {
          "set-cookie": await commitSession(session),
        },
      });
    }
  }
}

export default function EditDessertForm({ loaderData }) {
  let navigation = useNavigation();
  let submit = useSubmit();
  let isSubmitting = navigation.state !== "idle";
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Dessert</h1>
      <Form method="post" className="flex flex-col gap-4">
        <input type="hidden" name="_id" value={loaderData._id} />
        {/* <input type="hidden" name="update" value="update" /> */}

        <label>
          Name:
          <input
            type="text"
            name="name"
            defaultValue={loaderData.name}
            className="border p-2 rounded w-full"
          />
        </label>

        <label>
          Category:
          <input
            type="text"
            name="category"
            defaultValue={loaderData.category}
            className="border p-2 rounded w-full"
          />
        </label>

        <label>
          Price:
          <input
            type="number"
            step="0.01"
            name="price"
            defaultValue={loaderData.price}
            className="border p-2 rounded w-full"
          />
        </label>

        <label>
          Image URL:
          <input
            type="text"
            name="imageurl"
            defaultValue={loaderData.imageurl}
            className="border p-2 rounded w-full"
          />
        </label>
        <button
          type="submit"
          name="update"
          value="update"
          className="bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner border-2 border-white border-t-transparent rounded-full w-4 h-4 animate-spin"></span>
              Saving...
            </>
          ) : (
            "Save Changes"
          )}
        </button>

        <div>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded"
            name="update"
            value="delete"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </Form>
    </main>
  );
}
