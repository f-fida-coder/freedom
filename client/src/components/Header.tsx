import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import LanguageSelector from "./LanguageSelector";

export default function Header() {
  const { isAuthenticated, user, isLoading } = useAuth();

  return (
    <header className="bg-dark-secondary border-b border-gray-800 sticky top-0 z-50 backdrop-blur-premium animate-fade-in">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4 animate-scale-in">
            <div className="text-2xl font-bold">
              <span className="text-accent-orange animate-glow">Freedom</span>
              <span className="text-white">Slots</span>
            </div>
            <div className="text-xs text-accent-gold font-medium animate-float">PREMIUM</div>
          </div>

          {/* Main Navigation */}
          <nav className="hidden md:flex items-center space-x-8 animate-slide-up">
            <a href="/" className="text-white hover:text-accent-orange transition-all duration-300 hover:scale-105">Home</a>
            <a href="/casino" className="text-gray-300 hover:text-accent-orange transition-all duration-300 hover:scale-105">Casino</a>
            <a href="/sports" className="text-gray-300 hover:text-accent-orange transition-all duration-300 hover:scale-105">Sports</a>
            <a href="/live-casino" className="text-gray-300 hover:text-accent-orange transition-all duration-300 hover:scale-105">Live Casino</a>
            <a href="/promotions" className="text-gray-300 hover:text-accent-orange transition-all duration-300 hover:scale-105">Promotions</a>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4 animate-fade-in">
            {!isLoading && (
              <div className="hidden md:flex items-center space-x-2">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-gray-300">Welcome, {user?.firstName || user?.email}</span>
                    </div>
                    <Button 
                      onClick={() => window.location.href = '/api/logout'}
                      className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      onClick={() => window.location.href = '/api/login'}
                      className="bg-accent-blue hover:bg-blue-600 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      Login
                    </Button>
                    <Button 
                      onClick={() => window.location.href = '/api/login'}
                      className="gradient-border bg-accent-orange hover:bg-orange-600 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl"
                    >
                      Sign Up
                    </Button>
                  </>
                )}
              </div>
            )}
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-300">Live Support</span>
              <LanguageSelector />
            </div>
            <button className="md:hidden text-white hover:scale-110 transition-transform">
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
