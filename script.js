// --- SWEETALERT-STYLE MODAL ---
function showSwal(type, text) {
  // If SweetAlert is available, use it
  if (window.Swal && typeof window.Swal.fire === 'function') {
    window.Swal.fire({
      icon: type,
      title: text,
      timer: 1800,
      showConfirmButton: false
    });
    return;
  }
  // Fallback: simple modal
  let modal = document.getElementById('swalModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'swalModal';
    modal.style.position = 'fixed';
    modal.style.top = '50%';
    modal.style.left = '50%';
    modal.style.transform = 'translate(-50%, -50%)';
    modal.style.background = '#222';
    modal.style.color = '#fff';
    modal.style.padding = '32px 36px';
    modal.style.borderRadius = '18px';
    modal.style.fontSize = '1.3rem';
    modal.style.zIndex = '999999';
    modal.style.boxShadow = '0 8px 32px rgba(0,0,0,0.25)';
    modal.style.textAlign = 'center';
    modal.style.opacity = '0';
    modal.style.transition = 'opacity 0.3s';
    document.body.appendChild(modal);
  }
  modal.innerHTML = `<div style="font-size:2.2em;margin-bottom:10px;">${type === 'success' ? '✅' : '❌'}</div>${text}`;
  modal.style.opacity = '1';
  setTimeout(() => { modal.style.opacity = '0'; }, 1800);
}
const fileInput = document.getElementById("fileInput");
const story = document.getElementById("story");
const progress = document.getElementById("progress");
const progressLineFill = document.getElementById("progressLineFill");
const storyHud = document.getElementById("storyHud");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const playPauseBtn = document.getElementById("playPauseBtn");
const downloadBtn = document.getElementById("downloadBtn");
const saveMenu = document.getElementById("saveMenu");
const shareBtn = document.getElementById("shareBtn");
const landing = document.getElementById("landing");
const storyView = document.getElementById("storyView");
const startButtons = document.querySelectorAll("[data-start-wrapped]");
const statusTime = document.getElementById("statusTime");
const searchStatusTime = document.getElementById("searchStatusTime");
const profileStatusTime = document.getElementById("profileStatusTime");
const mixCards = Array.from(document.querySelectorAll(".mix-card:not(.wrapped-card)"));
const releaseName = document.querySelector(".release-name");
const releaseTitle = document.querySelector(".release-title");
const releaseArtists = document.querySelector(".release-artist-name");
const nowTitle = document.querySelector(".now-title");
const nowArtist = document.querySelector(".now-artist");
const topMixesTitle = document.querySelector(".section-title");
const mixRow = document.querySelector(".mix-row");
let mixTiles = [];
const playerOverlay = document.getElementById("playerOverlay");
const playerClose = document.getElementById("playerClose");
const playerArt = document.getElementById("playerArt");
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playerPlay = document.getElementById("playerPlay");
const playerRange = document.getElementById("playerRange");
const playerTime = document.getElementById("playerTime");
const playerDuration = document.getElementById("playerDuration");
const searchView = document.getElementById("searchView");
const searchGrid = document.getElementById("searchGrid");
const searchInput = document.getElementById("searchInput");
const profileView = document.getElementById("profileView");
const profileHighlights = document.getElementById("profileHighlights");

function forceMobileUi() {
  if (storyHud) {
    const active = storyView && storyView.classList.contains("is-active");
    storyHud.style.display = "block";
    storyHud.style.opacity = active ? "1" : "0";
    storyHud.style.pointerEvents = active ? "auto" : "none";
    storyHud.style.zIndex = "11000";
  }
  const topActions = document.querySelector(".top-actions");
  if (topActions) {
    topActions.style.display = "flex";
    topActions.style.opacity = "1";
    topActions.style.visibility = "visible";
    topActions.style.pointerEvents = "auto";
    topActions.style.zIndex = "11001";
  }
  if (playerOverlay) {
    playerOverlay.style.zIndex = "15000";
  }
  const playerCard = document.querySelector(".player-card");
  if (playerCard) {
    playerCard.style.opacity = "1";
    playerCard.style.transform = "translateZ(0)";
  }

  bindNavHandlers();
}

function syncNavVisibility() {
  const nav = document.getElementById("globalNav");
  if (!nav) return;
  const inStory = document.body.classList.contains("in-story");
  nav.style.opacity = inStory ? "0" : "1";
  nav.style.visibility = inStory ? "hidden" : "visible";
  nav.style.pointerEvents = inStory ? "none" : "auto";
}

function ensureNavMount() {
  let mount = document.getElementById("navMount");
  if (!mount) {
    mount = document.createElement("div");
    mount.id = "navMount";
    mount.className = "nav-mount";
    document.body.appendChild(mount);
  }
  return mount;
}

const lazyObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const bg = el.dataset.bg;
            if (bg) {
              el.style.backgroundImage = `url("${bg}")`;
              el.classList.add("has-cover");
              delete el.dataset.bg;
            }
            observer.unobserve(el);
          });
        },
        { rootMargin: "200px 0px" }
      )
    : null;

function observeLazyBg(element) {
  if (!element) return;
  if (lazyObserver) {
    lazyObserver.observe(element);
    return;
  }
  const bg = element.dataset.bg;
  if (bg) {
    element.style.backgroundImage = `url("${bg}")`;
    element.classList.add("has-cover");
    delete element.dataset.bg;
  }
}
const playerShuffle = document.getElementById("playerShuffle");
const playerPrev = document.getElementById("playerPrev");
const playerNext = document.getElementById("playerNext");
const playerRepeat = document.getElementById("playerRepeat");

