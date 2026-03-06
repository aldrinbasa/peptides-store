import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "../models/Product";
import ProductCard from "./ProductCard";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

type Props = {
  products: Product[];
};

const ITEMS_PER_PAGE = 3;
const AUTO_SCROLL_INTERVAL_MS = 4000;

export default function FeaturedCarousel({ products }: Props) {
  const [page, setPage] = useState(0);

  const totalPages = useMemo(() => {
    return Math.ceil(products.length / ITEMS_PER_PAGE);
  }, [products.length]);

  const currentItems = useMemo(() => {
    const start = page * ITEMS_PER_PAGE;
    return products.slice(start, start + ITEMS_PER_PAGE);
  }, [page, products]);

  const nextPage = useCallback(() => {
    setPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    const timer = setInterval(nextPage, AUTO_SCROLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [nextPage]);

  // Swipe support (touch)
  const handleSwipe = (e: React.TouchEvent) => {
    const touch = e.changedTouches[0];
    const startX = touch.clientX;

    const onEnd = (endEvent: TouchEvent) => {
      const endX = endEvent.changedTouches[0].clientX;
      const delta = endX - startX;

      if (delta > 50) prevPage();
      if (delta < -50) nextPage();

      window.removeEventListener("touchend", onEnd);
    };

    window.addEventListener("touchend", onEnd);
  };

  return (
    <div className="relative" onTouchStart={handleSwipe}>
      {/* LEFT CHEVRON */}
      <button
        onClick={prevPage}
        className="absolute left-[-40px] top-1/2 -translate-y-1/2 z-20 rounded-full bg-surface/80 border border-muted/30 p-3 shadow-lg hover:bg-primary/10 transition"
      >
        <HiChevronLeft size={28} />
      </button>

      {/* Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {currentItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* RIGHT CHEVRON */}
      <button
        onClick={nextPage}
        className="absolute right-[-40px] top-1/2 -translate-y-1/2 z-20 rounded-full bg-surface/30 border border-muted/30 backdrop-blur-md p-3 shadow-sm hover:bg-surface/50 transition"
      >
        <HiChevronRight size={28} />
      </button>

      {/* DOTS - BOTTOM CENTER */}
      <div className="flex justify-center gap-3 mt-6">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setPage(idx)}
            className={`h-2 rounded-full transition-all duration-300 ease-out
        ${
          page === idx
            ? "w-10 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-[#314cb6] shadow-[0_0_12px_rgba(43,79,209,0.25)] scale-110"
            : "w-3 bg-[var(--color-muted)]/40 border border-[var(--color-muted)]/40 hover:w-6 hover:bg-[var(--color-muted)]/60 hover:border-[var(--color-muted)]/60"
        }`}
          />
        ))}
      </div>
    </div>
  );
}
