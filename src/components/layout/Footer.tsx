export default function Footer() {
  return (
    <footer className="w-full border-t border-muted/20 bg-background/70">
      <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-muted">
        © {new Date().getFullYear()} Peptides Store. All rights reserved.
      </div>
    </footer>
  );
}