// Auto-load settings for images stored in folders (img1/img2/img3).
// Handles sequential names like 001.jpg / 001.jpeg / 001 (no extension).
const AUTO_LOAD = {
  enabled: true,
  folders: ["img1", "img2", "img3"],
  extensions: ["jpg", "jpeg", "png", "webp"],
  pad: 3,
  scanLimit: 400,
  missLimit: 12,
  shuffle: false,
  fileList: ["img1/001.jpg","img1/002.jpg","img1/003.jpg","img1/004.jpg","img1/005.jpg","img1/006.jpg","img1/007.jpg","img1/008.jpg","img1/009.jpg","img1/010.jpg","img1/011.jpg","img1/012.jpg","img1/013.jpg","img1/014.jpg","img1/015.jpg","img1/016.jpg","img1/017.jpg","img1/018.jpg","img1/019.jpg","img1/020.jpg","img1/021.jpg","img1/022.jpg","img1/023.jpg","img1/024.jpg","img1/025.jpg","img1/026.jpg","img1/027.jpg","img1/028.jpg","img1/029.jpg","img1/030.jpg","img1/031.jpg","img1/032.jpg","img1/033.jpg","img1/034.jpg","img1/035.jpg","img1/036.jpg","img1/037.jpg","img1/038.jpg","img1/039.jpg","img1/040.jpg","img1/041.jpg","img1/042.jpg","img1/043.jpg","img1/044.jpg","img1/045.jpg","img1/046.jpg","img1/047.jpg","img1/048.jpg","img1/049.jpg","img1/050.jpg","img1/051.jpg","img1/052.jpg","img1/053.jpg","img1/054.jpg","img1/055.jpg","img1/056.jpg","img1/057.jpg","img1/058.jpg","img1/059.jpg","img1/060.jpg","img1/061.jpg","img1/062.jpg","img1/063.jpg","img1/064.jpg","img1/065.jpg","img1/066.jpg","img1/067.jpg","img1/068.jpg","img1/069.jpg","img1/070.jpg","img1/071.jpg","img1/072.jpg","img1/073.jpg","img1/074.jpg","img1/075.jpg","img1/076.jpeg","img1/077.jpeg","img1/078.jpeg","img1/079.jpeg","img1/080.jpeg","img1/081.jpeg","img1/082.jpeg","img1/083.jpeg","img1/084.jpeg","img1/085.jpeg","img1/086.jpeg","img1/087.jpeg","img1/088.jpeg","img1/089.jpeg","img1/090.jpeg","img1/091.jpeg","img1/092.jpeg","img1/093.jpeg","img1/094.jpeg","img1/095.jpeg","img1/096.jpeg","img2/001.jpg","img2/002.jpg","img2/003.jpg","img2/004.jpg","img2/005.jpg","img2/006.jpg","img2/007.jpg","img2/008.jpg","img2/009.jpg","img2/010.jpg","img2/011.jpg","img2/012.jpg","img2/013.jpg","img2/014.jpg","img2/015.jpg","img2/016.jpg","img2/017.jpg","img2/018.jpg","img2/019.jpg","img2/020.jpg","img2/021.jpg","img2/022.jpg","img2/023.jpg","img2/024.jpg","img2/025.jpg","img2/026.jpg","img2/027.jpg","img2/028.jpg","img2/029.jpg","img2/030.jpg","img2/031.jpg","img2/032.jpg","img2/033.jpg","img2/034.jpg","img2/035.jpg","img2/036.jpg","img2/037.jpg","img2/038.jpg","img2/039.jpg","img2/040.jpg","img2/041.jpg","img2/042.jpg","img2/043.jpg","img2/044.jpg","img2/045.jpg","img2/046.jpg","img2/047.jpg","img2/048.jpg","img2/049.jpg","img2/050.jpg","img2/051.jpg","img2/052.jpg","img2/053.jpg","img2/054.jpg","img2/055.jpg","img2/056.jpg","img2/057.jpg","img2/058.jpg","img2/059.jpg","img2/060.jpg","img2/061.jpg","img2/062.jpg","img2/063.jpg","img2/064.jpg","img2/065.jpg","img2/066.jpg","img2/067.jpg","img2/068.jpg","img2/069.jpg","img2/070.jpg","img2/071.jpg","img2/072.jpg","img2/073.jpg","img2/074.jpg","img2/075.jpg","img2/076.jpg","img2/077.jpg","img2/078.jpg","img2/079.jpg","img2/080.jpg","img2/081.jpg","img2/082.jpg","img2/083.jpg","img2/084.jpg","img2/085.jpg","img2/086.jpg","img2/087.jpg","img2/088.jpg","img2/089.jpg","img2/090.jpg","img2/091.jpg","img2/092.jpg","img2/093.jpg","img2/094.jpg","img2/095.jpg","img2/096.jpg","img2/097.jpg","img2/098.jpg","img2/099.jpg","img2/100.jpg","img2/101.jpg","img2/102.jpg","img2/103.jpg","img2/104.jpg","img2/105.jpg","img2/106.jpg","img2/107.jpg","img2/108.jpg","img2/109.jpg","img2/110.jpg","img2/111.jpg","img2/112.jpg","img2/113.jpg","img2/114.jpg","img2/115.jpg","img2/116.jpg","img2/117.jpg","img2/118.jpg","img2/119.jpg","img2/120.jpg","img2/121.jpg","img2/122.jpg","img2/123.jpg","img2/124.jpg","img2/125.jpg","img3/001.jpg","img3/002.jpg","img3/003.jpg","img3/004.jpg","img3/005.jpg","img3/006.jpg","img3/007.jpg","img3/008.jpg","img3/009.jpg","img3/010.jpg","img3/011.jpg","img3/012.jpg","img3/013.jpg","img3/014.jpg","img3/015.jpg","img3/016.jpg","img3/017.jpg","img3/018.jpg","img3/019.jpg","img3/020.jpg","img3/021.jpg","img3/022.jpg","img3/023.jpg","img3/024.jpg","img3/025.jpg","img3/026.jpg","img3/027.jpg","img3/028.jpg","img3/029.jpg","img3/030.jpg","img3/031.jpg","img3/032.jpg","img3/034.jpg","img3/035.jpg","img3/036.jpg","img3/037.jpg","img3/038.jpg","img3/039.jpg","img3/040.jpg","img3/041.jpg","img3/042.jpg","img3/043.jpg","img3/044.jpg","img3/045.jpg","img3/046.jpg","img3/047.jpg","img3/048.jpg","img3/049.jpg","img3/050.jpg","img3/051.jpg","img3/052.jpg","img3/053.jpg","img3/054.jpg","img3/055.jpg","img3/056.jpg","img3/057.jpg","img3/058.jpg","img3/059.jpg","img3/060.jpg","img3/061.jpg","img3/062.jpg","img3/063.jpg","img3/064.jpg","img3/065.jpg","img3/066.jpg","img3/067.jpg","img3/068.jpg","img3/069.jpg","img3/070.jpg","img3/071.jpg","img3/072.jpg","img3/073.jpg","img3/074.jpg","img3/075.jpg","img3/076.jpg","img3/077.jpg","img3/078.jpg","img3/079.jpg","img3/080.jpg","img3/081.jpg","img3/082.jpg","img3/083.jpg","img3/084.jpg","img3/085.jpg","img3/086.jpg","img3/087.jpg","img3/088.jpg","img3/089.jpg","img3/090.jpg","img3/091.jpg","img3/092.jpg","img3/093.jpg","img3/094.jpg","img3/095.jpg","img3/096.jpg","img3/097.jpg","img3/098.jpg","img3/099.jpg","img3/100.jpg","img3/101.jpg","img3/102.jpg","img3/103.jpg","img3/104.jpg","img3/105.jpg","img3/106.jpg","img3/107.jpg","img3/108.jpg","img3/109.jpg","img3/110.jpg","img3/111.jpg","img3/112.jpg","img3/113.jpg","img3/114.jpg","img3/115.jpg","img3/116.jpg","img3/117.jpg","img3/118.jpg","img3/119.jpg","img3/120.jpg"],
};

const BASE_CANDIDATES = [
  new URL(".", window.location.href),
  new URL("spotify_wrapped/", window.location.origin + "/"),
];

// Color palettes for the animated gradient backgrounds.
const gradients = [
  ["#0bff72", "#00d9ff", "#ff3ad7"],
  ["#ffe600", "#ff7a00", "#ff006e"],
  ["#00f5a0", "#00d9f5", "#7b2ff7"],
  ["#ff8f00", "#ff003c", "#4a00e0"],
  ["#00f0ff", "#00ff85", "#ff00d4"],
  ["#f50057", "#ff9100", "#fff176"],
];

const TAB_TEXT = {
  all: {
    mixes: [
      { title: "Silver Fairy", sub: "Mix" },
      { title: "Chill Mix", sub: "Daily" },
      { title: "Radiohead", sub: "Mix" },
      { title: "Indie Mix", sub: "Daily" },
      { title: "Megumi Acorda", sub: "Mix" },
    ],
    release: {
      name: "fitterkarma",
      title: "JMIAH Memories",
      artists: "fitterkarma, Novocrane",
    },
    now: { title: "Seeking a Friend", artist: "spacedog spacecat" },
    topTitle: "Your top mixes",
  },
  music: {
    mixes: [
      { title: "Top Songs", sub: "2025" },
      { title: "On Repeat", sub: "Mix" },
      { title: "Local Finds", sub: "Mix" },
      { title: "Road Trip", sub: "Daily" },
      { title: "Late Night", sub: "Mix" },
    ],
    release: {
      name: "JMIAH",
      title: "Memories",
      artists: "JMIAH, Friends",
    },
    now: { title: "Midnight Drive", artist: "JMIAH" },
    topTitle: "Your top mixes",
  },
  podcasts: {
    mixes: [
      { title: "Daily Stories", sub: "Podcasts" },
      { title: "Campus Talk", sub: "Podcasts" },
      { title: "Late Night", sub: "Podcasts" },
      { title: "Life Lessons", sub: "Podcasts" },
      { title: "Best of 2025", sub: "Podcasts" },
    ],
    release: {
      name: "JMIAH Talks",
      title: "Episode 1",
      artists: "JMIAH Podcast",
    },
    now: { title: "Morning Recap", artist: "JMIAH Podcast" },
    topTitle: "Your top podcasts",
  },
};

