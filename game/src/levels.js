// levels.js — the campaign: six scenes, rising difference counts, shrinking clocks.
import { seaside } from './scenes/seaside.js';
import { kitchen } from './scenes/kitchen.js';
import { garden } from './scenes/garden.js';
import { cabin } from './scenes/cabin.js';
import { rooftops } from './scenes/rooftops.js';
import { aquarium } from './scenes/aquarium.js';

export const LEVELS = [seaside, kitchen, garden, cabin, rooftops, aquarium];

export const RULES = {
  mistakesAllowed: 3,
  hintsPerLevel: 3,
  pointsPerFind: 100,
  comboBonus: 20,
  wrongPenalty: 30,
  hintCost: 50,
  timeBonusPerSecond: 5,
};
