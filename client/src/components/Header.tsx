import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-dark-secondary border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold">
              <span className="text-accent-orange">Crazy</span>
              <span className="text-white">Bet</span>
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-white hover:text-accent-orange transition-colors">Home</a>
            <a href="/casino" className="text-gray-300 hover:text-accent-orange transition-colors">Casino</a>
            <a href="/sports" className="text-gray-300 hover:text-accent-orange transition-colors">Sports</a>
            <a href="/live-casino" className="text-gray-300 hover:text-accent-orange transition-colors">Live Casino</a>
            <a href="/promotions" className="text-gray-300 hover:text-accent-orange transition-colors">Promotions</a>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2">
              <Button className="bg-accent-blue hover:bg-blue-600 px-4 py-2 rounded-lg font-medium transition-colors">
                Login
              </Button>
              <Button className="bg-accent-orange hover:bg-orange-600 px-4 py-2 rounded-lg font-medium transition-colors">
                Sign Up
              </Button>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-300">Live Support</span>
              <div className="bg-dark-tertiary px-2 py-1 rounded">English</div>
            </div>
            <button className="md:hidden text-white">
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