// Core app state.
const state = {
  images: [],
  imageSets: {
    all: [],
    music: [],
    podcasts: [],
  },
  selectedTab: "all",
  slides: [],
  currentIndex: 0,
  autoplay: false,
  autoplayId: null,
  wheelLocked: false,
  initialized: false,
  initPromise: null,
  playing: false,
  playback: {
    trackKey: "",
    duration: 210,
    currentTime: 0,
    rafId: null,
    lastTick: 0,
    durations: {},
    shuffle: false,
    repeat: false,
    queue: [],
    queueIndex: 0,
  },
  baseUrl: BASE_CANDIDATES[0],
};

function shuffleArray(items) {
  const array = items.slice();
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function updateStatusTime() {
  if (!statusTime) return;
  const formatter = new Intl.DateTimeFormat("en-PH", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Manila",
  });
  const timeText = formatter.format(new Date());
  statusTime.textContent = timeText;
  if (searchStatusTime) {
    searchStatusTime.textContent = timeText;
  }
  if (profileStatusTime) {
    profileStatusTime.textContent = timeText;
  }
}

function padNumber(value, length) {
  return String(value).padStart(length, "0");
}

function resolveUrl(path) {
  return new URL(path, state.baseUrl).toString();
}

function urlPath(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

function hasFolder(url, folder) {
  const path = urlPath(url);
  return path.includes(`/${folder}/`) || path.startsWith(`${folder}/`);
}

function fileNameFromUrl(url) {
  const path = urlPath(url);
  const parts = path.split("/");
  return parts[parts.length - 1] || path;
}

function tryLoadImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

async function scanFolderImages(folder) {
  const urls = [];
  let misses = 0;
  for (let i = 1; i <= AUTO_LOAD.scanLimit; i += 1) {
    const baseName = padNumber(i, AUTO_LOAD.pad);
    let foundUrl = null;
    for (const ext of AUTO_LOAD.extensions) {
      const fileName = ext ? `${baseName}.${ext}` : baseName;
      const url = resolveUrl(`${folder}/${fileName}`);
      const exists = await tryLoadImage(url);
      if (exists) {
        foundUrl = url;
        break;
      }
    }
    if (foundUrl) {
      urls.push(foundUrl);
      misses = 0;
      continue;
    }
    misses += 1;
    if (misses >= AUTO_LOAD.missLimit) {
      break;
    }
  }
  return urls;
}

async function loadAutoImages() {
  if (AUTO_LOAD.fileList && AUTO_LOAD.fileList.length) {
    return AUTO_LOAD.fileList.slice();
  }
  const allUrls = [];
  for (const folder of AUTO_LOAD.folders) {
    const folderUrls = await scanFolderImages(folder);
    allUrls.push(...folderUrls);
  }
  return allUrls;
}

async function loadImageList() {
  try {
    const response = await fetch("images.json", { cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (!Array.isArray(data)) return null;
    return data.filter(Boolean);
  } catch {
    return null;
  }
}

function buildImageSets(images) {
  const all = AUTO_LOAD.shuffle ? shuffleArray(images) : images.slice();
  const musicBase = images.filter((url) => hasFolder(url, "img2"));
  const podcastsBase = images.filter((url) => hasFolder(url, "img3"));
  const music = AUTO_LOAD.shuffle ? shuffleArray(musicBase) : musicBase;
  const podcasts = AUTO_LOAD.shuffle ? shuffleArray(podcastsBase) : podcastsBase;
  state.imageSets = {
    all,
    music: music.length ? music : all,
    podcasts: podcasts.length ? podcasts : all,
  };
}

function applyImageList(images) {
  if (!images || !images.length) return false;
  const orderedUrls = orderImagesByFolder(images);
  state.images = orderedUrls;
  buildImageSets(orderedUrls);
  buildSlidesFromImages(orderedUrls);
  setTab(state.selectedTab);
  renderSearchGrid(orderedUrls);
  renderProfileHighlights(orderedUrls);
  return true;
}

function orderImagesByFolder(images) {
  const folderOrder = AUTO_LOAD.folders || [];
  return images.slice().sort((a, b) => {
    const folderA = folderOrder.findIndex((f) => hasFolder(a, f));
    const folderB = folderOrder.findIndex((f) => hasFolder(b, f));
    if (folderA !== folderB) {
      return (folderA === -1 ? 999 : folderA) - (folderB === -1 ? 999 : folderB);
    }
    const nameA = fileNameFromUrl(a);
    const nameB = fileNameFromUrl(b);
    const numA = Number((nameA.match(/\d+/) || [])[0]) || 0;
    const numB = Number((nameB.match(/\d+/) || [])[0]) || 0;
    if (numA !== numB) return numA - numB;
    return nameA.localeCompare(nameB);
  });
}

async function chooseBaseUrl(samplePath) {
  for (const candidate of BASE_CANDIDATES) {
    const testUrl = new URL(samplePath, candidate).toString();
    const ok = await tryLoadImage(testUrl);
    if (ok) {
      state.baseUrl = candidate;
      return;
    }
  }
  state.baseUrl = BASE_CANDIDATES[0];
}

function setTab(tab) {
  const nextTab = state.imageSets[tab] ? tab : "all";
  state.selectedTab = nextTab;
  const chipButtons = document.querySelectorAll(".chip[data-tab]");
  chipButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === nextTab);
  });
  const nextImages = state.imageSets[nextTab] || state.imageSets.all;
  applyLandingCovers(nextImages);
  renderSearchGrid(nextImages);
  renderProfileHighlights(nextImages);
  updateTabText(nextTab);
  renderTopMixes(nextImages);
  attachPlayHandlers();
}

function setNowPlaying(track) {
  if (!track) return;
  if (nowTitle) nowTitle.textContent = track.title;
  if (nowArtist) nowArtist.textContent = track.artist;
  const nowCover = document.querySelector(".now-cover");
  if (nowCover && track.cover) {
    nowCover.dataset.cover = track.cover;
    nowCover.style.backgroundImage = `url("${track.cover}")`;
    nowCover.classList.add("has-cover");
  }
}

function collectTracks() {
  const elements = Array.from(document.querySelectorAll(playableSelectors.join(",")));
  const seen = new Set();
  const tracks = [];
  elements.forEach((el) => {
    const track = toTrackFromElement(el);
    const key = `${track.title}-${track.artist}`;
    if (seen.has(key)) return;
    seen.add(key);
    tracks.push(track);
  });
  return tracks;
}

function ensureQueue(track) {
  const tracks = collectTracks();
  if (!tracks.length) {
    state.playback.queue = [track];
    state.playback.queueIndex = 0;
    return;
  }
  state.playback.queue = tracks;
  const index = tracks.findIndex(
    (item) => item.title === track.title && item.artist === track.artist
  );
  state.playback.queueIndex = index >= 0 ? index : 0;
}

