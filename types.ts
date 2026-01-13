
export enum MatchStatus {
  LIVE = 'LIVE',
  UPCOMING = 'UPCOMING',
  FINISHED = 'FINISHED'
}

export interface Team {
  name: string;
  logo: string;
}

export interface Odds {
  home: number;
  draw: number;
  away: number;
}

export interface BookmakerOdds {
  name: string;
  shortName: string;
  odds: Odds;
  isBest?: boolean;
  features?: string[];
  logo?: string;
}

export interface Match {
  id: string;
  league: string;
  leagueLogo?: string;
  homeTeam: Team;
  awayTeam: Team;
  status: MatchStatus;
  time: string;
  minute?: string;
  score?: { home: number; away: number };
  bookmakers: BookmakerOdds[];
}

export interface Tip {
  id: string;
  tipster: {
    name: string;
    avatar: string;
    isPro: boolean;
    isVerified: boolean;
    winRate: string;
  };
  match: {
    home: string;
    away: string;
    league: string;
    status: string;
  };
  recommendation: string;
  odds: number;
  justification: string;
  likes: number;
  comments: number;
}

export interface NewsItem {
  id: string;
  category: string;
  title: string;
  time: string;
  image: string;
  isFeatured?: boolean;
}
