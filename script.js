const canvas = document.getElementById("canvas");

class IcePea {
  constructor(x, y, col, row) {
    this.x = x;
    this.y = y;
    this.col = col;
    this.row = row;
    this.frame = 0;
    this.maxFrame = 31;
    this.delay = 120;
    this.heart = 3;
    this.lastAnimate = Date.now();
    this.shoots = [];
    this.lastTimeShoot = Date.now();
  }
}
class PeaShooter {
  constructor(x, y, col, row) {
    this.x = x;
    this.y = y;
    this.col = col;
    this.row = row;
    this.frame = 0;
    this.maxFrame = 30;
    this.delay = 120;
    this.heart = 3;
    this.lastAnimate = Date.now();
    this.shoots = [];
    this.lastTimeShoot = Date.now();
  }
}
class SunFlower {
  constructor(x, y, col, row) {
    this.x = x;
    this.y = y;
    this.col = col;
    this.row = row;
    this.frame = 0;
    this.maxFrame = 24;
    this.delay = 60;
    this.heart = 3;
    this.lastAnimate = Date.now();
    this.lastProduce = Date.now();
    this.suns = [];
  }
}
class WallNut {
  constructor(x, y, col, row) {
    this.x = x;
    this.y = y;
    this.col = col;
    this.row = row;
    this.frame = 0;
    this.maxFrame = 32;
    this.delay = 120;
    this.heart = 3;
    this.lastAnimate = Date.now();
  }
}
class Zombie {
  constructor(x, y, col, row) {
    this.x = x;
    this.y = y;
    this.col = col;
    this.row = row;
    this.frame = 0;
    this.maxFrame = 33;
    this.delay = 50;
    this.lastAnimate = Date.now();
    this.heart = 100;
    this.isSlowed = false;
    this.isDeath = false;
    this.lastTimeDeath = null;
    this.isEating = false;
    this.lastBiteTime = null;
  }
}

class Lawnmower {
  constructor(x, y, row) {
    this.x = x;
    this.y = y;
    this.row = row;
    this.isMove = false;
  }
}

class Game {
  constructor(level, name) {
    this.level = Number(level);
    this.name = name;

    this.frameId = null;
    this.ctx = canvas.getContext("2d");
    this.widthGrid = 105;
    this.heightGrid = 90;
    this.startX = 40;
    this.startY = 40;

    this.timeInSecond = 0;
    this.peaShooters = [];
    this.icePeas = [];
    this.wallnuts = [];
    this.sunflowers = [];
    this.zombies = [];
    this.lawnmowers = [];
    this.selectedPlant = null;
    this.mouseX = 0;
    this.mouseY = 0;

    this.shootInterval = null;
    this.zombieInterval = null;
    this.sunsInterval = null;
    this.timerInterval = null;
    this.suns = 50;
    this.sunsSeeds = [];
    this.score = 0;
    this.gameState = "playing";

    this.shovel = {
      x: 280 + 570,
      y: 15,
      img: ShovelImg,
      width: 50,
      height: 60,
      plantImg: ShovelImg,
    };

    this.feeds = {
      SunFlower: {
        x: 280,
        y: 15,
        price: 50,
        img: SunFlowerSeedImg,
        width: 60,
        height: 80,
        plantImg: SunFlowerImg[0],
      },
      WallNut: {
        x: 280 + 70,
        y: 15,
        price: 50,
        img: WallNutSeedImg,
        width: 60,
        height: 80,
        plantImg: WallNutImg[0],
      },
      PeaShooter: {
        x: 280 + 70 * 2,
        y: 15,
        price: 100,
        img: PeaShooterSeedImg,
        width: 60,
        height: 80,
        plantImg: PeaShooterImg[0],
      },
      IcePea: {
        x: 280 + 70 * 3,
        y: 15,
        price: 175,
        img: IcePeaSeedImg,
        width: 60,
        height: 80,
        plantImg: IcePeaImg[0],
      },
    };
  }

  start() {
    this.initListener();
    this.initInterval();
    this.initLawnmowers();
    for (let i = 1; i <= 2; i++) {
      const randomX = Math.floor(Math.random() * canvas.width - this.widthGrid);
      const randomY =
        Math.floor(Math.random() * (canvas.height - 300)) + this.startY;
      this.sunsSeeds.push({
        x: randomX,
        y: randomY,
        target: randomY,
        size: 60,
      });
    }
    this.render();
  }
  render() {
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.drawBg();
    this.drawPlant();
    this.checkEating();
    this.checkCollisions();
    this.checkLawnmowers();
    if (this.gameState === "playing") {
      this.frameId = requestAnimationFrame(() => this.render());
    }
  }

