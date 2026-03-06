import CartDrawer from "../components/CartDrawer";
import { Providers } from "./providers";

export default function App() {
  return (
    <Providers>
      <CartDrawer />
    </Providers>
  );
}