function openPlayer(track) {
  if (!playerOverlay) return;
  playerOverlay.classList.add("is-active");
  playerOverlay.setAttribute("aria-hidden", "false");
  playerOverlay.style.opacity = "1";
  playerOverlay.style.visibility = "visible";
  playerOverlay.style.pointerEvents = "auto";
  ensureQueue(track);
  const key = `${track.title}-${track.artist}`;
  if (!state.playback.durations[key]) {
    state.playback.durations[key] = 180 + Math.floor(Math.random() * 120);
  }
  state.playback.trackKey = key;
  state.playback.duration = state.playback.durations[key];
  state.playback.currentTime = 0;
  if (playerTitle) playerTitle.textContent = track.title;
  if (playerArtist) playerArtist.textContent = track.artist;
  if (playerArt) {
    if (track.cover) {
      playerArt.style.backgroundImage = `url("${track.cover}")`;
    } else {
      playerArt.style.backgroundImage = "";
    }
  }
  state.playing = true;
  if (playerPlay) {
    playerPlay.textContent = "Pause";
    playerPlay.classList.add("is-playing");
    playerPlay.setAttribute("aria-label", "Pause");
  }
  syncPlaybackUI();
  startPlaybackLoop();
  setNowPlaying(track);
}

function closePlayer() {
  if (!playerOverlay) return;
  playerOverlay.classList.remove("is-active");
  playerOverlay.setAttribute("aria-hidden", "true");
  playerOverlay.style.opacity = "0";
  playerOverlay.style.visibility = "hidden";
  playerOverlay.style.pointerEvents = "none";
  stopPlaybackLoop();
}

function togglePlay() {
  state.playing = !state.playing;
  if (playerPlay) {
    playerPlay.textContent = state.playing ? "Pause" : "Play";
    playerPlay.classList.toggle("is-playing", state.playing);
    playerPlay.setAttribute("aria-label", state.playing ? "Pause" : "Play");
  }
  if (state.playing) {
    startPlaybackLoop();
  } else {
    stopPlaybackLoop();
  }
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = String(Math.floor(seconds % 60)).padStart(2, "0");
  return `${mins}:${secs}`;
}

function syncPlaybackUI() {
  if (!playerRange) return;
  const duration = state.playback.duration || 1;
  const current = Math.min(state.playback.currentTime, duration);
  const percent = Math.floor((current / duration) * 100);
  playerRange.value = percent;
  if (playerTime) playerTime.textContent = formatTime(current);
  if (playerDuration) playerDuration.textContent = formatTime(duration);
}

function playbackTick(timestamp) {
  if (!state.playing) return;
  if (!state.playback.lastTick) {
    state.playback.lastTick = timestamp;
  }
  const delta = (timestamp - state.playback.lastTick) / 1000;
  state.playback.lastTick = timestamp;
  state.playback.currentTime += delta;
  if (state.playback.currentTime >= state.playback.duration) {
    if (state.playback.repeat) {
      state.playback.currentTime = 0;
    } else {
      state.playback.currentTime = state.playback.duration;
      state.playing = false;
      if (playerPlay) {
        playerPlay.textContent = "Play";
        playerPlay.classList.remove("is-playing");
        playerPlay.setAttribute("aria-label", "Play");
      }
      syncPlaybackUI();
      stopPlaybackLoop();
      return;
    }
  }
  syncPlaybackUI();
  state.playback.rafId = requestAnimationFrame(playbackTick);
}

function startPlaybackLoop() {
  if (state.playback.rafId) return;
  state.playback.lastTick = 0;
  state.playback.rafId = requestAnimationFrame(playbackTick);
}

function stopPlaybackLoop() {
  if (state.playback.rafId) {
    cancelAnimationFrame(state.playback.rafId);
    state.playback.rafId = null;
  }
  state.playback.lastTick = 0;
}

function extractCoverUrl(element) {
  if (!element) return "";
  if (element.tagName === "IMG" && element.src) {
    return element.src;
  }
  const innerImg = element.querySelector && element.querySelector("img");
  if (innerImg && innerImg.src) {
    return innerImg.src;
  }
  if (element.dataset && element.dataset.cover) {
    return element.dataset.cover;
  }
  const style = window.getComputedStyle(element);
  const bg = style.backgroundImage;
  if (!bg || bg === "none") return "";
  return bg.replace(/^url\(["']?/, "").replace(/["']?\)$/, "");
}

function toTrackFromElement(element) {
  const titleEl =
    element.querySelector(".mix-title") ||
    element.querySelector(".release-title") ||
    element.querySelector(".now-title");
  const artistEl =
    element.querySelector(".mix-sub") ||
    element.querySelector(".release-artist-name") ||
    element.querySelector(".now-artist");
  let title = titleEl ? titleEl.textContent.trim() : "Now Playing";
  let artist = artistEl ? artistEl.textContent.trim() : "Spotify Wrapped";
  if (element.classList.contains("mix-tile")) {
    const index = Number(element.dataset.trackIndex || 0) + 1;
    title = element.dataset.trackTitle || `Top Mix ${index || 1}`;
    artist = topMixesTitle ? topMixesTitle.textContent.trim() : artist;
  }
  if (element.dataset && element.dataset.cover) {
    return { title, artist, cover: element.dataset.cover };
  }
  let coverEl =
    element.querySelector(".mix-cover") ||
    element.querySelector(".release-cover") ||
    element.querySelector(".now-cover");
  if (!coverEl && element.classList.contains("mix-tile")) {
    coverEl = element;
  }
  if (!coverEl && element.dataset && element.dataset.cover) {
    return { title, artist, cover: element.dataset.cover };
  }
  const cover = extractCoverUrl(coverEl);
  return { title, artist, cover };
}

function renderTopMixes(images) {
  if (!mixRow) return;
  mixRow.innerHTML = "";
  mixTiles = images.map((url, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "mix-tile";
    tile.dataset.cover = url;
    tile.dataset.trackIndex = String(index);
    tile.dataset.trackTitle = `Top Mix ${index + 1}`;
    const img = document.createElement("img");
    img.src = url;
    img.alt = `Top mix ${index + 1}`;
    img.loading = "eager";
    img.decoding = "async";
    img.className = "tile-img";
    tile.appendChild(img);
    mixRow.appendChild(tile);
    return tile;
  });
}

function playTrackAt(index) {
  const queue = state.playback.queue;
  if (!queue.length) return;
  const clamped = (index + queue.length) % queue.length;
  state.playback.queueIndex = clamped;
  openPlayer(queue[clamped]);
}

function playNextTrack() {
  const queue = state.playback.queue;
  if (!queue.length) return;
  if (state.playback.shuffle) {
    const nextIndex = Math.floor(Math.random() * queue.length);
    playTrackAt(nextIndex);
    return;
  }
  playTrackAt(state.playback.queueIndex + 1);
}

function playPrevTrack() {
  const queue = state.playback.queue;
  if (!queue.length) return;
  if (state.playback.shuffle) {
    const nextIndex = Math.floor(Math.random() * queue.length);
    playTrackAt(nextIndex);
    return;
  }
  playTrackAt(state.playback.queueIndex - 1);
}

function updateTabText(tab) {
  const data = TAB_TEXT[tab] || TAB_TEXT.all;
  mixCards.forEach((card, index) => {
    const title = card.querySelector(".mix-title");
    const sub = card.querySelector(".mix-sub");
    const mixData = data.mixes[index] || data.mixes[data.mixes.length - 1];
    if (title && mixData) title.textContent = mixData.title;
    if (sub && mixData) sub.textContent = mixData.sub;
  });
  if (releaseName) releaseName.textContent = data.release.name;
  if (releaseTitle) releaseTitle.textContent = data.release.title;
  if (releaseArtists) releaseArtists.textContent = data.release.artists;
  if (nowTitle) nowTitle.textContent = data.now.title;
  if (nowArtist) nowArtist.textContent = data.now.artist;
  if (topMixesTitle) topMixesTitle.textContent = data.topTitle;
}

// Cycle gradients so every slide gets a vibrant background.
function pickGradient(index) {
  return gradients[index % gradients.length];
}

// Base slide element with background styling.
function createSlideBase(index, type) {
  const slide = document.createElement("section");
  slide.className = "slide";
  slide.setAttribute("data-index", index);
  if (type) {
    slide.setAttribute("data-type", type);
  }
  const [g1, g2, g3] = pickGradient(index);
  slide.style.setProperty("--grad-1", g1);
  slide.style.setProperty("--grad-2", g2);
  slide.style.setProperty("--grad-3", g3);
  return slide;
}

// Render all slides and initialize the progress bar.
function renderSlides() {
  story.innerHTML = "";
  state.slides.forEach((slideData, index) => {
    const slide = createSlideBase(index, slideData.type);
    slide.appendChild(slideData.content);
    story.appendChild(slide);
  });
  buildProgress();
  goToSlide(0, true);

  // Add click handler to gallery images
  story.querySelectorAll('.slide[data-type="gallery"] img').forEach((img, i) => {
    img.style.cursor = "pointer";
    img.onclick = (e) => {
      e.stopPropagation();
      goToSlide(i + 2); // +2 because slides[0]=intro, slides[1]=total
    };
  });
}

// Build the story-style progress segments at the top.
function buildProgress() {
  progress.innerHTML = "";
  state.slides.forEach((_, index) => {
    const segment = document.createElement("div");
    segment.className = "progress-segment";
    segment.setAttribute("data-index", index);
    progress.appendChild(segment);
  });
}

// Mark segments as completed based on current slide.
function updateProgress() {
  const segments = progress.querySelectorAll(".progress-segment");
  segments.forEach((segment, index) => {
    segment.classList.toggle("active", index <= state.currentIndex);
  });
  if (progressLineFill) {
    const total = state.slides.length || 1;
    const percent = ((state.currentIndex + 1) / total) * 100;
    progressLineFill.style.width = `${percent}%`;
  }
}

// Move the story to the requested slide index.
function goToSlide(index, immediate = false) {
  if (!state.slides.length) return;
  const clamped = Math.max(0, Math.min(index, state.slides.length - 1));
  state.currentIndex = clamped;
  story.style.transition = immediate ? "none" : "";
  story.style.transform = `translateX(-${clamped * 100}vw)`;
  requestAnimationFrame(() => {
    story.style.transition = "";
  });
  updateActiveSlide();
  updateProgress();
  if (state.autoplay && clamped === state.slides.length - 1) {
    toggleAutoplay(false);
  }
  // Show hint only on very first page (index 0)
  const hint = document.querySelector('.hint');
  if (hint) {
    if (clamped === 0) {
      hint.style.display = '';
    } else {
      hint.style.display = 'none';
    }
  }
}

// Toggle active class for entrance animations.
function updateActiveSlide() {
  const slides = story.querySelectorAll(".slide");
  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === state.currentIndex);
  });
}

