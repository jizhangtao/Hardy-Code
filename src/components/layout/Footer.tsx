import { navigationItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import { siteMeta } from '../../data/siteMeta';

export function Footer() {
  return (
    <div className="reveal-up mt-10 flex flex-col gap-6 border-t border-white/[0.10] pt-8 text-sm text-mist-400 md:flex-row md:items-center md:justify-between">
      <a href="#home" className="font-display text-2xl italic text-white transition hover:text-lime">
        {profile.logoText}
      </a>
      <p>
        © {siteMeta.copyrightYear} {siteMeta.author}. All rights reserved.
      </p>
      <div className="flex flex-wrap gap-5">
        {navigationItems.map((item) => (
          <a key={item.href} href={item.href} className="transition hover:text-lime">
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
