export function Footer() {
  return (
    <footer className="section py-16 border-t border-white/10 text-sm text-white/60">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>Aperture AI Marketing ? {new Date().getFullYear()}</div>
        <nav className="flex gap-6">
          <a className="hover:text-white" href="#features">Features</a>
          <a className="hover:text-white" href="#pricing">Pricing</a>
          <a className="hover:text-white" href="#testimonials">Testimonials</a>
          <a className="hover:text-white" href="#">Privacy</a>
        </nav>
      </div>
    </footer>
  );
}