function nextSlide() {
  goToSlide(state.currentIndex + 1);
}

function prevSlide() {
  goToSlide(state.currentIndex - 1);
}

// Slide content templates.
function buildSlideContent(type, payload = {}) {
  const content = document.createElement("div");
  content.className = "content";

  if (type === "intro") {
    content.innerHTML = `
      <div class="wrap-tag">2025</div>
      <div class="subtitle">Your Photo Wrapped</div>
      <div class="title">A Year In Pictures</div>
      <div class="glass-card">A full-screen recap built from your photos.</div>
    `;
  }

  if (type === "total") {
    content.innerHTML = `
      <div class="subtitle">Total Photos</div>
      <div class="big-number">${payload.total}</div>
      <div class="stat-row">
        <div class="stat-pill">Memories Collected</div>
        <div class="stat-pill">Wrapped Energy</div>
      </div>
      <div class="glass-card">Every shot, every memory, all in one story.</div>
    `;
  }

  if (type === "gallery") {
    // Friendship/school quotes
    const quotes = [
      "Friends make every school day brighter!",
      "Together, we create memories that last a lifetime.",
      "Laughter is louder with friends by your side.",
      "School is better when shared with friends.",
      "From classrooms to canteens, friendship grows.",
      "Best moments are made with best friends.",
      "We may forget lessons, but never the memories.",
      "Friendship is the real subject we all ace.",
      "Here's to the friends who became family at school.",
      "Every hallway holds a story of friendship."
    ];
    const quote = quotes[payload.index % quotes.length];
    content.innerHTML = `
      <div class="subtitle">Highlight ${payload.index + 1}</div>
      <div class="image-frame">
        <img src="${payload.src}" loading="lazy" decoding="async" alt="Uploaded memory ${payload.index + 1}" />
      </div>
      <div class="glass-card" style="margin-top: 12px; padding: 12px; text-align: center; font-style: italic;">${quote}</div>
    `;
  }

  if (type === "collage") {
    const collage = document.createElement("div");
    collage.className = "collage";
    payload.images.forEach((src, index) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `Collage image ${index + 1}`;
      img.loading = "lazy";
      img.decoding = "async";
      collage.appendChild(img);
    });
    content.innerHTML = `
      <div class="wrap-tag">Collage</div>
      <div class="subtitle">Your Grid Moment</div>
      <div class="title">6 Shots, One Feeling</div>
    `;
    content.appendChild(collage);
  }

  if (type === "highlight") {
    content.innerHTML = `
      <div class="wrap-tag">Highlight</div>
      <div class="subtitle">Featured Memory</div>
      <div class="highlight">
        <img src="${payload.src}" loading="lazy" decoding="async" alt="Featured highlight" />
      </div>
      <div class="glass-card">The moment that defined your year.</div>
    `;
  }

  if (type === "closing") {
    content.innerHTML = `
      <div class="subtitle">That Was Your Year</div>
      <div class="title">Thanks for reliving it</div>
      <div class="glass-card">Ready for the next chapter?</div>
    `;
  }

  return content;
}

// Assemble the slide list from uploaded images.
function buildSlidesFromImages(images) {
  const slides = [];
  slides.push({
    type: "intro",
    content: buildSlideContent("intro"),
  });

  slides.push({
    type: "total",
    content: buildSlideContent("total", { total: images.length }),
  });

  images.forEach((src, index) => {
    slides.push({
      type: "gallery",
      content: buildSlideContent("gallery", { src, index }),
    });
  });

  if (images.length >= 4) {
    slides.push({
      type: "collage",
      content: buildSlideContent("collage", { images: images.slice(0, 6) }),
    });
  }

  if (images.length >= 1) {
    const highlightIndex = Math.floor(images.length / 2);
    slides.push({
      type: "highlight",
      content: buildSlideContent("highlight", { src: images[highlightIndex] }),
    });
  }

  slides.push({
    type: "closing",
    content: buildSlideContent("closing"),
  });

  state.slides = slides;
  state.currentIndex = 0;
  renderSlides();
  goToSlide(0, true);
  // Ensure the story container is scrolled to the leftmost position
  if (story && story.scrollTo) {
    story.scrollTo({ left: 0, behavior: 'auto' });
  } else if (story) {
    story.scrollLeft = 0;
  }
}

