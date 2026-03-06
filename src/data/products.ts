import GHKCU100mg from "@/assets/products/GHKCU100mg.png";
import GHKCu1g from "@/assets/products/GHKCu1g.jpg";
import NAD500mg from "@/assets/products/NAD500mg.jpg";
import Tirzepatide15mg from "@/assets/products/Tirzepatide15mg.jpg";
import Tirzepatide30mg from "@/assets/products/Tirzepatide30mg.jpg";
import DispoPeppyPen from "@/assets/products/DispoPeppyPen.jpg";
import PeppyPenCartridge from "@/assets/products/PeppyPenCartridge.png";
import PeppyPenNeedle from "@/assets/products/PeppyPenNeedle.png";
import ReusablePeppyPen from "@/assets/products/ReusablePeppyPen.png";

import type { Product } from "../models/Product";

export const products: Product[] = [
  {
    id: "ghkcu-100mg",
    name: "GHK-Cu 100mg",
    description: "Premium peptide for skin regeneration.",
    price: 1200,
    image: GHKCU100mg,
    category: "Skin",
    inStock: true,
  },
  {
    id: "ghkcu-1g",
    name: "GHK-Cu 1g",
    description: "High concentration for advanced skincare.",
    price: 2349,
    image: GHKCu1g,
    category: "Skin",
    inStock: true,
  },
  {
    id: "nad-500mg",
    name: "NAD+ 500mg",
    description: "Boost cellular energy and recovery.",
    price: 4899,
    image: NAD500mg,
    category: "Wellness",
    inStock: true,
  },
  {
    id: "tirzepatide-15mg",
    name: "Tirzepatide 15mg",
    description: "Effective peptide for weight management.",
    price: 5099,
    image: Tirzepatide15mg,
    category: "Weight",
    inStock: false,
  },
  {
    id: "tirzepatide-30mg",
    name: "Tirzepatide 30mg",
    description: "Strongest dose for maximum results.",
    price: 6099,
    image: Tirzepatide30mg,
    category: "Weight",
    inStock: true,
  },
  {
    id: "dispo-peppy-pen",
    name: "Dispo Peppy Pen",
    description: "Disposable peptide pen for easy dosing.",
    price: 250,
    image: DispoPeppyPen,
    category: "Accessories",
    inStock: true,
  },
  {
    id: "peppy-pen-cartridge",
    name: "Peppy Pen Cartridge",
    description: "Refill cartridge for your Peppy Pen.",
    price: 250,
    image: PeppyPenCartridge,
    category: "Accessories",
    inStock: true,
  },
  {
    id: "peppy-pen-needle",
    name: "Peppy Pen Needle",
    description: "Precision needle for Peppy Pen.",
    price: 450,
    image: PeppyPenNeedle,
    category: "Accessories",
    inStock: false,
  },
  {
    id: "reusable-peppy-pen",
    name: "Reusable Peppy Pen",
    description: "Reusable pen for sustainable use.",
    price: 450,
    image: ReusablePeppyPen,
    category: "Accessories",
    inStock: true,
  },
];
