export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper-dim)] px-6 py-16 md:px-12">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-12 md:flex-row md:justify-between">
        <div>
          <p className="font-serif text-2xl italic text-[var(--color-ink)]">KLB Homes</p>
          <p className="mt-4 max-w-xs text-sm text-[var(--color-ink-soft)]">
            Marbella&apos;s premier boutique real estate agency, led by Lucie Balasova.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12 sm:grid-cols-3">
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">Navigate</p>
            <ul className="space-y-2 text-sm text-[var(--color-ink-soft)]">
              <li><a href="#hero" data-cursor-hover className="hover:text-[var(--color-ink)]">Home</a></li>
              <li><a href="#contact" data-cursor-hover className="hover:text-[var(--color-ink)]">Sell</a></li>
              <li><a href="#contact" data-cursor-hover className="hover:text-[var(--color-ink)]">Rent</a></li>
              <li><a href="#process" data-cursor-hover className="hover:text-[var(--color-ink)]">Invest</a></li>
              <li><a href="#about" data-cursor-hover className="hover:text-[var(--color-ink)]">About</a></li>
              <li><a href="#contact" data-cursor-hover className="hover:text-[var(--color-ink)]">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">Legal</p>
            <ul className="space-y-2 text-sm text-[var(--color-ink-soft)]">
              <li><a href="#" data-cursor-hover className="hover:text-[var(--color-ink)]">Privacy Policy</a></li>
              <li><a href="#" data-cursor-hover className="hover:text-[var(--color-ink)]">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">Connect</p>
            <ul className="space-y-2 text-sm text-[var(--color-ink-soft)]">
              <li><a href="#" data-cursor-hover className="hover:text-[var(--color-ink)]">Instagram</a></li>
              <li><a href="#" data-cursor-hover className="hover:text-[var(--color-ink)]">Youtube</a></li>
              <li><a href="mailto:info@klb-homes.com" data-cursor-hover className="hover:text-[var(--color-ink)]">info@klb-homes.com</a></li>
              <li><a href="tel:+34600145534" data-cursor-hover className="hover:text-[var(--color-ink)]">+34 600 145 534</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1600px] flex-col items-center justify-between gap-2 border-t border-[var(--color-line)] pt-8 text-center text-xs text-[var(--color-ink-faint)] md:flex-row md:text-left">
        <p>© {new Date().getFullYear()} KLB Homes. All rights reserved.</p>
        <p>KLB Homes is a lead generation site from KLB Solutions FZCO.</p>
      </div>
    </footer>
  );
}
