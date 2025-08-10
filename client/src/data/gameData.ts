export interface Game {
  image: string;
  name: string;
  provider: string;
  href: string;
}

export const featuredGames: Game[] = [
  {
    image: "https://luckmedia.link/pas_barbarossa_doublemax/thumb_3_4_custom.webp",
    name: "Barbarossa",
    provider: "Peter & Sons",
    href: "/slot/peter-sons-barbarossa-doublemax"
  },
  {
    image: "https://luckmedia.link/nlc_the_rave/thumb_3_4_custom.webp",
    name: "The Rave",
    provider: "Nolimit City",
    href: "/slot/nolimit-city-the-rave"
  },
  {
    image: "https://luckmedia.link/nlc_walk_of_shame/thumb_3_4_custom.webp",
    name: "Walk of Shame",
    provider: "Nolimit City",
    href: "/slot/nolimit-city-walk-of-shame"
  },
  {
    image: "https://luckmedia.link/aux_cherry_pop/thumb_3_4_custom.webp",
    name: "Cherry Pop",
    provider: "AvatarUX",
    href: "/slot/avatarux-cherry-pop"
  },
  {
    image: "https://luckmedia.link/nlc_dj_psycho/thumb_3_4_custom.webp",
    name: "DJ Psycho",
    provider: "Nolimit City",
    href: "/slot/nolimit-city-dj-psycho"
  },
  {
    image: "https://luckmedia.link/bab_hit_the_crown_hold_and_spin/thumb_3_4_custom.webp",
    name: "Hit the Crown Hold and Spin",
    provider: "Barbara Bang",
    href: "/slot/barbara-bang-hit-the-crown-hold-and-spin"
  }
];

export const crazyBetRushGames: Game[] = [
  {
    image: "https://luckmedia.link/pgp_sweet_bonanza_super_scatter/thumb_3_4_custom.webp",
    name: "Sweet Bonanza Super Scatter",
    provider: "Pragmatic Play",
    href: "/slot/pragmatic-play-sweet-bonanza-super-scatter"
  },
  {
    image: "https://luckmedia.link/pgp_waves_of_poseidon/thumb_3_4_custom.webp",
    name: "Waves of Poseidon",
    provider: "Pragmatic Play",
    href: "/slot/pragmatic-play-waves-of-poseidon"
  },
  {
    image: "https://luckmedia.link/pgp_big_bass_bonanza_1000/thumb_3_4_custom.webp",
    name: "Big Bass Bonanza 1000",
    provider: "Pragmatic Play",
    href: "/slot/pragmatic-play-big-bass-bonanza-1000"
  },
  {
    image: "https://luckmedia.link/pgp_gates_of_olympus_super_scatter/thumb_3_4_custom.webp",
    name: "Gates of Olympus Super Scatter",
    provider: "Pragmatic Play",
    href: "/slot/pragmatic-play-gates-of-olympus-super-scatter"
  },
  {
    image: "https://luckmedia.link/pgp_gates_of_hades/thumb_3_4_custom.webp",
    name: "Gates of Hades",
    provider: "Pragmatic Play",
    href: "/slot/pragmatic-play-gates-of-hades"
  }
];

export const originalsGames: Game[] = [
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/games/cb_originals_crash/thumb_3_2.png",
    name: "Freedom Crash",
    provider: "FreedomSlots Originals",
    href: "/slot/freedomslots-originals-crash"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/games/cb_originals_dragonstower/thumb_3_2.png",
    name: "Freedom Tower",
    provider: "FreedomSlots Originals",
    href: "/slot/freedomslots-originals-dragonstower"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/games/cb_originals_blackjack/thumb_3_2.png",
    name: "Premium Blackjack",
    provider: "FreedomSlots Originals",
    href: "/slot/freedomslots-originals-blackjack"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/games/cb_originals_dice/thumb_3_2.png",
    name: "Golden Dice",
    provider: "FreedomSlots Originals",
    href: "/slot/freedomslots-originals-dice"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/games/cb_originals_mines/thumb_3_2.png",
    name: "Freedom Mines",
    provider: "FreedomSlots Originals",
    href: "/slot/freedomslots-originals-mines"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/games/cb_originals_plinko/thumb_3_2.png",
    name: "Premium Plinko",
    provider: "FreedomSlots Originals",
    href: "/slot/freedomslots-originals-plinko"
  }
];

export interface SportCategory {
  image: string;
  name: string;
  href: string;
}

export const sportsbookCategories: SportCategory[] = [
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/sports/thumbnails/basketball.png?format=webp",
    name: "Basketball",
    href: "/sports?bt-path=%2Fbasketball-2"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/sports/thumbnails/football.png?format=webp",
    name: "Football",
    href: "/sports?bt-path=%2Fsoccer-1"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/sports/thumbnails/cricket.png?format=webp",
    name: "Cricket",
    href: "/sports?bt-path=%2Fcricket-21"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/sports/thumbnails/baseball.png?format=webp",
    name: "Baseball",
    href: "/sports?bt-path=%2Fbaseball-3"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/sports/thumbnails/esport.png?format=webp",
    name: "Esports",
    href: "/sports?bt-path=%2Fe_sport%2F300"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/sports/thumbnails/american-football.png?format=webp",
    name: "American Football",
    href: "/sports?bt-path=%2Famerican-football-16"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/sports/thumbnails/ice-hockey.png?format=webp",
    name: "Ice Hockey",
    href: "/sports?bt-path=%2Fice-hockey-4"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/sports/thumbnails/tennis.png?format=webp",
    name: "Tennis",
    href: "/sports?bt-path=%2Ftennis-5"
  },
  {
    image: "https://d1gajbvbwl5zrx.cloudfront.net/images/sports/thumbnails/motorsport.png?format=webp",
    name: "Motorsport",
    href: "/sports?bt-path=%2Fformula-1-40"
  }
];
