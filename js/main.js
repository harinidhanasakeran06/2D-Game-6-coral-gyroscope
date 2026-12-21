import { Game } from './systems/game.js';
import { UI } from './systems/ui.js';
import { Renderer } from './systems/renderer.js';
import { Input } from './systems/input.js';
import { AudioManager } from './systems/audio.js';
import { SaveManager } from './systems/save.js';

const canvas=document.getElementById('gameCanvas');
const game=new Game();
const ui=new UI(game);
const renderer=new Renderer(canvas,game);
const input=new Input(game,ui,canvas);
const audio=new AudioManager();
const save=new SaveManager();
ui.setAudio(audio);
ui.setSave(save);
let last=performance.now();
function loop(now){const dt=Math.min((now-last)/1000,.04);last=now;game.update(dt);renderer.draw();ui.update();requestAnimationFrame(loop);}
requestAnimationFrame(loop);
