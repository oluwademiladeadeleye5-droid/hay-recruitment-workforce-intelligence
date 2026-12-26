import React from 'react';
import { Mail } from 'lucide-react';

interface CreatorCreditLinksProps {
  compact?: boolean;
}

export const CreatorCreditLinks: React.FC<CreatorCreditLinksProps> = ({ compact = false }) => {
  const iconButtonClass =
    'inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#E2E8F0] dark:border-[#1E3A5F] bg-[#F6F9FC] dark:bg-[#162B45]/70 text-[#425466] dark:text-slate-300 hover:text-[#533AFD] dark:hover:text-[#7C6BFF] hover:border-[#533AFD]/50 transition-colors';

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        compact ? 'justify-between' : 'justify-between'
      }`}
    >
      <p className="text-xs text-[#425466] dark:text-slate-400">
        Designed &amp; Built by{' '}
        <span className="font-semibold text-[#0A2540] dark:text-white">
          boywhoships
        </span>{' '}
        | Hay Recruitment Capstone (2026)
      </p>

      <div className="flex items-center gap-2 shrink-0">
        <a
          href="https://x.com/boywhoships"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X profile"
          title="X (@boywhoships)"
          className={iconButtonClass}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>

        <a
          href="mailto:boywhoships@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Send email"
          title="Email (boywhoships@gmail.com)"
          className={iconButtonClass}
        >
          <Mail className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
