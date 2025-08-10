export default function Footer() {
  const socialLinks = [
    { icon: "fab fa-twitter", href: "#", label: "Twitter" },
    { icon: "fab fa-telegram", href: "#", label: "Telegram" },
    { icon: "fab fa-discord", href: "#", label: "Discord" }
  ];

  const casinoLinks = [
    { label: "Live Casino", href: "/live-casino" },
    { label: "Slots", href: "/slots" },
    { label: "Table Games", href: "/table-games" },
    { label: "Originals", href: "/originals" }
  ];

  const sportsLinks = [
    { label: "Football", href: "/sports/football" },
    { label: "Basketball", href: "/sports/basketball" },
    { label: "Tennis", href: "/sports/tennis" },
    { label: "Esports", href: "/sports/esports" }
  ];

  const supportLinks = [
    { label: "Help Center", href: "/help" },
    { label: "Responsible Gaming", href: "/responsible-gaming" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" }
  ];

  return (
    <footer className="bg-dark-secondary border-t border-gray-800 py-12 px-4 lg:ml-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-accent-orange">Crazy</span>
              <span className="text-white">Bet</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              The ultimate online casino and sportsbook experience. Play responsibly.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <i className={`${social.icon} text-xl`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Casino</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {casinoLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Sports</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {sportsLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 CrazyBet. All rights reserved. | 18+ | Play Responsibly</p>
        </div>
      </div>
    </footer>
  );
}
