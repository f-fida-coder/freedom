import Header from "@/components/Header";
import SideNavigation from "@/components/SideNavigation";
import PromotionalBanners from "@/components/PromotionalBanners";
import CasinoCategories from "@/components/CasinoCategories";
import GameSection from "@/components/GameSection";
import Footer from "@/components/Footer";
import { featuredGames, crazyBetRushGames, originalsGames, sportsbookCategories } from "@/data/gameData";

export default function Home() {
  return (
    <div className="bg-dark-primary text-white font-inter overflow-x-hidden">
      <Header />
      <SideNavigation />
      
      <main className="lg:ml-20 min-h-screen">
        <PromotionalBanners />
        <CasinoCategories />
        
        <GameSection 
          title="Featured" 
          icon="https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/slots.webp"
          games={featuredGames}
          viewAllLink="/categories/featured"
        />
        
        <GameSection 
          title="FreedomSlots Rush" 
          icon="https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/bonus-buy.webp"
          games={crazyBetRushGames}
          viewAllLink="/categories/freedomslots-rush"
        />

        <section className="py-6 px-4 animate-fade-in">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6 animate-slide-up">
              <h2 className="text-2xl font-bold text-accent-gold">
                Premium Sportsbook 
                <span className="bg-accent-green text-xs px-2 py-1 rounded ml-2 animate-glow">New</span>
              </h2>
              <a href="/sports" className="text-accent-orange hover:text-orange-400 transition-all duration-300 hover:scale-105">View all</a>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {sportsbookCategories.map((sport, index) => (
                <div 
                  key={index} 
                  className="gradient-border bg-dark-secondary rounded-xl p-4 hover:bg-dark-tertiary transition-all duration-300 cursor-pointer group animate-scale-in hover:scale-105 hover:shadow-xl"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col items-center space-y-3">
                    <img 
                      src={sport.image} 
                      alt={sport.name} 
                      className="w-16 h-16 group-hover:scale-125 transition-all duration-300 filter group-hover:brightness-125"
                    />
                    <div className="text-center">
                      <h3 className="font-medium text-white group-hover:text-accent-orange transition-colors duration-300">{sport.name}</h3>
                      <p className="text-xs text-gray-400 group-hover:text-accent-gold transition-colors duration-300">Premium Sports</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <GameSection 
          title="FreedomSlots Originals" 
          icon="https://d1gajbvbwl5zrx.cloudfront.net/images/categories/casino/minigames.webp"
          games={originalsGames}
          viewAllLink="/categories/originals"
          aspectRatio="aspect-[3/2]"
        />
      </main>

      <Footer />
    </div>
  );
}
