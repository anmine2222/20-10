window.addEventListener("load", () => {
  // ✨ Gỡ hiệu ứng "not-loaded"
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);

  // 🎧 Âm thanh
  const audio = document.getElementById("bg-music");
  const startTime = 44;

  const setStart = () => {
    try { audio.currentTime = startTime; } catch (e) {}
  };
  if (audio.readyState >= 1) setStart();
  else audio.addEventListener("loadedmetadata", setStart, { once: true });

  audio.muted = true;
  audio.play().then(() => {
    setTimeout(() => {
      audio.muted = false;
      audio.volume = 1;
    }, 0);
  });

  // 🎤 Lyric & Canvas
  const lyricsDiv = document.getElementById("lyrics");
  const heartCanvas = document.getElementById("heart-canvas");
  const endText = document.getElementById("end-text");
  const flowers = document.querySelector(".flowers");
  const happyText = document.querySelector(".happy-woman-day");

  const lyrics = [
    { time: 0, text: "You deserve it baby, you deserve it all" },
    { time: 4, text: "And I'm gonna give it to you" },
    { time: 6, text: "Gold jewelry shining so bright" },
    { time: 10, text: "Strawberry champagne on ice" },
    { time: 13, text: "Lucky for you, that's what I like" },
    { time: 20, text: "Sex by the fire at night" },
    { time: 24, text: "Silk sheets and diamonds all white" },
    { time: 28, text: "Lucky for you, that's what I like, that's what I like" }
  ];

  let currentLyricIndex = 0;
  const heartStartTime = 4 + 2; // hiện tim sau "Lucky for you, that's what I like"
  lyricsDiv.classList.remove("show");

  // ❤️ Hiện trái tim & chữ chúc mừng
  const showHeart = () => {
    // Ẩn hoa và chữ ban đầu
    if (flowers) {
      flowers.style.transition = "opacity 1.5s ease";
      flowers.style.opacity = "0";
      setTimeout(() => (flowers.style.display = "none"), 1500);
    }
    if (happyText) {
      happyText.style.transition = "opacity 1.5s ease";
      happyText.style.opacity = "0";
      setTimeout(() => (happyText.style.display = "none"), 1500);
    }

    // ✨ Thêm chữ chúc mừng ở trên trái tim
    endText.textContent = "💖 Chúc mọi người 20/10 vui vẻ 💐";
    endText.style.display = "block";
    endText.style.position = "fixed";
    endText.style.top = "25%";
    endText.style.left = "50%";
    endText.style.transform = "translate(-50%, -50%)";
    endText.style.fontSize = "2.2rem";
    endText.style.color = "white";
    endText.style.textShadow = "0 0 15px red";
    endText.style.opacity = "0";
    endText.style.transition = "opacity 2s ease";
    endText.style.zIndex = "2000";

    setTimeout(() => {
      endText.style.opacity = "1";
    }, 300);

    // ✨ Hiện trái tim canvas
    setTimeout(() => {
      heartCanvas.style.display = "block";
      initHeartCanvas();

      // 🎤 Lyric vẫn chạy dưới màn hình
      lyricsDiv.style.position = "fixed";
      lyricsDiv.style.bottom = "10%";
      lyricsDiv.style.left = "50%";
      lyricsDiv.style.transform = "translateX(-50%)";
      lyricsDiv.style.fontSize = "1.5rem";
      lyricsDiv.style.textAlign = "center";
      lyricsDiv.style.color = "white";
      lyricsDiv.style.textShadow = "0 0 10px red";
      lyricsDiv.style.zIndex = "2000";
    }, 1000);
  };

  // ⏳ Lyric + thời điểm trái tim
  audio.addEventListener("timeupdate", () => {
    const relativeTime = audio.currentTime - startTime;

    // Hiển thị lyric theo thời gian
    if (
      currentLyricIndex < lyrics.length &&
      relativeTime >= lyrics[currentLyricIndex].time
    ) {
      lyricsDiv.textContent = lyrics[currentLyricIndex].text;
      lyricsDiv.classList.add("show");
      currentLyricIndex++;
    }

    // Gọi trái tim
    if (relativeTime >= heartStartTime && heartCanvas.style.display === "none") {
      showHeart();
    }
  });

  // 📌 Phòng trường hợp nhạc bị cắt ngang
  audio.addEventListener("ended", () => {
    if (heartCanvas.style.display === "none") showHeart();
  });
});


