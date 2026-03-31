import type { RankTierConfig } from "../../../src/shared/types/multiplayer.ts";

export const RANK_TIER_CONFIG: RankTierConfig[] = [
  {
    tier: "warrior",
    minPoints: 0,
    maxPoints: 299,
    promotionChallengeRequired: false,
    demotionGracePoints: 0,
  },
  {
    tier: "master",
    minPoints: 300,
    maxPoints: 599,
    promotionChallengeRequired: true,
    demotionGracePoints: 30,
  },
  {
    tier: "grandmaster",
    minPoints: 600,
    maxPoints: 999,
    promotionChallengeRequired: true,
    demotionGracePoints: 40,
  },
  {
    tier: "epic",
    minPoints: 1000,
    maxPoints: 1499,
    promotionChallengeRequired: true,
    demotionGracePoints: 50,
  },
  {
    tier: "legend",
    minPoints: 1500,
    maxPoints: 2099,
    promotionChallengeRequired: true,
    demotionGracePoints: 60,
  },
  {
    tier: "mythic",
    minPoints: 2100,
    maxPoints: null,
    promotionChallengeRequired: false,
    demotionGracePoints: 80,
  },
];
