const originalMessage = `A Few Words From My Heart ❤️

I don't know where to start but there are so many things achhi jaha mu bahut dina ru tumaku kahibaku chahunthili.

Almost two years ago, jetebele mu first time tumaku dekhithili setebele hi mote tuma pain feelings asithila. But se samayare mu mo future ku nei bahut pressure re thili so nijara feelings express kariparinathili. Later jetebele Instagram re tumaku follow karili au puni tumaku dekhibaku lagili my feelings somehow puni thare asibaku lagila.

It's not just about physical attraction. Look-wise, tume bahut pretty even though mu normally kahaku pretty boli ete easily kuhe nahi. But amara se duita meeting pare mu realise karili je katha kebala tuma looks bishayare nuhe. Tuma nature tume katha heba style au tuma beautiful soul mote ahuri besi attract kala. Se sabu dekhi mu tumaku ahuri besi like karibaku lagili.

Honestly it's not about the outfit it's about the person wearing it. Tume jaha bi pindha sabuthire bahut pretty dekhajao. It's not the outfit it's who wears it.

Mu e sabu ethipain lekhu nahi je tumaku impress karibi. Bas bhabili mo mana re thiba kichi katha share karidebi. After all ete memories ku emiti delete kemiti karidebi? 😂

Sei pain ehi flower ta Mu bahut dina ru tumaku flower debaku chahunthili finally technology help re at least virtual flower ta deiparili. 😂🌸

And yes friendship officially accept karicha boli ebe mote friend-zone ra lifetime membership miligala bodhe Hahaha! 😂

Jokes apart I'm genuinely happy that we can stay friends. No expectations, no pressure. Just good conversations little teasing and lots of laughter.

Aou han nijara care neba, safe rahiba. Au kebe kichi problem hele ki help darkar padile, bina hesitation re call karipariba and emiti smile karuthiba because tuma smile ta really nice. So don't forget to use it frequently. 😂❤️

Thank you for being a part of some really nice memories🤣

Bas etiki! Ebe au emotional speech nahi, nahele friend heba agaru hi boring friend hei jibi. 😂

Au han, ebe ta friends hei sarileni, so please ebe au ignore karibani. Late reply chaliba, but ete late bi nuhe je mu reply pain calendar check karibi. Hahaha! 🤣

Stay happy, keep smiling and all the best for everything ahead. ❤️`;
const letter = document.getElementById("letterText"),
  editor = document.getElementById("editor"),
  input = document.getElementById("messageInput");
function showMessage(s) {
  letter.textContent = s;
}
showMessage(localStorage.getItem("kirtiLetter2027") || originalMessage);
document.getElementById("editBtn").onclick = () => {
  input.value = letter.textContent;
  editor.classList.add("show");
  input.focus();
};
document.getElementById("saveBtn").onclick = () => {
  showMessage(input.value.trim() || originalMessage);
  localStorage.setItem("kirtiLetter2027", letter.textContent);
  editor.classList.remove("show");
};
document.getElementById("cancelBtn").onclick = () =>
  editor.classList.remove("show");
document.getElementById("resetBtn").onclick = () => {
  localStorage.removeItem("kirtiLetter2027");
  showMessage(originalMessage);
  editor.classList.remove("show");
};
const intro = document.getElementById("intro"),
  env = document.getElementById("envelope");
let opened = false;
function openLetter() {
  if (opened) return;
  opened = true;
  env.classList.add("opened");
  document.getElementById("openBtn").textContent = "A little moment… ♥";
  setTimeout(() => intro.classList.add("hide"), 1750);
}
document.getElementById("openBtn").addEventListener("click", openLetter);
env.addEventListener("click", openLetter);
const observer = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("in");
    }),
  { threshold: 0.1 },
);
document
  .querySelectorAll(".reveal:not(.in)")
  .forEach((el) => observer.observe(el));
