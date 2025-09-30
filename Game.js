export default class Game extends Phaser.Scene{constructor(){super('Game');}
create(){this.add.rectangle(0,0,this.scale.width,this.scale.height,0x34495e).setOrigin(0);
this.player=this.physics.add.sprite(this.scale.width/2,this.scale.height/2,'player').setDisplaySize(40,40);
this.enemies=this.physics.add.group({key:'enemy',repeat:2,setXY:{x:100,y:100,stepX:150}});
this.powerups=this.physics.add.group({key:'powerup',repeat:2,setXY:{x:150,y:200,stepX:200}});
this.bgm=this.sound.add('bgm',{loop:true,volume:0.5});this.bgm.play();
this.powerupSound=this.sound.add('powerup_sound');
this.joystick=this.plugins.get('rexVirtualJoystick').add(this,{x:100,y:this.scale.height-100,radius:50,base:this.add.circle(0,0,50,0x888888,0.3),thumb:this.add.circle(0,0,25,0xcccccc,0.8),dir:'8dir',forceMin:16});
this.physics.add.overlap(this.player,this.powerups,this.collectPowerUp,null,this);
},update(){const cursors=this.joystick.createCursorKeys();const speed=200;this.player.setVelocity(0);
if(cursors.left.isDown) this.player.setVelocityX(-speed);
if(cursors.right.isDown) this.player.setVelocityX(speed);
if(cursors.up.isDown) this.player.setVelocityY(-speed);
if(cursors.down.isDown) this.player.setVelocityY(speed);
},collectPowerUp(player,p){p.disableBody(true,true);this.powerupSound.play();}}