  initInterval() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.timeInSecond++;
    }, 1000);
    if (this.zombieInterval) clearInterval(this.zombieInterval);
    this.zombieInterval = setInterval(() => {
      for (let i = 1; i <= this.level; i++) {
        const randomRow = Math.floor(Math.random() * 5) + 1;
        let { x, y } = this.getPos(1, randomRow);
        this.zombies.push(new Zombie(canvas.width - 100, y, 1, randomRow));
      }
    }, 5000);

    if (this.shootInterval) clearInterval(this.shootInterval);
    this.shootInterval = setInterval(() => {
      this.peaShooters.forEach((pea) => {
        pea.shoots.push({
          x: pea.x + 100,
          y: pea.y + 20,
          row: pea.row,
          size: 20,
        });
      });
      this.icePeas.forEach((icepa) => {
        icepa.shoots.push({
          x: icepa.x + 100,
          y: icepa.y + 20,
          row: icepa.row,
          size: 20,
        });
      });
    }, 1000);

    if (this.sunsInterval) clearInterval(this.sunsInterval);
    this.sunsInterval = setInterval(() => {
      const randomX = Math.floor(Math.random() * canvas.width - this.widthGrid);
      const randomY =
        Math.floor(Math.random() * (canvas.height - 300)) + this.startY;
      this.sunsSeeds.push({ x: randomX, y: 0, target: randomY, size: 60 });
    }, 3000);
  }

  cancelInterval() {
    clearInterval(this.timerInterval);
    clearInterval(this.zombieInterval);
    clearInterval(this.shootInterval);
    clearInterval(this.sunsInterval);
  }

  initLawnmowers() {
    for (let row = 1; row <= 5; row++) {
      let { x, y } = this.getPos(0, row);
      this.lawnmowers.push(new Lawnmower(x - 40, y, row));
    }
  }

  drawBg() {
    this.ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

    for (let type in this.feeds) {
      const feed = this.feeds[type];

      this.ctx.drawImage(feed.img, feed.x, feed.y, feed.width, feed.height);
    }

    this.lawnmowers.forEach((lm) => {
      const img = lm.isMove ? lawnmowerActivatedImg : LawnmowerIdleImg;
      this.ctx.drawImage(img, lm.x, lm.y, this.widthGrid, this.widthGrid);
    });

    this.ctx.drawImage(
      this.shovel.img,
      this.shovel.x,
      this.shovel.y,
      this.shovel.width,
      this.shovel.height,
    );

    this.ctx.fillStyle = "black";
    this.ctx.font = "20px sans-serif";
    this.ctx.textAlign = "center";
    this.ctx.fillText(this.suns, 200, 90);

    this.ctx.textAlign = "start";
    this.ctx.fillStyle = "white";
    this.ctx.fillText(this.name, 580, 35);
    this.ctx.fillText(`Time: ${formatTime(this.timeInSecond)}`, 580, 60);
    this.ctx.fillText(`Score: ${this.score}`, 580, 85);
  }

  drawPlant() {
    const now = Date.now();
    this.peaShooters.forEach((pea) => {
      if (now - pea.lastAnimate > pea.delay) {
        if (pea.frame < pea.maxFrame) {
          pea.frame++;
        } else {
          pea.frame = 0;
        }

        pea.lastAnimate = now;
      }

      this.ctx.drawImage(
        PeaShooterImg[pea.frame],
        pea.x,
        pea.y,
        this.widthGrid,
        this.widthGrid,
      );

      pea.shoots.forEach((shoot, i) => {
        shoot.x += 4;
        if (shoot.x + shoot.size > canvas.width) {
          pea.shoots.splice(i, 1);
        }
        this.ctx.drawImage(
          PeaShootImg,
          shoot.x,
          shoot.y,
          shoot.size,
          shoot.size,
        );
      });
    });
    this.icePeas.forEach((icepea) => {
      if (now - icepea.lastAnimate > icepea.delay) {
        if (icepea.frame < icepea.maxFrame) {
          icepea.frame++;
        } else {
          icepea.frame = 0;
        }

        icepea.lastAnimate = now;
      }

      this.ctx.drawImage(
        IcePeaImg[icepea.frame],
        icepea.x,
        icepea.y,
        this.widthGrid,
        this.widthGrid,
      );
      icepea.shoots.forEach((shoot, i) => {
        shoot.x += 4;
        if (shoot.x + shoot.size > canvas.width) {
          icepea.shoots.splice(i, 1);
        }
        this.ctx.drawImage(
          IcePeaShootImg,
          shoot.x,
          shoot.y,
          shoot.size,
          shoot.size,
        );
      });
    });
    this.wallnuts.forEach((wallnut) => {
      if (now - wallnut.lastAnimate > wallnut.delay) {
        if (wallnut.frame < wallnut.maxFrame) {
          wallnut.frame++;
        } else {
          wallnut.frame = 0;
        }

        wallnut.lastAnimate = now;
      }

      this.ctx.drawImage(
        WallNutImg[wallnut.frame],
        wallnut.x,
        wallnut.y,
        this.widthGrid,
        this.widthGrid,
      );
    });
    this.sunflowers.forEach((sunflower) => {
      if (now - sunflower.lastAnimate > sunflower.delay) {
        if (sunflower.frame < sunflower.maxFrame) {
          sunflower.frame++;
        } else {
          sunflower.frame = 0;
        }

        sunflower.lastAnimate = now;
      }

      this.ctx.drawImage(
        SunFlowerImg[sunflower.frame],
        sunflower.x,
        sunflower.y,
        this.widthGrid,
        this.widthGrid,
      );

      if (now - sunflower.lastProduce > 10000) {
        this.sunsSeeds.push({
          x: sunflower.x + 50,
          y: sunflower.y - 50,
          size: 60,
        });

        sunflower.lastProduce = now;
      }

      sunflower.suns.forEach((sun) => {
        this.ctx.drawImage(sunImg, sun.x, sun.y, sun.size, sun.size);
      });
    });
    this.zombies.forEach((zombie, i) => {
      if (now - zombie.lastAnimate > zombie.delay) {
        if (zombie.frame < zombie.maxFrame) {
          zombie.frame++;
        } else {
          zombie.frame = 0;
        }

        zombie.lastAnimate = now;
      }

      if (!zombie.isEating && !zombie.isDeath) {
        const speed = zombie.isSlowed ? 0.5 : 0.8;
        zombie.x -= speed;
      }
      if (zombie.x <= 0) {
        this.gameState = "gameover";
        this.drawGameOver();
      }
      if (zombie.x <= 0) {
        this.zombies.splice(i, 1);
      }
      if (zombie.lastTimeDeath && now - zombie.lastTimeDeath >= 1000) {
        this.zombies.splice(i, 1);
      }
      this.ctx.save();
      if (zombie.isDeath) {
        this.ctx.translate(
          zombie.x + this.widthGrid / 2,
          zombie.y + this.heightGrid / 2,
        );
        this.ctx.rotate((Math.PI * 30) / 180);

        this.ctx.drawImage(
          ZombieImg[0],
          -this.widthGrid / 2,
          -this.widthGrid / 2,
          this.widthGrid,
          this.widthGrid,
        );
        this.ctx.restore();
      } else {
        this.ctx.drawImage(
          ZombieImg[zombie.frame],
          zombie.x,
          zombie.y,
          this.widthGrid,
          this.widthGrid,
        );
      }
    });

    if (this.selectedPlant && this.selectedPlant.type !== "Shovel") {
      const col = Math.floor((this.mouseX - this.startX) / this.widthGrid);
      const row = Math.floor((this.mouseY - this.startY) / this.heightGrid);
      let { x, y } = this.getPos(col, row);

      if (
        col >= 1 &&
        col <= 8 &&
        row >= 1 &&
        row <= 5 &&
        this.isValidPosition(col, row)
      ) {
        this.ctx.fillStyle = "black";
      } else {
        this.ctx.fillStyle = "red";
      }

      this.ctx.save();
      this.ctx.globalAlpha = 0.5;
      this.ctx.fillRect(x, y, this.widthGrid, this.widthGrid);
      this.ctx.drawImage(
        this.selectedPlant.plantImg,
        x,
        y,
        this.widthGrid,
        this.widthGrid,
      );
      this.ctx.restore();
    }

    if (this.selectedPlant && this.selectedPlant.type === "Shovel") {
      const col = Math.floor((this.mouseX - this.startX) / this.widthGrid);
      const row = Math.floor((this.mouseY - this.startY) / this.heightGrid);
      let { x, y } = this.getPos(col, row);
      if (
        col >= 1 &&
        col <= 8 &&
        row >= 1 &&
        row <= 5 &&
        this.isValidPosition(col, row)
      ) {
        this.ctx.fillStyle = "red";
      } else {
        this.ctx.fillStyle = "black";
      }

      this.ctx.save();
      this.ctx.globalAlpha = 0.5;
      this.ctx.fillRect(x, y, this.widthGrid, this.widthGrid);
      this.ctx.drawImage(
        this.selectedPlant.plantImg,
        x,
        y,
        this.widthGrid,
        this.widthGrid,
      );
      this.ctx.restore();
    }

    this.sunsSeeds.forEach((sun) => {
      if (sun.y < sun.target) {
        sun.y += 2;
      }
      this.ctx.drawImage(sunImg, sun.x, sun.y, sun.size, sun.size);
    });
  }

  drawGameOver() {
    gameoverSection.classList.remove("hidden");
    usernameFinal.textContent = this.name;
    timeFinal.textContent = formatTime(this.timeInSecond);
    scoreFinal.textContent = this.score;
  }

  initListener() {
    window.addEventListener("keydown", (e) => {
      if (e.code === "Escape" && this.gameState === "playing") {
        this.gameState = "paused";
        this.cancelInterval();
        pauseSection.classList.remove("hidden");
      } else if (e.code === "Escape" && this.gameState === "paused") {
        this.gameState = "playing";
        this.initInterval();
        this.render();
        pauseSection.classList.add("hidden");
      }
    });

    btnResumeGame.addEventListener("click", (e) => {
      if (this.gameState === "paused") {
        this.gameState = "playing";
        this.initInterval();
        this.render();
        pauseSection.classList.add("hidden");
      }
    });

    btnSaveScore.addEventListener("click", (e) => {
      const data = JSON.parse(localStorage.getItem("leaderboardPvz")) || [];
      data.push({
        name: this.name,
        score: this.score,
        time: formatTime(this.timeInSecond),
      });
      localStorage.setItem("leaderboardPvz", JSON.stringify(data));
      renderLeaderboard();
    });
    btnRestart.addEventListener("click", (e) => {
      gameoverSection.classList.add("hidden");
      this.timeInSecond = 0;
      this.peaShooters = [];
      this.icePeas = [];
      this.wallnuts = [];
      this.sunflowers = [];
      this.zombies = [];
      this.lawnmowers = [];
      this.selectedPlant = null;
      this.mouseX = 0;
      this.mouseY = 0;

      this.shootInterval = null;
      this.zombieInterval = null;
      this.sunsInterval = null;
      this.timerInterval = null;
      this.suns = 50;
      this.sunsSeeds = [];
      this.score = 0;
      this.gameState = "playing";
      this.start();
    });
    canvas.addEventListener("click", (e) => {
      this.mouseX = e.offsetX;
      this.mouseY = e.offsetY;
      if (!this.selectedPlant) {
        for (let type in this.feeds) {
          const feed = this.feeds[type];

          if (
            this.mouseX > feed.x &&
            this.mouseX < feed.x + feed.width &&
            this.mouseY > feed.y &&
            this.mouseY < feed.y + feed.height
          ) {
            if (this.suns >= feed.price) {
              this.selectedPlant = { ...feed, type: type };
            }
          }
        }
        if (
          this.mouseX > this.shovel.x &&
          this.mouseX < this.shovel.x + this.shovel.width &&
          this.mouseY > this.shovel.y &&
          this.mouseY < this.shovel.y + this.shovel.height
        ) {
          this.selectedPlant = { ...this.shovel, type: "Shovel" };
          console.log(this.selectedPlant);
        }
      }

      if (this.selectedPlant && this.selectedPlant.type !== "Shovel") {
        console.log(this.selectedPlant);
        const col = Math.floor((this.mouseX - this.startX) / this.widthGrid);
        const row = Math.floor((this.mouseY - this.startY) / this.heightGrid);
        if (
          col >= 1 &&
          col <= 8 &&
          row >= 1 &&
          row <= 5 &&
          this.isValidPosition(col, row)
        ) {
          if (this.suns >= this.selectedPlant.price) {
            this.createPlant(
              col,
              row,
              this.selectedPlant.type,
              this.selectedPlant.price,
            );
          }
        }
      }
      if (this.selectedPlant && this.selectedPlant.type === "Shovel") {
        const allPlants = [
          ...this.icePeas,
          ...this.peaShooters,
          ...this.sunflowers,
          ...this.wallnuts,
        ];
        const col = Math.floor((this.mouseX - this.startX) / this.widthGrid);
        const row = Math.floor((this.mouseY - this.startY) / this.heightGrid);
        let { x, y } = this.getPos(col, row);
        for (let i = 0; i < allPlants.length; i++) {
          const plant = allPlants[i];

          if (plant.col === col && plant.row === row) {
            this.removePlant(plant);
            this.selectedPlant = null;
          }
        }
      }

      if (!this.selectedPlant) {
        for (let i = 0; i < this.sunsSeeds.length; i++) {
          const sun = this.sunsSeeds[i];
          if (
            this.mouseX > sun.x &&
            this.mouseX < sun.x + sun.size &&
            this.mouseY > sun.y &&
            this.mouseY < sun.y + sun.size
          ) {
            this.sunsSeeds.splice(i, 1);
            this.suns += 50;
          }
        }
      }
    });

    canvas.addEventListener("mousemove", (e) => {
      this.mouseX = e.offsetX;
      this.mouseY = e.offsetY;
    });
  }

  checkEating() {
    const allPlants = [
      ...this.icePeas,
      ...this.peaShooters,
      ...this.sunflowers,
      ...this.wallnuts,
    ];

    const now = Date.now();
    allPlants.forEach((plant) => {
      this.zombies.forEach((zombie) => {
        if (
          plant.x + this.widthGrid > zombie.x &&
          plant.x < zombie.x + this.widthGrid &&
          plant.y + this.heightGrid > zombie.y &&
          plant.y < zombie.y + this.heightGrid &&
          plant.row === zombie.row
        ) {
          if (!zombie.lastBiteTime || now - zombie.lastBiteTime > 1000) {
            zombie.isEating = true;
            plant.heart--;

            zombie.lastBiteTime = now;
          }
          if (plant.heart <= 0) {
            zombie.isEating = false;
            this.removePlant(plant);
          }
        } else {
        }
      });
    });
  }

  checkCollisions() {
    const allShooters = [...this.icePeas, ...this.peaShooters];

    allShooters.forEach((shooter) => {
      shooter.shoots.forEach((shoot, j) => {
        this.zombies.forEach((zombie, i) => {
          if (
            shoot.x + shoot.size > zombie.x &&
            shoot.x < zombie.x &&
            shoot.row === zombie.row
          ) {
            shooter.shoots.splice(j, 1);
            if (shooter instanceof PeaShooter) {
              zombie.heart -= 20;
            } else if (shooter instanceof IcePea) {
              zombie.heart -= 14.3;
              zombie.isSlowed = true;
            }

            if (zombie.heart <= 0) {
              this.zombies.splice(i, 1);
              this.score += 10;
            }
          }
        });
      });
    });
  }

  checkLawnmowers() {
    for (let i = 0; i < this.lawnmowers.length; i++) {
      const lm = this.lawnmowers[i];
      for (let j = 0; j < this.zombies.length; j++) {
        const zombie = this.zombies[j];

        if (
          zombie.x + this.widthGrid > lm.x &&
          zombie.x < lm.x + this.widthGrid &&
          zombie.row === lm.row
        ) {
          lm.isMove = true;
          zombie.isDeath = true;
          zombie.lastTimeDeath = Date.now();
        }
      }
      if (lm.isMove) {
        lm.x += 10;

        if (lm.x + this.widthGrid > canvas.width) {
          this.lawnmowers.splice(i, 1);
        }
      }
    }
  }

  getPos(col, row) {
    return {
      x: this.startX + col * this.widthGrid,
      y: this.startY + row * this.heightGrid,
    };
  }

  isValidPosition(col, row) {
    const allPlants = [
      ...this.icePeas,
      ...this.peaShooters,
      ...this.wallnuts,
      ...this.sunflowers,
    ];

    return !allPlants.some((plant) => plant.col === col && plant.row === row);
  }

  createPlant(col, row, type, price) {
    let { x, y } = this.getPos(col, row);
    if (type === "SunFlower")
      this.sunflowers.push(new SunFlower(x, y, col, row));
    if (type === "WallNut") this.wallnuts.push(new WallNut(x, y, col, row));
    if (type === "IcePea") this.icePeas.push(new IcePea(x, y, col, row));
    if (type === "PeaShooter")
      this.peaShooters.push(new PeaShooter(x, y, col, row));

    this.suns -= price;
    this.selectedPlant = null;
  }

  removePlant(plant) {
    if (plant instanceof PeaShooter)
      this.peaShooters.splice(this.peaShooters.indexOf(plant), 1);
    if (plant instanceof IcePea)
      this.icePeas.splice(this.icePeas.indexOf(plant), 1);
    if (plant instanceof SunFlower)
      this.sunflowers.splice(this.sunflowers.indexOf(plant), 1);
    if (plant instanceof WallNut)
      this.wallnuts.splice(this.wallnuts.indexOf(plant), 1);
  }
}

// game = new Game(2, "Rafi");

// game.start();
