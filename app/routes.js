import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("cart", "routes/cart.jsx"),
  route("add", "routes/add.jsx"),
  route("products/:id", "routes/products.jsx"),
  route("products/:id/edit", "routes/edit.jsx"),
];
