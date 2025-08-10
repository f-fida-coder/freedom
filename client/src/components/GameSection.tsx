interface Game {
  image: string;
  name: string;
  provider: string;
  href: string;
}

interface GameSectionProps {
  title: string;
  icon: string;
  games: Game[];
  viewAllLink: string;
  aspectRatio?: string;
}

export default function GameSection({ title, icon, games, viewAllLink, aspectRatio = "aspect-[3/4]" }: GameSectionProps) {
  return (
    <section className="py-6 px-4 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6 animate-slide-up">
          <div className="flex items-center space-x-3">
            <img src={icon} alt={title} className="w-8 h-8 animate-float" />
            <h2 className="text-2xl font-bold text-accent-gold">{title}</h2>
          </div>
          <a href={viewAllLink} className="text-accent-orange hover:text-orange-400 transition-all duration-300 hover:scale-105 hover:underline">
            View all
          </a>
        </div>
        
        <div className="game-grid flex space-x-4 overflow-x-auto pb-4">
          {games.map((game, index) => (
            <div 
              key={index}
              className="flex-shrink-0 w-48 gradient-border bg-dark-secondary rounded-xl overflow-hidden hover:scale-105 transition-all duration-500 cursor-pointer group animate-scale-in hover:shadow-2xl"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <a href={game.href}>
                <div className={`${aspectRatio} relative overflow-hidden`}>
                  <img 
                    src={game.image} 
                    alt={game.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                  <div className="absolute top-2 right-2 bg-accent-gold text-black text-xs px-2 py-1 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    PLAY
                  </div>
                </div>
                <div className="p-3 bg-gradient-to-r from-dark-secondary to-dark-tertiary">
                  <h3 className="font-medium text-sm text-white line-clamp-2 group-hover:text-accent-orange transition-colors duration-300">{game.name}</h3>
                  <p className="text-xs text-gray-400 group-hover:text-accent-gold transition-colors duration-300">{game.provider}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
