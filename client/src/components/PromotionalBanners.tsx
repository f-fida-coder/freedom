export default function PromotionalBanners() {
  const banners = [
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/greek-holiday.jpg?format=webp",
      alt: "Greek Holiday Promotion",
      link: "/policies/greek-getaway-terms"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/bdaycelebrations.jpg?format=webp",
      alt: "Birthday Celebrations",
      link: "https://t.me/crazybet"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/double-bonus-deposit.jpg?format=webp",
      alt: "Double Bonus Deposit",
      link: "/policies/crazyyear-bonus-terms"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/free-100-eur-sports.jpg?format=webp",
      alt: "Sports Bonus",
      link: "/policies/welcome-bonus-sport"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/play-cash-crypto.jpg?format=webp",
      alt: "Play Cash Crypto",
      link: "#"
    },
    {
      image: "https://d1gajbvbwl5zrx.cloudfront.net/images/banners/casino/desktop/en/welcome-deposit-bonus.jpg?format=webp",
      alt: "Welcome Deposit Bonus",
      link: "#"
    }
  ];

  return (
    <section className="py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="banner-carousel flex space-x-4 overflow-x-auto pb-4">
          {banners.map((banner, index) => (
            <div 
              key={index}
              className="flex-shrink-0 w-96 h-48 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"
            >
              <a href={banner.link}>
                <img 
                  src={banner.image} 
                  alt={banner.alt} 
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
