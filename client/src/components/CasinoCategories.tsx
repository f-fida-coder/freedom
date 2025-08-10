export default function CasinoCategories() {
  const categories = [
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/minigames.webp", label: "Originals", href: "/categories/originals" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/crown.webp", label: "Most Played", href: "/categories/most-played" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/live-casino.webp", label: "Live Casino", href: "/categories/live-casino" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/slots.webp", label: "Slots", href: "/categories/slots" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/minigames.webp", label: "Mini Games", href: "/categories/mini-games" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/new.webp", label: "New Releases", href: "/categories/new-releases" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/game-show.webp", label: "Game Show", href: "/categories/game-show" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/table-games.webp", label: "Table Games", href: "/categories/table-games" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/bonus-buy.webp", label: "Bonus Buy", href: "/categories/bonus-buy" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/blackjack.webp", label: "Blackjack", href: "/categories/blackjack" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/roulette.webp", label: "Roulette", href: "/categories/roulette" },
    { icon: "https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/baccarat.webp", label: "Baccarat", href: "/categories/baccarat" }
  ];

  return (
    <section className="py-6 px-4 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 animate-slide-up text-accent-gold">
          Premium Casino Games
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="gradient-border bg-dark-secondary rounded-xl p-4 hover:bg-dark-tertiary transition-all duration-300 cursor-pointer group animate-scale-in hover:scale-105 hover:shadow-xl"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <a href={category.href} className="flex flex-col items-center space-y-2">
                <img 
                  src={category.icon} 
                  alt={category.label} 
                  className="w-12 h-12 group-hover:scale-125 transition-all duration-300 filter group-hover:brightness-125"
                />
                <span className="text-sm font-medium text-center group-hover:text-accent-orange transition-colors duration-300">{category.label}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
