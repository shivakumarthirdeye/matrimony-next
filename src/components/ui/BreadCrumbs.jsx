'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Breadcrumbs() {
  const pathname = usePathname();

  const segments = pathname.split('/').filter(Boolean);

  const crumbs = segments.map((segment, index) => {
    const path = '/' + segments.slice(0, index + 1).join('/');
    const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
    return { label, path };
  });

  const allCrumbs = [{ label: 'Home', path: '/' }, ...crumbs];

  // Don't show breadcrumb on home page
  if (pathname === '/') return null;

  return (
    <nav className="px-8 py-3 bg-white border-b border-gray-100">
      <ol className="flex items-center gap-2 text-sm">
        {allCrumbs.map((crumb, index) => {
          const isLast = index === allCrumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {isLast ? (
                <span className="text-[#C8102E] font-medium">
                  {crumb.label}
                </span>
              ) : (
                <>
                  <Link
                    href={crumb.path}
                    className="text-gray-500 hover:text-[#C8102E] transition"
                  >
                    {crumb.label}
                  </Link>
                  <span className="text-gray-400">›</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}