function renderSearchGrid(images) {
  if (!searchGrid) return;
  searchGrid.innerHTML = "";
  if (!images.length) {
    const empty = document.createElement("div");
    empty.className = "glass-card";
    empty.textContent = "Upload photos to see them here.";
    searchGrid.appendChild(empty);
    return;
  }
  images.forEach((url, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "search-card";
    card.dataset.cover = url;
    card.classList.add("playable");
    card.dataset.trackIndex = String(index);
    card.dataset.trackTitle = `Memory ${index + 1}`;
    const fileName = fileNameFromUrl(url);
    card.dataset.searchText = `${card.dataset.trackTitle} ${fileName}`.toLowerCase();
    const img = document.createElement("img");
    img.src = url;
    img.alt = card.dataset.trackTitle || `Memory ${index + 1}`;
    img.loading = "eager";
    img.decoding = "async";
    img.className = "card-img";
    card.appendChild(img);
    const label = document.createElement("div");
    label.className = "search-card-label";
    label.textContent = `Memory ${index + 1}`;
    card.appendChild(label);
    card.addEventListener("click", () => {
      openPlayer({
        title: card.dataset.trackTitle || `Memory ${index + 1}`,
        artist: "Search",
        cover: url,
      });
    });
    searchGrid.appendChild(card);
  });

  if (searchInput) {
    filterSearchGrid(searchInput.value || "");
  }
}

function filterSearchGrid(query) {
  if (!searchGrid) return;
  const term = query.trim().toLowerCase();
  const cards = searchGrid.querySelectorAll(".search-card");
  cards.forEach((card) => {
    if (!term) {
      card.classList.remove("is-hidden");
      return;
    }
    const text = card.dataset.searchText || "";
    card.classList.toggle("is-hidden", !text.includes(term));
  });
}

function renderProfileHighlights(images) {
  if (!profileHighlights) return;
  profileHighlights.innerHTML = "";
  if (!images.length) {
    const empty = document.createElement("div");
    empty.className = "glass-card";
    empty.textContent = "Upload photos to see highlights.";
    profileHighlights.appendChild(empty);
    return;
  }
  images.forEach((url, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "profile-highlight playable";
    card.dataset.cover = url;
    const img = document.createElement("img");
    img.src = url;
    img.alt = `Profile photo ${index + 1}`;
    img.loading = "eager";
    img.decoding = "async";
    img.className = "highlight-img";
    card.appendChild(img);
    card.addEventListener("click", () => {
      openPlayer({
        title: `Photo ${index + 1}`,
        artist: "Profile",
        cover: url,
      });
    });
    profileHighlights.appendChild(card);
  });
}

async function applyLandingCovers(images) {
  const coverTargets = Array.from(document.querySelectorAll("[data-cover-index]"));
  if (!coverTargets.length) return;

  coverTargets.forEach((el) => {
    el.style.backgroundImage = "";
    el.classList.remove("has-cover");
  });

  const used = new Set();
  const unfilled = [];

  for (const el of coverTargets) {
    const index = Number(el.getAttribute("data-cover-index"));
    if (!Number.isNaN(index) && images[index]) {
      const url = images[index];
      el.dataset.cover = url;
      el.style.backgroundImage = `url("${url}")`;
      el.classList.add("has-cover");
      used.add(url);
      continue;
    }
    unfilled.push(el);
  }

  let imageIndex = 0;
  for (const el of unfilled) {
    let filled = false;
    while (imageIndex < images.length && !filled) {
      const url = images[imageIndex];
      imageIndex += 1;
      if (used.has(url)) {
        continue;
      }
      el.dataset.cover = url;
      el.style.backgroundImage = `url("${url}")`;
      el.classList.add("has-cover");
      used.add(url);
      filled = true;
    }
  }
}

// Convert files into data URLs, then rebuild the story.
function filenameToNumber(name) {
  const match = name.match(/\d+/);
  return match ? parseInt(match[0], 10) : null;
}

function compareFilesByName(a, b) {
  const numA = filenameToNumber(a.name);
  const numB = filenameToNumber(b.name);
  if (numA !== null && numB !== null && numA !== numB) {
    return numA - numB;
  }
  return a.name.localeCompare(b.name, undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

function handleFiles(files) {
  const fileArray = Array.from(files).sort(compareFilesByName);
  if (!fileArray.length) return;

  const readers = fileArray.map(
    (file) =>
      new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      })
  );

  Promise.all(readers).then((results) => {
    state.images = results;
    buildImageSets(results);
    buildSlidesFromImages(results);
    setTab(state.selectedTab);
    renderSearchGrid(results);
    renderProfileHighlights(results);
  });
}

function initializeStory() {
  if (state.initPromise) return state.initPromise;
  state.initPromise = (async () => {
    if (state.initialized) return;
    state.initialized = true;
    if (!AUTO_LOAD.enabled) {
      buildSlidesFromImages([]);
      applyLandingCovers([]);
      return;
    }
    const immediateList = AUTO_LOAD.fileList?.length ? AUTO_LOAD.fileList.slice() : [];
    const hadImmediate = applyImageList(immediateList);

    const listFromJson = await loadImageList();
    if (listFromJson && listFromJson.length) {
      applyImageList(listFromJson);
      return;
    }

    if (!hadImmediate) {
      const samplePath = AUTO_LOAD.fileList?.[0] || "img1/001.jpg";
      await chooseBaseUrl(samplePath);
      const loadedUrls = await loadAutoImages();
      if (loadedUrls.length) {
        applyImageList(loadedUrls);
        return;
      }
      buildSlidesFromImages([]);
      applyLandingCovers([]);
      renderSearchGrid([]);
      renderProfileHighlights([]);
    }
  })();
  return state.initPromise;
}

// Auto-play logic for hands-free viewing.
function toggleAutoplay(force) {
  const nextState = typeof force === "boolean" ? force : !state.autoplay;
  state.autoplay = nextState;
  playPauseBtn.setAttribute("aria-label", nextState ? "Pause slideshow" : "Play slideshow");
  playPauseBtn.classList.toggle("is-playing", nextState);

  // Update all caption inputs on autoplay toggle
  setTimeout(() => {
    document.querySelectorAll('.caption-input').forEach(textarea => {
      const display = textarea.parentElement.querySelector('.caption-display');
      if (state.autoplay === false) {
        textarea.style.display = '';
        display.style.display = 'none';
      } else {
        textarea.style.display = 'none';
        display.style.display = '';
      }
    });
  }, 0);
  if (nextState) {
    state.autoplayId = setInterval(() => {
      if (state.currentIndex < state.slides.length - 1) {
        nextSlide();
      } else {
        toggleAutoplay(false);
      }
    }, 3500);
  } else if (state.autoplayId) {
    clearInterval(state.autoplayId);
    state.autoplayId = null;
  }
}

// Generate a simple text recap for download.
function downloadRecap() {
  if (!state.images.length) return;
  const lines = [
    "Your 2025 Photo Wrapped",
    `Total photos: ${state.images.length}`,
    `Total slides: ${state.slides.length}`,
    "Thanks for reliving your year!",
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "photo-wrapped-recap.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

// --- SHARE BUTTON FUNCTIONALITY ---
if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    // Find the current slide's image (gallery or highlight)
    const currentSlide = state.slides[state.currentIndex];
    let imgUrl = null;
    if (currentSlide && currentSlide.content) {
      const img = currentSlide.content.querySelector("img");
      if (img && img.src) imgUrl = img.src;
    }
    if (imgUrl) {
      // Try Web Share API first
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Photo Wrapped",
            text: "Check out my photo!",
            url: imgUrl
          });
          return;
        } catch (e) {}
      }
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(imgUrl);
        showToast("Image link copied!");
      } catch (e) {
        alert("Image link: " + imgUrl);
      }
    } else {
      showToast("No image to share on this slide.");
    }
  });
}

