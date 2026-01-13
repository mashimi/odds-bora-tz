
import { Match, MatchStatus, Tip, NewsItem } from './types';

export const MOCK_MATCHES: Match[] = [
  {
    id: '1',
    league: 'NBC Premier League - Tanzania',
    leagueLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeUcxDJiAAUfMVVGsN4UqAFUJThuwglGxZj9V21c04fqKwX0mXLIR4i5oTBNEy3nckwLj7vLm6faZjmbQgO2lvXLi7M58g2DMpE4Hh3Rr3Q2_SPNeZM73WGZB1jgrKpCyhpFqCgFaO8_eW7v-K_LkzlFvrNEh0KxFWsgLuJJry1sxbkShnmfKcW37K6u6ZIiXOOc8Xrn68iJABnsz-PKvB1kFKNMrNV4UaRubBHLeq6hpSz0CB1p9zJOcZdb7e6WwM0JKdLYHxwZo',
    status: MatchStatus.LIVE,
    minute: '72',
    time: 'Leo, 19:00 EAT',
    homeTeam: {
      name: 'Young Africans',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp8Goltqc9q5q93ODtNv3QJW7GHzjEZOLGdB_YHuHc68jzSXP7BiYCM6juFO5ar6ybaFuKnX6aAdI0jOkiTs3HBcIXeD7Carn7ouNgRU2oYoubCIRishvYrbUdfgNyHhB2TfFZrCpo1n_49I8mXET0WaWRscBnjGrW69xVauchhufXkB6p3RsjVz4t7gTrJdyOz_ijDN8P9KdnmHXiYb6pi_BVBGyb5GavbykKIFLA7DakR7m3douDACyWaNILx9TaXUVG_alRV60'
    },
    awayTeam: {
      name: 'Simba SC',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALJKCa9_AtBAiMR7kgoGrXxsXEY1m0G3_U8IQzu4ukp6nwO8TZli3MNjqJFUpmE29QfR8aFdTA5dQ7BqJw-DTxYmrbabedl46AEjcEhlCGycK79msXznFiZZDZBfqhwmDzbdDCujOGrykoIAc9UNO-vDxl5lr-s1MTKCwbVG8jc0kEUDqVHXvRkoUhjwr5t2OSLjgpG_NoWlN38p3Lfp57gKTUNun3WnbqTmmjDWUaw8CKvr0xTTKcU2UaxU3JJOjKmWLaSADaPbQ'
    },
    score: { home: 2, away: 1 },
    bookmakers: [
      { name: 'Premier Bet', shortName: 'PB', odds: { home: 1.45, draw: 3.20, away: 5.80 }, features: ['Malipo ya Haraka'] },
      { name: 'SportPesa', shortName: 'SP', odds: { home: 1.42, draw: 3.35, away: 6.10 }, isBest: true },
      { name: 'Betika', shortName: 'BK', odds: { home: 1.40, draw: 3.15, away: 5.90 } }
    ]
  },
  {
    id: '2',
    league: 'NBC Premier League',
    status: MatchStatus.UPCOMING,
    time: 'Leo, 19:00',
    homeTeam: {
      name: 'Azam FC',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRAXQGx-MdWhkbnvdN57uVccZFh3ZZXHz7ktABY3Z5bk2qRX7CQDlMI4Uu4-4jrJ8su6BnBWOBB9Y_5aiIx8endLXOA7ogn86Di8wbnR-isrJ1HAjyYlVNoyE5_6XZvmRdX2TCGxnaZ3oxOxoKBEmruFXTW2m92DhFPXWQL7YuBpPSxv7_m2LV3kYcl3KKrG9VwaBDjHyyOruqeJ03EJw1Pwca8QCjYM932IsJm44ajan7lvFI5rzghdhZrHZ7TMKZtkgp8Rr0Ark'
    },
    awayTeam: {
      name: 'Singida FG',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgY3UlCVlXupsmerbAZHNI5t4qtKe04mP7RtHYkpzqUpmCT2sUkGkankntLDotruBmNBJBKjJZMXAX6AEppSGGZBNKlm9Bv5UG_3SamMoqn_iVhfP3zA2G3wUMOQdX0Ng1IkcOyV-Ii8C8h030RSvo5qj9eGWWD6hwEQ7YKOd4ROcEXYccxloTp-qTHMTbQpr9HV1dvfXlTGlbFGYFGalF--xbjcZAm6-HYySsp3YmAVzgLF7w9MW0alQEiq6H9u8ec-j39-4seTk'
    },
    bookmakers: [
      { name: 'M-Bet', shortName: 'MB', odds: { home: 1.85, draw: 3.10, away: 4.20 } },
      { name: 'Premier Bet', shortName: 'PB', odds: { home: 1.90, draw: 3.05, away: 5.40 }, isBest: true }
    ]
  },
  {
    id: '3',
    league: 'English Premier League',
    status: MatchStatus.UPCOMING,
    time: 'Jumamosi, 14:30',
    homeTeam: {
      name: 'Man City',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKbqXsXc6dYqJMtY-kXOkq7ccqcYH0-cdXK_iyolGvErjl7TXSoVlLH0bDCFe8X8Wj0Kd8adjIdfbbQSoUaCaQU3bCLJ7WHQM0aNrXVboCW5PeJTJulr2WUUmscydf5HVDcQbJ56R3fRewhwDd11kX_1Tji6nHWERvTBwpLXbFFiPbsSd4o9DmAg3lSaF9VnSRJ6R6Ky8hYkKJZhQoLn4o5Wwp9jNCXL1tbzZgFlLTFlPhldf78xHDDlWGI3JYH0QhXtcEno1kHRU'
    },
    awayTeam: {
      name: 'Arsenal',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvg40SJrUfXBrNrauQcIQ95h3w_Q3mEJoa5B6P40Sg0i-h-Fx8le8skh35hiU4jW0Hi8mxyqcNzGOumIKObu8zOlE819MLfMOY5tL4VEZQhYcmcO6W9BuRqUYhVxU9xQTL2Bf5E6Am0YcpEUuHcIJy6sLoPdbgYTP4IRocIptnhhJx3t8X_6HVEdYuJ_TCdnzuP8aTCTey9Qe9qXF1u8HZKFyTGF_zEjw1NkCrE4b-xG0XCSgpUbcO71bMUR9rGDALDc4xmIiZJmI'
    },
    bookmakers: [
      { name: 'Betika', shortName: 'BK', odds: { home: 1.92, draw: 3.80, away: 4.05 } }
    ]
  }
];