// ❤️ Hiệu ứng trái tim canvas
function initHeartCanvas() {
  window.requestAnimationFrame =
    window.__requestAnimationFrame ||
    window.requestAnimationFrame ||
    window.webkitRequestAnimationFrame ||
    window.mozRequestAnimationFrame ||
    window.oRequestAnimationFrame ||
    window.msRequestAnimationFrame ||
    (function () {
      return function (callback, element) {
        var lastTime = element.__lastTime;
        if (lastTime === undefined) lastTime = 0;
        var currTime = Date.now();
        var timeToCall = Math.max(1, 33 - (currTime - lastTime));
        window.setTimeout(callback, timeToCall);
        element.__lastTime = currTime + timeToCall;
      };
    })();

  const canvas = document.getElementById('heart-canvas');
  const ctx = canvas.getContext('2d');
  let width = canvas.width = innerWidth;
  let height = canvas.height = innerHeight;
  const rand = Math.random;
  ctx.fillStyle = "rgba(0,0,0,1)";
  ctx.fillRect(0, 0, width, height);

  const heartPosition = function (rad) {
    return [Math.pow(Math.sin(rad), 3),
      -(15 * Math.cos(rad) - 5 * Math.cos(2 * rad) - 2 * Math.cos(3 * rad) - Math.cos(4 * rad))];
  };
  const scaleAndTranslate = (pos, sx, sy, dx, dy) => [dx + pos[0] * sx, dy + pos[1] * sy];

  window.addEventListener('resize', function () {
    width = canvas.width = innerWidth;
    height = canvas.height = innerHeight;
    ctx.fillStyle = "rgba(0,0,0,1)";
    ctx.fillRect(0, 0, width, height);
  });

  const pointsOrigin = [];
  for (let i = 0; i < Math.PI * 2; i += 0.15) {
    pointsOrigin.push(scaleAndTranslate(heartPosition(i), 210, 13, 0, 0));
    pointsOrigin.push(scaleAndTranslate(heartPosition(i), 150, 9, 0, 0));
    pointsOrigin.push(scaleAndTranslate(heartPosition(i), 90, 5, 0, 0));
  }
  const heartPointsCount = pointsOrigin.length;
  const targetPoints = [];

  function pulse(kx, ky) {
    for (let i = 0; i < pointsOrigin.length; i++) {
      targetPoints[i] = [];
      targetPoints[i][0] = kx * pointsOrigin[i][0] + width / 2;
      targetPoints[i][1] = ky * pointsOrigin[i][1] + height / 2;
    }
  }

  const traceCount = 50;
  const e = [];
  for (let i = 0; i < heartPointsCount; i++) {
    let x = rand() * width;
    let y = rand() * height;
    e[i] = {
      vx: 0,
      vy: 0,
      R: 2,
      speed: rand() * 5 + 25,
      q: ~~(rand() * heartPointsCount),
      D: 2 * (i % 2) - 1,
      force: 0.2 * rand() + 0.9,
      f: "hsla(0," + ~~(40 * rand() + 60) + "%," + ~~(60 * rand() + 20) + "%,.4)",
      trace: Array.from({ length: traceCount }, () => ({ x, y }))
    };
  }

  const config = { traceK: 0.4, timeDelta: 0.01 };
  let time = 0;

  (function loop() {
    const n = -Math.cos(time);
    pulse((1 + n) * .5, (1 + n) * .5);
    time += ((Math.sin(time)) < 0 ? 9 : (n > 0.8) ? .2 : 1) * config.timeDelta;
    ctx.fillStyle = "rgba(0,0,0,.1)";
    ctx.fillRect(0, 0, width, height);

    for (let i = e.length; i--;) {
      const u = e[i];
      const q = targetPoints[u.q];
      const dx = u.trace[0].x - q[0];
      const dy = u.trace[0].y - q[1];
      const length = Math.sqrt(dx * dx + dy * dy);
      if (20 > length) {
        if (0.95 < rand()) u.q = ~~(rand() * heartPointsCount);
        else {
          if (0.99 < rand()) u.D *= -1;
          u.q += u.D;
          u.q %= heartPointsCount;
          if (0 > u.q) u.q += heartPointsCount;
        }
      }
      u.vx += -dx / length * u.speed;
      u.vy += -dy / length * u.speed;
      u.trace[0].x += u.vx;
      u.trace[0].y += u.vy;
      u.vx *= u.force;
      u.vy *= u.force;
      for (let k = 0; k < u.trace.length - 1;) {
        const T = u.trace[k];
        const N = u.trace[++k];
        N.x -= config.traceK * (N.x - T.x);
        N.y -= config.traceK * (N.y - T.y);
      }
      ctx.fillStyle = u.f;
      for (let k = 0; k < u.trace.length; k++) ctx.fillRect(u.trace[k].x, u.trace[k].y, 1, 1);
    }
    window.requestAnimationFrame(loop, canvas);
  })();
}
