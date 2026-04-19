'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="navbar-brand">
          <div className="navbar-logo">PF</div>
          <div>
            <div className="navbar-title">Loan Wizard</div>
            <div className="navbar-subtitle">Poonawalla Fincorp</div>
          </div>
        </Link>

        <ul className="navbar-links">
          <li>
            <Link href="/" className={pathname === '/' ? 'active' : ''}>Home</Link>
          </li>
          <li>
            <Link href="/onboarding" className={pathname === '/onboarding' ? 'active' : ''}>Apply Now</Link>
          </li>
          <li>
            <Link href="/dashboard" className={pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link>
          </li>
          <li>
            <Link href="/onboarding" className="btn btn-primary btn-sm">
              Start Application →
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