export const MOCK_TIPS: Tip[] = [
  {
    id: 't1',
    tipster: {
      name: 'Juma_Bet',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAokEY0BuxdO9TjW8Krb5bvhBUxnNe2X4E_BK7kZSvR8XGQOE6wAeYbjWxyanWyb9n8lD58nhm4W4Jm1Kvre0ijzT5GdXatcVwSBE_RsRTH9uMQ5Ir6OcD6N3gZYvLWa2F7a8nLyVLsOcClEMWJww7L-kRgX7jgm1dvIYnHy6MGBYBx2hB9vsN7bbDcOXlYu-TsdEQyv4J1Ekglmy7mY_cTpbfAT9Kh2si3r9Sd4BFh7R_Mgo8T3YRSmAy4JT1VvdMIPuBbCylTL1Q',
      isPro: true,
      isVerified: true,
      winRate: '92%'
    },
    match: {
      home: 'Simba SC',
      away: 'Yanga SC',
      league: 'Tanzania Premier League',
      status: "Live 65'"
    },
    recommendation: 'Simba SC to Win',
    odds: 2.15,
    justification: 'Simba are playing with high intensity at home. Their recent forms against Yanga have been solid, and the new winger is in top shape.',
    likes: 42,
    comments: 12
  },
  {
    id: 't2',
    tipster: {
      name: 'Sarah_TZ',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQQYUjae-cpcAUDC39rIUTaNnFYU7JUFexER7kBDeDY5ob3-8szK0GyNuZ-JlmsfoFbC8-ztIJwSFtoq_UPdHlSI7RIJAZLNA1S77CEcQ1lRFi8gEKmtY9QyFKUI2vhF0vJFC9lZQ1ZD03PYk3Ck0lA01Qakgs9-xzJDt6pqJLUw4FJIZjk8AiKW41sIp6tVyQQp9NXLlpwT5aRZNelBjdilpylx1QPubN_NBIhc1xf6Ti_CfGEBnAcieUSHZhoFOe0t--Qk0o3nE',
      isPro: false,
      isVerified: false,
      winRate: '88%'
    },
    match: {
      home: 'Arsenal',
      away: 'Liverpool',
      league: 'English Premier League',
      status: 'Leo 18:30'
    },
    recommendation: 'Both Teams To Score',
    odds: 1.65,
    justification: 'Both teams have lethal attacking units and have been leaking goals recently. Expect a high-scoring game at the Emirates.',
    likes: 156,
    comments: 28
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'n1',
    category: 'HABARI KUU',
    title: 'Yanga SC yaendelea kuongoza ligi ya NBC baada ya ushindi mnono',
    time: 'Saa 1 iliyopita • NBC PL',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXfhPPmwk3jrFGu91qDZHdOwwAFzC4TcdMW32okfgZKQQA1uMTf_pBCgsBEtSwpi4ouFVedRR-u-qFXcgPO1a9UK6G5DVUBrLl9F45rbPSNzL3wn3Zjr38h1O3e4-W7-pZaty57bMpQ_aJXFWesQZALqAvD_ld0sZaOYEMFNfJcJWGnyW0qn0PK1zBituArOun4WSYRlC7PpRVULHsGVS6ANDwz6Pg0dDEiy4EBRDyCT60gySa5KKXTrDRcTcnd-j4S5pbhuE3tCY',
    isFeatured: true
  },
  {
    id: 'n2',
    category: 'TETESI ZA USAJILI',
    title: 'Simba SC yamsajili beki mpya kutoka nchini Congo kuziba pengo la ulinzi',
    time: 'Dakika 15 zilizopita',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvOY-MAoDEc0O1pUmZ-6RPbZr67EaiLwnaJ8z9_FdyA1ZHmWFhhmogAJ1VcJbDS49gdDci4Dt6F7bQkOZ8m8n2VTqtMSKn_umTttTK9v7kbOrtVQWBjPDRcTjeHixBPylXS8ktx6Zmhp-YS9g8KeYyd7dkUce_-ydg2RrdkE6CmDDLrOmcyZR6ootrrLXY-ry_crbdPyEioIq1Dk3wtF-NsSs2uN4Yb5FMc_kqIqS7WW_6lGmKNZLnJNWcrWl1R3J8-oNgLl8lhIY'
  },
  {
    id: 'n3',
    category: 'MAJERUHI',
    title: 'Pigo kwa Azam FC: Kiungo wao tegemeo kukaa nje ya uwanja kwa wiki nne',
    time: 'Dakika 45 zilizopita',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByyHAk-vspp_BXPd7jk9okJ8c3l5_utC7bPrzNwKT1zTHJV5z8UtO4DnOTVjO8A4BKSrtjRWTD1E3T8rvvDDc8cK1YxNaqaHITmfZ2YBQ5q2UHtV7HcO8f2ja7eK0bMSuExDHxKFVwCcJSKaAEhsuCu1iPLcyLy9rUgFG3O2s1A7Yqv4iL8dZDq1b18YxPUtUEFo6xCaJ9ws-rmH9yByeKF_eegTI39aI9O6XsqCs9p2cvE8mm661kYI1RtYlOsYYxw6Prm5AwYHY'
  }
];
