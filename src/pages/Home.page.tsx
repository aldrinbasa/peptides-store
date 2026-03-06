import FeaturedCarousel from "../components/FeaturedCarousel";
import LinkCard from "../components/LinkCard";
import { products } from "../data/products";

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-2xl border border-muted/20 bg-surface/60 p-8 shadow-md">
        <div className="max-w-8xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Premium Peptides for a Modern Skincare Routine
            </h1>
            <p className="text-muted mt-4 max-w-xl">
              Discover safe, high-quality peptides designed to enhance skin
              health and restore youthful glow. Shop with confidence.
            </p>

            <div className="mt-6 flex gap-3 flex-wrap">
              <a
                href="/products"
                className="px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:scale-[1.02] transition shadow-sm"
              >
                Shop Products
              </a>
              <a
                href="/calculator"
                className="px-6 py-3 rounded-xl border border-muted/30 text-foreground hover:bg-surface/70 transition"
              >
                Peptide Calculator
              </a>
            </div>
          </div>

          <div className="flex-1">
            <div className="rounded-2xl border border-muted/20 bg-gradient-to-br from-primary/10 via-accent/10 to-[#314cb6]/10 p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Why Peptides?
              </h2>
              <ul className="mt-3 space-y-2 text-muted">
                <li>• Boosts collagen production</li>
                <li>• Supports skin hydration</li>
                <li>• Helps reduce fine lines</li>
                <li>• Gentle for most skin types</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-8xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-foreground">
            Featured Products
          </h2>
          <a href="/products" className="text-sm text-primary hover:underline">
            View all products
          </a>
        </div>

        <FeaturedCarousel products={products} />
      </section>

      {/* Quick Links (KEEP AS-IS) */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <LinkCard
          title="Articles"
          description="Read the latest research and insights about peptides and skincare."
          link="/articles"
          accent="bg-primary/10 border-primary"
        />

        <LinkCard
          title="Guides"
          description="Step-by-step guides for peptide routines, dosing, and more."
          link="/guides"
          accent="bg-accent/10 border-accent"
        />

        <LinkCard
          title="Lab Results (COA)"
          description="View Certificates of Analysis for every batch for transparency."
          link="/coa"
          accent="bg-foreground/10 border-foreground"
        />
      </section>
    </div>
  );
}
