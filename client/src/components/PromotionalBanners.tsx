export default function PromotionalBanners() {
  const banners = [
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/greek-holiday.jpg?format=webp",
      alt: "Premium Holiday Promotion",
      link: "/policies/premium-getaway-terms"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/bdaycelebrations.jpg?format=webp",
      alt: "VIP Celebrations",
      link: "https://t.me/freedomslots"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/double-bonus-deposit.jpg?format=webp",
      alt: "Premium Double Bonus",
      link: "/policies/premium-bonus-terms"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/free-100-eur-sports.jpg?format=webp",
      alt: "Premium Sports Bonus",
      link: "/policies/welcome-bonus-sport"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/play-cash-crypto.jpg?format=webp",
      alt: "Crypto Premium",
      link: "#"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/welcome-deposit-bonus.jpg?format=webp",
      alt: "Premium Welcome Bonus",
      link: "#"
    }
  ];

  return (
    <section className="py-6 px-4 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <div className="banner-carousel flex space-x-4 overflow-x-auto pb-4">
          {banners.map((banner, index) => (
            <div 
              key={index}
              className="flex-shrink-0 w-96 h-48 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-slide-up gradient-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <a href={banner.link}>
                <img 
                  src={banner.image} 
                  alt={banner.alt} 
                  className="w-full h-full object-cover hover:brightness-110 transition-all duration-300"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