// --- TOAST FUNCTION ---
function showToast(msg) {
  let toast = document.getElementById("copiedToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "copiedToast";
    toast.style.position = "fixed";
    toast.style.bottom = "80px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.background = "#222";
    toast.style.color = "#fff";
    toast.style.padding = "10px 22px";
    toast.style.borderRadius = "20px";
    toast.style.fontSize = "1rem";
    toast.style.zIndex = "99999";
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";
  setTimeout(() => { toast.style.opacity = "0"; }, 1800);
}

// --- SAVE JPG/PDF OF CURRENT SLIDE IMAGE ---
function downloadRecapImage() {
  // Try to get the current slide's image
  const currentSlide = state.slides[state.currentIndex];
  let imgUrl = null;
  if (currentSlide && currentSlide.content) {
    const img = currentSlide.content.querySelector("img");
    if (img && img.src) imgUrl = img.src;
  }
  if (imgUrl) {
    // Draw image, background, and quote on canvas
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = function() {
      const width = 1080, height = 1920;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      // Gradient background (same as recap)
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#00f5a0");
      gradient.addColorStop(0.5, "#00d9f5");
      gradient.addColorStop(1, "#7b2ff7");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
      ctx.fillRect(0, 0, width, height);
      // Draw image centered
      const imgH = height - 320;
      ctx.drawImage(img, 0, 80, width, imgH);
      // Draw random quote (same as in buildSlideContent)
      const quotes = [
        "Friends make every school day brighter!",
        "Together, we create memories that last a lifetime.",
        "Laughter is louder with friends by your side.",
        "School is better when shared with friends.",
        "From classrooms to canteens, friendship grows.",
        "Best moments are made with best friends.",
        "We may forget lessons, but never the memories.",
        "Friendship is the real subject we all ace.",
        "Here's to the friends who became family at school.",
        "Every hallway holds a story of friendship."
      ];
      const idx = state.currentIndex - 2;
      const quote = quotes[(idx >= 0 ? idx : 0) % quotes.length];
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(0, height - 120, width, 120);
      ctx.font = 'italic bold 40px Arial';
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.fillText(quote, width/2, height - 60);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "photo-wrapped.jpg";
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(link.href);
        showToast("Image saved!");
      }, "image/jpeg", 0.92);
    };
    img.src = imgUrl;
    return;
  }
  // fallback to original recap image
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#00f5a0");
  gradient.addColorStop(0.5, "#00d9f5");
  gradient.addColorStop(1, "#7b2ff7");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 72px 'Arial Black', Arial, sans-serif";
  ctx.fillText("Your 2025", 90, 220);
  ctx.font = "700 96px 'Arial Black', Arial, sans-serif";
  ctx.fillText("Photo Wrapped", 90, 320);
  ctx.font = "600 56px 'Arial Black', Arial, sans-serif";
  ctx.fillStyle = "#0bff72";
  ctx.fillText(String(state.images.length), 90, 450);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 36px Arial, sans-serif";
  ctx.fillText("Total Photos", 90, 500);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "photo-wrapped.jpg";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
  }, "image/jpeg", 0.92);
}

function downloadRecapPdf() {
  // Try to get the current slide's image
  const currentSlide = state.slides[state.currentIndex];
  let imgUrl = null;
  if (currentSlide && currentSlide.content) {
    const img = currentSlide.content.querySelector("img");
    if (img && img.src) imgUrl = img.src;
  }
  const win = window.open("", "_blank");
  if (!win) return;
  let caption = (window.state && window.state.captions && window.state.captions[state.currentIndex - 2]) || "";
  win.document.write(`
    <html>
      <head>
        <title>Photo Wrapped PDF</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; }
          h1 { font-size: 28px; margin-bottom: 8px; }
          p { margin: 6px 0; }
          img { max-width: 100%; border-radius: 18px; margin: 18px 0; }
          .caption { background: #222; color: #fff; padding: 16px; border-radius: 12px; margin-top: 10px; font-size: 1.2em; text-align: center; }
        </style>
      </head>
      <body>
        <h1>Your 2025 Photo Wrapped</h1>
        ${imgUrl ? `<img src="${imgUrl}" alt="Photo" />` : ""}
        ${caption ? `<div class="caption">${caption}</div>` : ""}
        <p>Total photos: ${state.images.length}</p>
        <p>Total slides: ${state.slides.length}</p>
        <p>Thanks for reliving your year!</p>
      </body>
    </html>
  `);
  win.document.close();
  win.focus();
  win.print();
}

async function enterStory() {
  if (!state.initPromise) {
    initializeStory();
  }
  if (state.initPromise) {
    await state.initPromise;
  }
  landing.classList.add("is-hidden");
  document.body.classList.add("in-story");
  document.body.classList.remove("has-now-playing");
  syncNavVisibility();
  if (searchView) {
    searchView.classList.remove("is-active");
  }
  if (profileView) {
    profileView.classList.remove("is-active");
  }
  storyView.classList.add("is-active");
  if (storyHud) {
    storyHud.classList.add("is-active");
  }
  if (state.slides.length) {
    // Always start at the intro slide (index 0)
    state.currentIndex = 0;
    goToSlide(0, true);
    // Disable autoplay to prevent auto-advance
    state.autoplay = false;
    if (typeof toggleAutoplay === 'function') toggleAutoplay(false);
    // Block any pending timers or auto-advance
    if (window.storyAdvanceTimer) {
      clearTimeout(window.storyAdvanceTimer);
      window.storyAdvanceTimer = null;
    }
  }
  forceMobileUi();
}

function exitStory() {
  landing.classList.remove("is-hidden");
  storyView.classList.remove("is-active");
  document.body.classList.remove("in-story");
  syncNowPlayingState("home");
  syncNavVisibility();
  if (storyHud) {
    storyHud.classList.remove("is-active");
  }
  toggleAutoplay(false);
  forceMobileUi();
}

function setView(view) {
  const showSearch = view === "search";
  const showProfile = view === "profile";
  if (landing) {
    landing.classList.toggle("is-hidden", showSearch || showProfile);
  }
  if (searchView) {
    searchView.classList.toggle("is-active", showSearch);
  }
  if (profileView) {
    profileView.classList.toggle("is-active", showProfile);
  }
  document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === view);
  });
  syncNowPlayingState(view);
  syncNavVisibility();
  forceMobileUi();
}

function syncNowPlayingState(view) {
  const showHome = !view || view === "home";
  const hasNow = !!document.querySelector(".now-playing");
  document.body.classList.toggle("has-now-playing", showHome && hasNow);
}

function bindNavHandlers() {
  document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
    if (item.dataset.bound === "true") return;
    item.dataset.bound = "true";
    item.addEventListener("click", () => {
      const view = item.dataset.view || "home";
      if (storyView.classList.contains("is-active")) {
        exitStory();
      }
      setView(view);
    });
  });
}

// UI events.
fileInput.addEventListener("change", (event) => {
  handleFiles(event.target.files);
});

startButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    enterStory();
  });
});

document.querySelectorAll(".chip[data-tab]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const tab = chip.getAttribute("data-tab");
    setTab(tab);
  });
});

bindNavHandlers();

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    filterSearchGrid(event.target.value || "");
  });
}

const playableSelectors = [
  ".mix-card:not(.wrapped-card)",
  ".release-card",
  ".mix-tile",
  ".now-playing",
];

function handlePlayableClick(event) {
  if (!landing || landing.classList.contains("is-hidden")) return;
  const playable = event.target.closest(playableSelectors.join(","));
  if (!playable) return;
  event.preventDefault();
  const track = toTrackFromElement(playable);
  openPlayer(track);
}

function attachPlayHandlers() {
  document.querySelectorAll(playableSelectors.join(",")).forEach((item) => {
    item.classList.add("playable");
    item.onclick = (event) => {
      event.preventDefault();
      const track = toTrackFromElement(item);
      openPlayer(track);
    };
  });
}

