'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconMountain, IconMessageQuestion, IconBooks, IconUsers, IconSettings, IconLogout } from '@tabler/icons-react';
import { useMe, atLeast } from '../lib/useMe';

const NAV = [
  { href: '/', label: 'Briefing', Icon: IconMessageQuestion },
  { href: '/wissensbasis', label: 'Wissensbasis', Icon: IconBooks },
];

// Bergsilhouette wie in der Präsentation (Kopfbereich und Anmeldung)
export function Mountains({ className = 'mountains' }) {
  return (
    <svg className={className} viewBox="0 0 1600 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 200 L0 120 L180 40 L300 110 L420 60 L560 140 L720 30 L860 120 L1000 70 L1150 130 L1300 50 L1460 120 L1600 80 L1600 200Z" fill="#1d4680" opacity=".55" />
      <path d="M0 200 L0 160 L220 100 L380 150 L520 110 L700 170 L880 100 L1060 160 L1240 115 L1420 165 L1600 130 L1600 200Z" fill="#2b5aa0" opacity=".45" />
    </svg>
  );
}

// hero: Briefing-Seite mit grossem Kopfbereich (den zeichnet Chat); sonst schmale Kopfzeile mit Bergen
export default function Shell({ children, hero }) {
  const path = usePathname();
  const me = useMe();
  const nav = atLeast(me, 'admin') ? [...NAV, { href: '/benutzer', label: 'Benutzer', Icon: IconUsers }, { href: '/einstellungen', label: 'Einstellungen', Icon: IconSettings }] : NAV;
  return (
    <div className="shell">
      <header className={hero ? 'top top-hero' : 'top'}>
        {!hero && <Mountains />}
        <div className="top-bar">
          <Link href="/" className="brand" aria-label="Briefing-Bot Startseite">
            <span className="logo"><IconMountain size={19} stroke={1.8} aria-hidden="true" /></span>
            <span className="brand-name">Gletscherbank <span className="brand-sub">· Briefing-Bot</span></span>
          </Link>
          <nav className="nav" aria-label="Hauptnavigation">
            {nav.map(({ href, label, Icon }) => (
              <Link key={href} href={href} className={path === href ? 'active' : ''} aria-current={path === href ? 'page' : undefined} aria-label={label}>
                <Icon size={17} stroke={1.8} aria-hidden="true" /><span>{label}</span>
              </Link>
            ))}
          </nav>
          <div className="top-user">
            {me && <span className="me"><strong>{me.name}</strong> · {me.roleLabel}</span>}
            <form method="post" action="/api/logout"><button type="submit" className="logout" aria-label="Abmelden"><IconLogout size={16} stroke={1.8} aria-hidden="true" /><span>Abmelden</span></button></form>
          </div>
        </div>
      </header>
      <main className={hero ? 'main main-hero' : 'main'}><div className="wrap">{children}</div></main>
      <footer className="foot-note">Interne Demo · Fiktive Daten · ZHAW CAS</footer>
    </div>
  );
}
