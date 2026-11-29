import { SOCIALS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { FacebookIcon, InstagramIcon, LinkedInIcon, TikTokIcon } from '@/components/icons/social';

const ICONS = { Instagram: InstagramIcon, Facebook: FacebookIcon, LinkedIn: LinkedInIcon, TikTok: TikTokIcon };

/**
 * Social profile links. Until a profile URL is added in lib/constants.ts (SOCIALS), the
 * icon renders as a non-clickable "coming soon" item instead of a dead link.
 */
export function SocialLinks({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const base = cn(
    'flex h-11 w-11 items-center justify-center rounded-full border transition-colors',
    tone === 'dark' ? 'border-white/15 text-white' : 'border-line-strong text-ink',
  );
  return (
    <ul className={cn('flex gap-2.5', className)} aria-label="NoqTech on social media">
      {SOCIALS.map(({ name, href }) => {
        const Icon = ICONS[name];
        return (
          <li key={name}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`NoqTech on ${name} (opens in a new tab)`}
                className={cn(base, tone === 'dark' ? 'hover:bg-white hover:text-ink' : 'hover:bg-ink hover:text-white')}
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ) : (
              <span role="img" aria-label={`${name} — coming soon`} title={`${name} — coming soon`} className={cn(base, 'opacity-50')}>
                <Icon className="h-[18px] w-[18px]" />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
