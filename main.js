import Preload from './Preload.js';
import Game from './Game.js';
const config={type:Phaser.AUTO,width:window.innerWidth,height:window.innerHeight,scale:{mode:Phaser.Scale.RESIZE,autoCenter:Phaser.Scale.CENTER_BOTH},physics:{default:'arcade',arcade:{gravity:{y:0},debug:false}},plugins:{global:[{key:'rexVirtualJoystick',plugin:window.rexvirtualjoystickplugin,start:true}]},scene:[Preload,Game],input:{activePointers:1},backgroundColor:'#2c3e50'};
window.addEventListener('load',()=>new Phaser.Game(config));