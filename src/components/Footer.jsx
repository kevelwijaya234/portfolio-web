export default function Footer() {
  return (
    <footer className="w-full bg-burgundy text-cream">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="font-serif text-xl font-semibold tracking-tight text-cream">Kevel Apriansyah Wijaya</p>
          <p className="mt-1.5 text-xs text-cream/70">© 2026 Kevel Apriansyah Wijaya. Built with React, Supabase &amp; Vercel.</p>
        </div>

        <nav className="flex items-center gap-6 text-xs font-semibold tracking-wide" aria-label="Footer links">
          <a href="https://github.com/kevelwijaya234" target="_blank" rel="noopener noreferrer" className="text-cream/85 hover:text-cream transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com/in/kevelwijaya234" target="_blank" rel="noopener noreferrer" className="text-cream/85 hover:text-cream transition-colors">
            LinkedIn
          </a>
          <a href="mailto:kevelwijaya234@gmail.com" className="text-cream/85 hover:text-cream transition-colors">
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
}
