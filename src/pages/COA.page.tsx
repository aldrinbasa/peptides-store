import { coas } from "../data/coa";
import { useState } from "react";
import COAModal from "../components/COAModal";
import type { COA } from "../data/coa";
import { CheckCircle2, FileCheck, FlaskConical, Search } from "lucide-react";

export default function COAPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCOA, setSelectedCOA] = useState<COA | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredCOAs = coas.filter((coa) =>
    coa.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-foreground">
          Certificate of Analysis
        </h1>
        <p className="max-w-2xl text-muted leading-relaxed">
          Laboratory-verified certificates ensuring the purity, potency, and
          quality of every product. Our commitment to transparency and
          excellence.
        </p>
      </div>

      {/* Search Section */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted h-5 w-5" />
          <input
            type="text"
            placeholder="Search certificates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-muted/20 bg-surface/60 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition text-foreground placeholder-muted"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <span>
            Showing {filteredCOAs.length} of {coas.length} certificates
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCOAs.map((coa) => (
          <button
            key={coa.id}
            onClick={() => {
              setSelectedCOA(coa);
              setIsModalOpen(true);
            }}
            className="group relative overflow-hidden rounded-3xl bg-surface border border-muted/20 shadow-sm transition-all duration-300 hover:shadow-2xl hover:border-muted/50 text-left cursor-pointer"
          >
            {/* Background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Image Container */}
            <div className="relative overflow-hidden h-56 bg-gradient-to-br from-muted/10 to-muted/5">
              <img
                src={coa.image}
                alt={coa.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Image overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content */}
            <div className="relative p-5 space-y-3">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                  {coa.title}
                </h3>
              </div>

              {/* Metadata */}
              <div className="flex items-center justify-between pt-2 border-t border-muted/20">
                <div className="flex items-center gap-2 text-xs text-muted">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{coa.issuedAt}</span>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-primary transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Empty State */}
      {filteredCOAs.length === 0 && (
        <div className="rounded-3xl border border-muted/20 bg-surface/60 p-12 text-center">
          <div className="mb-4 flex justify-center">
            <Search className="h-12 w-12 text-muted" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No certificates found
          </h3>
          <p className="text-muted">
            Try adjusting your search query to find what you're looking for.
          </p>
        </div>
      )}

      {/* Info Section */}
      <div className="grid gap-6 sm:grid-cols-3 pt-6 border-t border-muted/20">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-100">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <h4 className="font-semibold text-foreground">Quality Assured</h4>
          </div>
          <p className="text-sm text-muted">
            Every batch is verified for purity and potency standards.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <FileCheck className="w-5 h-5 text-blue-600" />
            </div>
            <h4 className="font-semibold text-foreground">Full Transparency</h4>
          </div>
          <p className="text-sm text-muted">
            Access complete analysis reports for every product batch.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-100">
              <FlaskConical className="w-5 h-5 text-purple-600" />
            </div>
            <h4 className="font-semibold text-foreground">Lab Verified</h4>
          </div>
          <p className="text-sm text-muted">
            All certificates are issued by accredited laboratories.
          </p>
        </div>
      </div>

      {/* COA Modal */}
      <COAModal open={isModalOpen} setOpen={setIsModalOpen} coa={selectedCOA} />
    </div>
  );
}
