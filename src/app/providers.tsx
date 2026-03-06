import { RouterProvider } from "react-router-dom";
import { router } from "../router";
import { CartProvider } from "../context/CartProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <RouterProvider router={router} />
      {children}
    </CartProvider>
  );
}
