function loadImg(src) {
  const img = new Image();
  img.src = src;
  return img;
}

const bgImg = loadImg("./Sprites/General/Background.jpg");
const sunImg = loadImg("./Sprites/General/Sun.png");

const ShovelImg = loadImg("./Sprites/General/Shovel.png");
const IcePeaSeedImg = loadImg("./Sprites/Seeds/IcePeaSeed.png");
const PeaShooterSeedImg = loadImg("./Sprites/Seeds/PeaShooterSeed.png");
const SunFlowerSeedImg = loadImg("./Sprites/Seeds/SunFlowerSeed.png");
const WallNutSeedImg = loadImg("./Sprites/Seeds/WallNutSeed.png");

const PeaShootImg = loadImg("./Sprites/General/Pea.png");
const IcePeaShootImg = loadImg("./Sprites/General/IcePea.png");

const lawnmowerActivatedImg = loadImg(
  "./Sprites/General/lawnmowerActivated.gif",
);
const LawnmowerIdleImg = loadImg("./Sprites/General/lawnmowerIdle.gif");
const IcePeaImg = [];

for (let i = 0; i <= 31; i++) {
  IcePeaImg.push(
    loadImg(
      `./Sprites/IcePea/frame_${String(i).padStart(2, "0")}_delay-0.12s.gif`,
    ),
  );
}
const PeaShooterImg = [];

for (let i = 0; i <= 30; i++) {
  PeaShooterImg.push(
    loadImg(
      `./Sprites/PeaShooter/frame_${String(i).padStart(2, "0")}_delay-0.12s.gif`,
    ),
  );
}
const SunFlowerImg = [];

for (let i = 0; i <= 24; i++) {
  SunFlowerImg.push(
    loadImg(
      `./Sprites/SunFlower/frame_${String(i).padStart(2, "0")}_delay-0.06s.gif`,
    ),
  );
}
const WallNutImg = [];

for (let i = 0; i <= 32; i++) {
  WallNutImg.push(
    loadImg(
      `./Sprites/WallNut/frame_${String(i).padStart(2, "0")}_delay-0.12s.gif`,
    ),
  );
}
const ZombieImg = [];

for (let i = 0; i <= 33; i++) {
  ZombieImg.push(
    loadImg(
      `./Sprites/Zombie/frame_${String(i).padStart(2, "0")}_delay-0.05s.gif`,
    ),
  );
}

function formatTime(second) {
  const mins = Math.floor(second / 60);
  const sec = Math.floor(second % 60);
  return `${String(mins).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
