export default function Footer() {
  const socialLinks = [
    { icon: "fab fa-twitter", href: "#", label: "Twitter" },
    { icon: "fab fa-telegram", href: "#", label: "Telegram" },
    { icon: "fab fa-discord", href: "#", label: "Discord" },
    { icon: "fab fa-instagram", href: "#", label: "Instagram" }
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

  const paymentMethods = [
    { name: "Visa", icon: "fab fa-cc-visa" },
    { name: "Mastercard", icon: "fab fa-cc-mastercard" },
    { name: "PayPal", icon: "fab fa-cc-paypal" },
    { name: "Apple Pay", icon: "fab fa-cc-apple-pay" },
    { name: "Bitcoin", icon: "fab fa-bitcoin" },
    { name: "Ethereum", icon: "fab fa-ethereum" }
  ];

  return (
    <footer className="bg-dark-secondary border-t border-gray-800 py-12 px-4 lg:ml-20 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <div className="text-2xl font-bold mb-4 animate-scale-in">
              <span className="text-accent-orange">Freedom</span>
              <span className="text-white">Slots</span>
              <span className="text-accent-gold text-xs ml-2 animate-float">PREMIUM</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              The ultimate premium online casino and sportsbook experience. Play responsibly and enjoy the freedom of choice.
            </p>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className="text-gray-400 hover:text-accent-orange transition-all duration-300 hover:scale-125"
                  aria-label={social.label}
                >
                  <i className={`${social.icon} text-xl`}></i>
                </a>
              ))}
            </div>
            
            {/* Payment Methods */}
            <div className="animate-slide-up">
              <h4 className="font-semibold mb-3 text-accent-gold">Payment Methods</h4>
              <div className="grid grid-cols-3 gap-3">
                {paymentMethods.map((method, index) => (
                  <div 
                    key={index}
                    className="bg-dark-tertiary rounded-lg p-3 flex items-center justify-center hover:bg-accent-orange hover:scale-105 transition-all duration-300 cursor-pointer"
                  >
                    <i className={`${method.icon} text-2xl text-white`}></i>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="font-semibold mb-4 text-accent-gold">Casino</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {casinoLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-accent-orange transition-all duration-300 hover:translate-x-2">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="font-semibold mb-4 text-accent-gold">Sports</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {sportsLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-accent-orange transition-all duration-300 hover:translate-x-2">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="font-semibold mb-4 text-accent-gold">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-accent-orange transition-all duration-300 hover:translate-x-2">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400 animate-fade-in">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p>&copy; 2025 FreedomSlots. All rights reserved. | 18+ | Play Responsibly</p>
            <p className="mt-2 md:mt-0 text-accent-gold">© Developed by F-Fida</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
