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
    <section className="py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <img src={icon} alt={title} className="w-8 h-8" />
            <h2 className="text-2xl font-bold">{title}</h2>
          </div>
          <a href={viewAllLink} className="text-accent-orange hover:text-orange-400 transition-colors">
            View all
          </a>
        </div>
        
        <div className="game-grid flex space-x-4 overflow-x-auto pb-4">
          {games.map((game, index) => (
            <div 
              key={index}
              className="flex-shrink-0 w-48 bg-dark-secondary rounded-xl overflow-hidden hover:scale-105 transition-transform cursor-pointer group"
            >
              <a href={game.href}>
                <div className={`${aspectRatio} relative`}>
                  <img 
                    src={game.image} 
                    alt={game.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all"></div>
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-sm text-white line-clamp-2">{game.name}</h3>
                  <p className="text-xs text-gray-400">{game.provider}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