const ambient = document.getElementById("ambient");
for (let i = 0; i < 35; i++) {
  let s = document.createElement("i");
  s.className = "spark";
  s.textContent = i % 3 ? "✦" : "·";
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  s.style.fontSize = 8 + Math.random() * 12 + "px";
  s.style.animationDelay = Math.random() * 4 + "s";
  ambient.appendChild(s);
}
function petal() {
  const p = document.createElement("span");
  p.className = "petal";
  p.textContent = ["✿", "♡", "♥"][Math.floor(Math.random() * 3)];
  p.style.left = Math.random() * 100 + "vw";
  p.style.fontSize = 11 + Math.random() * 15 + "px";
  p.style.animationDuration = 9 + Math.random() * 9 + "s";
  document.body.appendChild(p);
  setTimeout(() => p.remove(), 19000);
}
setInterval(petal, 1100);
function burst(x, y) {
  for (let i = 0; i < 12; i++) {
    const h = document.createElement("span");
    h.className = "heart-pop";
    h.textContent = ["♡", "♥", "✧"][i % 3];
    h.style.left = x + "px";
    h.style.top = y + "px";
    h.style.animationDuration = 1.1 + Math.random() * 0.7 + "s";
    h.style.transform = `translate(${Math.cos((i * Math.PI) / 6) * 90}px,${Math.sin((i * Math.PI) / 6) * 80}px)`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1800);
  }
}
document.getElementById("bloomBtn").onclick = (e) => {
  document.getElementById("flowerArea").classList.toggle("bloom");
  burst(innerWidth / 2, innerHeight * 0.65);
};
addEventListener(
  "scroll",
  () => {
    let max = document.documentElement.scrollHeight - innerHeight;
    document.getElementById("progress").style.width =
      (max ? (scrollY / max) * 100 : 0) + "%";
  },
  { passive: true },
);
// Three selectable original instrumental loops generated locally with Web Audio.
const tracks = [
  {
    name: "Pink Skies",
    tempo: 650,
    wave: "sine",
    notes: [
      261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23, 261.63, 329.63,
      392, 493.88, 440, 392, 349.23, 329.63,
    ],
  },
  {
    name: "First Meeting",
    tempo: 780,
    wave: "triangle",
    notes: [
      392, 440, 523.25, 440, 349.23, 392, 493.88, 392, 329.63, 392, 440, 523.25,
      493.88, 440, 392, 349.23,
    ],
  },
  {
    name: "Little Stars",
    tempo: 540,
    wave: "sine",
    notes: [
      523.25, 493.88, 440, 392, 440, 493.88, 587.33, 523.25, 392, 440, 523.25,
      659.25, 587.33, 523.25, 493.88, 440,
    ],
  },
];
let ctx = null,
  playing = false,
  trackIndex = 0,
  step = 0,
  loopTimer = null,
  uploadedAudio = null,
  customAudio = null;
const playBtn = document.getElementById("playBtn"),
  nowPlaying = document.getElementById("nowPlaying");
function stopLoop() {
  playing = false;
  clearTimeout(loopTimer);
  if (ctx) ctx.suspend();
  playBtn.textContent = "▶";
}
function scheduleNote() {
  if (!playing || !ctx) return;
  const t = tracks[trackIndex],
    f = t.notes[step % t.notes.length],
    now = ctx.currentTime;
  [f, f * 2].forEach((hz, j) => {
    let o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = t.wave;
    o.frequency.value = hz;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(j ? 0.012 : 0.045, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(now);
    o.stop(now + 1.3);
  });
  step++;
  loopTimer = setTimeout(scheduleNote, t.tempo);
}
async function startLoop() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  await ctx.resume();
  playing = true;
  playBtn.textContent = "Ⅱ";
  nowPlaying.textContent = "Now playing · " + tracks[trackIndex].name;
  scheduleNote();
}
async function togglePlay() {
  if (uploadedAudio) {
    if (uploadedAudio.paused) {
      uploadedAudio.play();
      playBtn.textContent = "Ⅱ";
      nowPlaying.textContent = "Now playing · " + uploadedAudio.dataset.name;
    } else {
      uploadedAudio.pause();
      playBtn.textContent = "▶";
      nowPlaying.textContent = "Paused · " + uploadedAudio.dataset.name;
    }
    return;
  }
  if (playing) {
    stopLoop();
    nowPlaying.textContent = "Paused · " + tracks[trackIndex].name;
  } else await startLoop();
}
playBtn.onclick = togglePlay;
document.querySelectorAll(".track").forEach(
  (btn) =>
    (btn.onclick = async () => {
      stopLoop();
      if (uploadedAudio) {
        uploadedAudio.pause();
        uploadedAudio = null;
      }
      trackIndex = +btn.dataset.track;
      step = 0;
      document
        .querySelectorAll(".track")
        .forEach((x) => x.classList.toggle("active", x === btn));
      nowPlaying.textContent = "Selected · " + tracks[trackIndex].name;
      await startLoop();
    }),
);
document.getElementById("songUpload").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (uploadedAudio) {
    uploadedAudio.pause();
    URL.revokeObjectURL(uploadedAudio.src);
  }
  stopLoop();
  uploadedAudio = new Audio(URL.createObjectURL(file));
  uploadedAudio.dataset.name = file.name;
  uploadedAudio.onended = () => {
    playBtn.textContent = "▶";
    nowPlaying.textContent = "Finished · " + file.name;
  };
  nowPlaying.textContent = "Added · " + file.name + " (press play)";
  document
    .querySelectorAll(".track")
    .forEach((x) => x.classList.remove("active"));
});


