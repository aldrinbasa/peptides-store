import AHKCuCOA from "@/assets/coa/ahk-cu.jpg";
import CopperPeptideCOA from "@/assets/coa/copper-peptide.jpg";
import GHKCu50mgCOA from "@/assets/coa/ghk-cu-50mg.jpg";
import NAD500mgCOA from "@/assets/coa/nad-500mg.jpg";
import Tirzepatide30mgCOA from "@/assets/coa/tirzepatide-30mg.jpg";

export type COA = {
  id: string;
  title: string;
  image: string;
  issuedAt: string;
};

export const coas: COA[] = [
  {
    id: "ahk-cu",
    title: "AHK-Cu – Certificate of Analysis",
    image: AHKCuCOA,
    issuedAt: "January 18, 2026",
  },
  {
    id: "copper-peptide",
    title: "Copper Peptide – Certificate of Analysis",
    image: CopperPeptideCOA,
    issuedAt: "January 18, 2026",
  },
  {
    id: "ghk-cu-50mg",
    title: "GHK-Cu 50mg – Certificate of Analysis",
    image: GHKCu50mgCOA,
    issuedAt: "January 15, 2026",
  },
  {
    id: "nad-500mg",
    title: "NAD+ 500mg – Certificate of Analysis",
    image: NAD500mgCOA,
    issuedAt: "January 10, 2026",
  },
  {
    id: "tirzepatide-30mg",
    title: "Tirzepatide 30mg – Certificate of Analysis",
    image: Tirzepatide30mgCOA,
    issuedAt: "January 8, 2026",
  },
];
