import { CartDrawer } from "@/features/cart/CartDrawer";
import { Providers } from "./providers";

export default function App() {
  return (
    <Providers>
      <CartDrawer />
    </Providers>
  );
}
