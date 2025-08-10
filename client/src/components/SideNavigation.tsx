export default function SideNavigation() {
  const casinoItems = [
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/house.webp", label: "Home", href: "/" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/minigames.webp", label: "Originals", href: "/originals" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/crown.webp", label: "Most Played", href: "/most-played" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/live-casino.webp", label: "Live Casino", href: "/live-casino" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/slots.webp", label: "Slots", href: "/slots" },
  ];

  const sportsItems = [
    { icon: "fas fa-vote-yea", label: "My Bets", href: "/my-bets" },
    { icon: "fas fa-basketball-ball", label: "Basketball", href: "/sports/basketball" },
    { icon: "fas fa-futbol", label: "Football", href: "/sports/football" },
  ];

  return (
    <div className="fixed left-0 top-16 bottom-0 w-20 bg-dark-secondary border-r border-gray-800 z-40 hidden lg:block">
      <div className="flex flex-col items-center py-6 space-y-6">
        {casinoItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center space-y-2 cursor-pointer group">
            <div className="w-12 h-12 bg-dark-tertiary rounded-lg flex items-center justify-center group-hover:bg-accent-orange transition-colors">
              <img src={item.icon} alt={item.label} className="w-6 h-6" />
            </div>
            <span className="text-xs text-gray-400 group-hover:text-white">{item.label}</span>
          </div>
        ))}

        {/* Divider */}
        <div className="w-full h-px bg-gray-700 my-4"></div>
        
        {sportsItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center space-y-2 cursor-pointer group">
            <div className="w-12 h-12 bg-dark-tertiary rounded-lg flex items-center justify-center group-hover:bg-accent-blue transition-colors">
              <i className={`${item.icon} text-white text-lg`}></i>
            </div>
            <span className="text-xs text-gray-400 group-hover:text-white">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
