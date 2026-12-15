// main.js — boot Double Take; ?shot=<name> poses a real state for screenshots.
import { Game } from './game.js';

const game = new Game();
const shot = new URLSearchParams(location.search).get('shot');
if (shot) game.pose(shot);