attachPlayHandlers();

if (landing) {
  landing.addEventListener("click", handlePlayableClick, true);
}

if (playerClose) {
  playerClose.addEventListener("click", closePlayer);
}

if (playerOverlay) {
  playerOverlay.addEventListener("click", (event) => {
    if (event.target === playerOverlay) {
      closePlayer();
    }
  });
}

if (playerPlay) {
  playerPlay.addEventListener("click", togglePlay);
}

if (playerShuffle) {
  playerShuffle.addEventListener("click", () => {
    state.playback.shuffle = !state.playback.shuffle;
    playerShuffle.classList.toggle("is-active", state.playback.shuffle);
  });
}

if (playerRepeat) {
  playerRepeat.addEventListener("click", () => {
    state.playback.repeat = !state.playback.repeat;
    playerRepeat.classList.toggle("is-active", state.playback.repeat);
  });
}

if (playerNext) {
  playerNext.addEventListener("click", () => {
    playNextTrack();
  });
}

if (playerPrev) {
  playerPrev.addEventListener("click", () => {
    playPrevTrack();
  });
}

if (playerRange) {
  playerRange.addEventListener("input", () => {
    const value = Number(playerRange.value);
    const totalSeconds = state.playback.duration || 210;
    const currentSeconds = Math.floor((value / 100) * totalSeconds);
    state.playback.currentTime = currentSeconds;
    syncPlaybackUI();
  });
}

prevBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  prevSlide();
});

nextBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  nextSlide();
});

playPauseBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleAutoplay();
});

if (downloadBtn && saveMenu) {
  downloadBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = saveMenu.classList.toggle("is-open");
    saveMenu.setAttribute("aria-hidden", String(!open));
  });

  saveMenu.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-format]");
    if (!button) return;
    const format = button.dataset.format;
    if (format === "jpg") {
      downloadRecapImage();
    }
    saveMenu.classList.remove("is-open");
    saveMenu.setAttribute("aria-hidden", "true");
  });
}

document.addEventListener("click", (event) => {
  if (!saveMenu || !downloadBtn) return;
  if (saveMenu.contains(event.target) || downloadBtn.contains(event.target)) return;
  saveMenu.classList.remove("is-open");
  saveMenu.setAttribute("aria-hidden", "true");
});

if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    // Find the current slide's image (gallery or highlight)
    const currentSlide = state.slides[state.currentIndex];
    let imgUrl = null;
    if (currentSlide && currentSlide.content) {
      const img = currentSlide.content.querySelector("img");
      if (img && img.src) imgUrl = img.src;
    }
    if (imgUrl) {
      // Try Web Share API first
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Photo Wrapped",
            text: "Check out my photo!",
            url: imgUrl
          });
          return;
        } catch (e) {}
      }
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(imgUrl);
        showToast("Image link copied!");
      } catch (e) {
        alert("Image link: " + imgUrl);
      }
    } else {
      showToast("No image to share on this slide.");
    }
  });
}

// --- TOAST FUNCTION ---
function showToast(msg) {
  let toast = document.getElementById("copiedToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "copiedToast";
    toast.style.position = "fixed";
    toast.style.bottom = "80px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.background = "#222";
    toast.style.color = "#fff";
    toast.style.padding = "10px 22px";
    toast.style.borderRadius = "20px";
    toast.style.fontSize = "1rem";
    toast.style.zIndex = "99999";
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";
  setTimeout(() => { toast.style.opacity = "0"; }, 1800);
}

// --- SAVE JPG/PDF OF CURRENT SLIDE IMAGE ---
function downloadRecapImage() {
  // Try to get the current slide's image
  const currentSlide = state.slides[state.currentIndex];
  let imgUrl = null;
  if (currentSlide && currentSlide.content) {
    const img = currentSlide.content.querySelector("img");
    if (img && img.src) imgUrl = img.src;
  }
  if (imgUrl) {
    // Download the image directly
    const link = document.createElement("a");
    link.href = imgUrl;
    link.download = "photo-wrapped.jpg";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
    showToast("Image saved!");
    return;
  }
  // fallback to original recap image
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#00f5a0");
  gradient.addColorStop(0.5, "#00d9f5");
  gradient.addColorStop(1, "#7b2ff7");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 72px 'Arial Black', Arial, sans-serif";
  ctx.fillText("Your 2025", 90, 220);
  ctx.font = "700 96px 'Arial Black', Arial, sans-serif";
  ctx.fillText("Photo Wrapped", 90, 320);
  ctx.font = "600 56px 'Arial Black', Arial, sans-serif";
  ctx.fillStyle = "#0bff72";
  ctx.fillText(String(state.images.length), 90, 450);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 36px Arial, sans-serif";
  ctx.fillText("Total Photos", 90, 500);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "photo-wrapped.jpg";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
  }, "image/jpeg", 0.92);
}

function downloadRecapPdf() {
  // Try to get the current slide's image
  const currentSlide = state.slides[state.currentIndex];
  let imgUrl = null;
  if (currentSlide && currentSlide.content) {
    const img = currentSlide.content.querySelector("img");
    if (img && img.src) imgUrl = img.src;
  }
  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(`
    <html>
      <head>
        <title>Photo Wrapped PDF</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; }
          h1 { font-size: 28px; margin-bottom: 8px; }
          p { margin: 6px 0; }
          img { max-width: 100%; border-radius: 18px; margin: 18px 0; }
        </style>
      </head>
      <body>
        <h1>Your 2025 Photo Wrapped</h1>
        ${imgUrl ? `<img src="${imgUrl}" alt="Photo" />` : ""}
        <p>Total photos: ${state.images.length}</p>
        <p>Total slides: ${state.slides.length}</p>
        <p>Thanks for reliving your year!</p>
      </body>
    </html>
  `);
  win.document.close();
  win.focus();
  win.print();
}

document.addEventListener("keydown", (event) => {
  if (playerOverlay && playerOverlay.classList.contains("is-active")) {
    if (event.key === "Escape") {
      closePlayer();
      return;
    }
  }
  if (!storyView.classList.contains("is-active")) return;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    nextSlide();
  }
  if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    prevSlide();
  }
  if (event.key === "Escape") {
    exitStory();
  }
});

document.addEventListener("click", (event) => {
  if (!storyView.classList.contains("is-active")) return;
  if (event.target.closest(".controls") || event.target.closest(".uploader")) {
    return;
  }
  nextSlide();
});

document.addEventListener("wheel", (event) => {
  if (!storyView.classList.contains("is-active")) return;
  if (state.wheelLocked) return;
  state.wheelLocked = true;
  const primary = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  if (primary > 0) {
    nextSlide();
  } else {
    prevSlide();
  }
  setTimeout(() => {
    state.wheelLocked = false;
  }, 700);
});

let touchStartX = 0;
document.addEventListener("touchstart", (event) => {
  if (!storyView.classList.contains("is-active")) return;
  touchStartX = event.touches[0].clientX;
});

document.addEventListener("touchend", (event) => {
  if (!storyView.classList.contains("is-active")) return;
  const touchEndX = event.changedTouches[0].clientX;
  if (touchStartX - touchEndX > 40) {
    nextSlide();
  }
  if (touchEndX - touchStartX > 40) {
    prevSlide();
  }
});

updateStatusTime();
setInterval(updateStatusTime, 30000);
const initPromise = initializeStory();
syncNowPlayingState("home");
syncNavVisibility();
forceMobileUi();
if (initPromise && typeof initPromise.then === "function") {
  initPromise.then(() => {
    setTab(state.selectedTab);
    syncNavVisibility();
  });
}
window.addEventListener("load", forceMobileUi);
window.addEventListener("resize", forceMobileUi);
