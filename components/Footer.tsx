import { BOOKING_URL, navLinks } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-espresso/10 bg-espresso px-5 py-14 text-cream sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-serif text-3xl">A/Bsolutely Labs</p>
          <p className="mt-2 max-w-xs text-sm text-cream/70">
            The science behind better conversions.
          </p>
          <p className="font-hand mt-4 -rotate-1 text-xl text-pink">
            &ldquo;the lab is ours. the results are yours.&rdquo;
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-col gap-2 text-sm text-cream/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="underline-draw hover:text-cream">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={BOOKING_URL} className="underline-draw font-semibold text-cream hover:text-cream">
                Book a Discovery Call
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <p className="mx-auto mt-12 max-w-6xl text-xs text-cream/60">
        © {new Date().getFullYear()} A/Bsolutely Labs. All rights reserved.
      </p>
    </footer>
  );
}
