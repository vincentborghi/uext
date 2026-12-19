const DEFAULT_BNF_PROXY = '';

const FIP_STATIONS = {
  fip: {
    id: 'fip',
    name: 'FIP Direct',
    stationId: 7,
    hlsUrl: 'https://stream.radiofrance.fr/fip/fip_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fip-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fip-midfi.mp3',
    pullId: 7,
    tag: 'fip',
    webUrl: 'https://www.radiofrance.fr/fip'
  },
  fip_nouveautes: {
    id: 'fip_nouveautes',
    name: 'FIP Nouveautes',
    stationId: 70,
    hlsUrl: 'https://stream.radiofrance.fr/fipnouveautes/fipnouveautes_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipnouveautes-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipnouveautes-midfi.mp3',
    pullId: 70,
    tag: 'fip-nouveautes',
    webUrl: 'https://www.radiofrance.fr/fip/radio-nouveautes'
  },
  fip_cultes: {
    id: 'fip_cultes',
    name: 'FIP Cultes',
    stationId: 709,
    hlsUrl: 'https://stream.radiofrance.fr/fipcultes/fipcultes_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipcultes-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipculte-midfi.mp3',
    pullId: null,
    tag: 'fip-culte',
    webUrl: 'https://www.radiofrance.fr/fip/radio-cultes'
  },
  fip_sacre_francais: {
    id: 'fip_sacre_francais',
    name: 'FIP Sacre Francais',
    stationId: 96,
    hlsUrl: 'https://stream.radiofrance.fr/fipsacrefrancais/fipsacrefrancais_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipsacrefrancais-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipsacrefrancais-midfi.mp3',
    pullId: null,
    tag: 'fip-sacre-francais',
    webUrl: 'https://www.radiofrance.fr/fip/radio-sacre-francais'
  },
  fip_jazz: {
    id: 'fip_jazz',
    name: 'FIP Jazz',
    stationId: 65,
    hlsUrl: 'https://stream.radiofrance.fr/fipjazz/fipjazz_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipjazz-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipjazz-midfi.mp3',
    pullId: 65,
    tag: 'fip-jazz',
    webUrl: 'https://www.radiofrance.fr/fip/radio-jazz'
  },
  fip_monde: {
    id: 'fip_monde',
    name: 'FIP Monde',
    stationId: 69,
    hlsUrl: 'https://stream.radiofrance.fr/fipworld/fipworld_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipworld-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipworld-midfi.mp3',
    pullId: 69,
    tag: 'fip-monde',
    webUrl: 'https://www.radiofrance.fr/fip/radio-monde'
  },
  fip_latines: {
    id: 'fip_latines',
    name: 'FIP Latines',
    stationId: 712,
    hlsUrl: 'https://stream.radiofrance.fr/fiplatines/fiplatines_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fiplatines-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fiplatines-midfi.mp3',
    pullId: null,
    tag: 'fip-latines',
    webUrl: 'https://www.radiofrance.fr/fip/radio-latines'
  },
  fip_rock: {
    id: 'fip_rock',
    name: 'FIP Rock',
    stationId: 64,
    hlsUrl: 'https://stream.radiofrance.fr/fiprock/fiprock_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fiprock-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fiprock-midfi.mp3',
    pullId: 64,
    tag: 'fip-rock',
    webUrl: 'https://www.radiofrance.fr/fip/radio-rock'
  },
  fip_reggae: {
    id: 'fip_reggae',
    name: 'FIP Reggae',
    stationId: 71,
    hlsUrl: 'https://stream.radiofrance.fr/fipreggae/fipreggae_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipreggae-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipreggae-midfi.mp3',
    pullId: 71,
    tag: 'fip-reggae',
    webUrl: 'https://www.radiofrance.fr/fip/radio-reggae'
  },
  fip_groove: {
    id: 'fip_groove',
    name: 'FIP Groove',
    stationId: 66,
    hlsUrl: 'https://stream.radiofrance.fr/fipgroove/fipgroove_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipgroove-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipgroove-midfi.mp3',
    pullId: 66,
    tag: 'fip-groove',
    webUrl: 'https://www.radiofrance.fr/fip/radio-groove'
  },
  fip_pop: {
    id: 'fip_pop',
    name: 'FIP Pop',
    stationId: 78,
    hlsUrl: 'https://stream.radiofrance.fr/fippop/fippop_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fippop-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fippop-midfi.mp3',
    pullId: null,
    tag: 'fip-pop',
    webUrl: 'https://www.radiofrance.fr/fip/radio-pop'
  },
  fip_metal: {
    id: 'fip_metal',
    name: 'FIP Metal',
    stationId: 77,
    hlsUrl: 'https://stream.radiofrance.fr/fipmetal/fipmetal_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipmetal-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipmetal-midfi.mp3',
    pullId: 77,
    tag: 'fip-metal',
    webUrl: 'https://www.radiofrance.fr/fip/radio-metal'
  }
};

// Centralized HLS + Icecast fallback audio state (procedural helpers)
let fipHlsInstance = null;
let fipAudioIsPlaying = false;
let fipPlaybackSessionId = 0;
let fipActiveStreamMode = "";

function isFipAudioPlaying(audioEl) {
  return Boolean(fipAudioIsPlaying || (audioEl && !audioEl.paused));
}

function destroyFipHlsInstance() {
  if (fipHlsInstance) {
    try {
      fipHlsInstance.destroy();
    } catch (err) {
      console.warn("HLS destroy error:", err);
    }
    fipHlsInstance = null;
  }
}

function stopFipAudioStream(audioEl) {
  fipPlaybackSessionId += 1;
  fipAudioIsPlaying = false;
  fipActiveStreamMode = "";
  destroyFipHlsInstance();
  if (!audioEl) return;
  audioEl.onerror = null;
  audioEl.pause();
  audioEl.removeAttribute("src");
  audioEl.load();
}

function playDirectFipStream(audioEl, url, fallbackUrl, sessionId, modeLabel) {
  if (!audioEl || !url || sessionId !== fipPlaybackSessionId) return;
  destroyFipHlsInstance();
  fipActiveStreamMode = modeLabel || "aac";

  audioEl.onerror = () => {
    if (sessionId !== fipPlaybackSessionId) return;
    if (fallbackUrl && fallbackUrl !== url) {
      console.warn(`FIP ${fipActiveStreamMode} stream failed, falling back to mp3:`, fallbackUrl);
      playDirectFipStream(audioEl, fallbackUrl, "", sessionId, "mp3");
    } else {
      console.warn(`FIP ${fipActiveStreamMode} stream failed with no fallback:`, url);
    }
  };

  audioEl.src = url;
  const playPromise = audioEl.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch((err) => {
      if (err && err.name === "AbortError") return;
      console.warn(`Audio ${fipActiveStreamMode} play error:`, err);
    });
  }
}

function startFipAudioStream(audioEl, station) {
  if (!audioEl || !station) return;
  const sessionId = ++fipPlaybackSessionId;
  fipAudioIsPlaying = true;
  destroyFipHlsInstance();
  audioEl.onerror = null;

  if (station.hlsUrl && typeof window.Hls === "function" && window.Hls.isSupported()) {
    fipActiveStreamMode = "hls";
    const hls = new window.Hls({
      enableWorker: false,
      lowLatencyMode: false,
      liveSyncDurationCount: 2,
      liveMaxLatencyDurationCount: 5,
      maxBufferLength: 16,
      maxMaxBufferLength: 30,
      backBufferLength: 10,
      manifestLoadingTimeOut: 8000,
      fragLoadingTimeOut: 10000
    });
    fipHlsInstance = hls;

    let retriedNetwork = false;
    let retriedMedia = false;
    let didInitialLiveSeek = false;

    hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
      if (sessionId !== fipPlaybackSessionId || fipHlsInstance !== hls) return;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch((err) => {
          if (err && err.name === "AbortError") return;
          console.warn("Audio HLS play error:", err);
        });
      }
    });

    // Override #EXT-X-START:TIME-OFFSET=0 so playback joins near the live edge
    hls.on(window.Hls.Events.FRAG_BUFFERED, () => {
      if (didInitialLiveSeek || sessionId !== fipPlaybackSessionId || fipHlsInstance !== hls) return;
      if (
        Number.isFinite(hls.liveSyncPosition) &&
        hls.liveSyncPosition > 0 &&
        audioEl.currentTime < hls.liveSyncPosition - 6
      ) {
        didInitialLiveSeek = true;
        audioEl.currentTime = hls.liveSyncPosition;
      }
    });

    hls.on(window.Hls.Events.ERROR, (_event, data) => {
      if (!data || !data.fatal) return;
      if (sessionId !== fipPlaybackSessionId || fipHlsInstance !== hls) return;

      if (data.type === window.Hls.ErrorTypes.NETWORK_ERROR && !retriedNetwork) {
        retriedNetwork = true;
        console.warn("FIP HLS network error, retrying once:", data.details || "");
        hls.startLoad();
        return;
      }
      if (data.type === window.Hls.ErrorTypes.MEDIA_ERROR && !retriedMedia) {
        retriedMedia = true;
        console.warn("FIP HLS media error, recovering once:", data.details || "");
        hls.recoverMediaError();
        return;
      }

      console.warn("FIP HLS fatal error, falling back to Icecast AAC:", data.type, data.details || "");
      playDirectFipStream(audioEl, station.streamUrl, station.fallbackStreamUrl, sessionId, "aac");
    });

    hls.loadSource(station.hlsUrl);
    hls.attachMedia(audioEl);
    return;
  }

  if (station.hlsUrl && audioEl.canPlayType && audioEl.canPlayType("application/vnd.apple.mpegurl")) {
    playDirectFipStream(audioEl, station.hlsUrl, station.streamUrl, sessionId, "hls");
    return;
  }

  playDirectFipStream(audioEl, station.streamUrl, station.fallbackStreamUrl, sessionId, "aac");
}

window.addEventListener("pagehide", () => {
  destroyFipHlsInstance();
  if (typeof hideFipStationPeek === "function") {
    hideFipStationPeek(true);
  }
});

let currentStationKey = 'fip';

function getActiveStation() {
  return FIP_STATIONS[currentStationKey] || FIP_STATIONS.fip;
}

let currentFipTrack = null;
let fipAntiRapEnabled = false;
let fipAutoCheckTimer = null;
let fipIsSwitching = false;
let fipLastSkippedTrack = null;
let fipLastSkippedFromStation = null;
let fipCheckSequence = 0;
let fipPreviewInterval = null;
let fipPreviewStationKey = null;
let fipPreviewRemainingSec = 0;
let fipPreviewWasPlaying = false;
let fipLyricsSyncInterval = null;
let fipLyricsParsedLines = [];
let fipLyricsTrackStartTs = 0;
let fipLyricsOffsetSec = 0;
let fipLyricsAutoScroll = true;
let fipLyricsSearchMode = "chanson";
let fipLyricsTranslateEnToFr = false;
let fipLyricsTranslateFrToEn = false;
let fipLastLyricsRenderData = null;
let fipLyricsActiveIndex = -1;
const FIP_TRANS_CACHE_LIMIT = 100;
let fipLyricsCurrentTrackKey = "";
let fipLyricsLoadingTrackKey = "";
let fipLyricsRequestSeq = 0;
const FIP_PREVIEW_SECONDS = 10;
const FIP_RAP_CACHE_LIMIT = 500;
let activeTabInfo = null;
let currentLibrary = [];
let detectedEvents = [];
let trackModalInstance = null;
let parametersModalInstance = null;

async function getTargetTab() {
  const isStandalone = window.location.search.includes('mode=window') ||
                       (window.location.protocol === 'chrome-extension:' && (window.outerWidth > 800 || window.outerHeight > 620));

  if (!isStandalone) {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab && tab.url && !tab.url.startsWith('chrome-extension://')) {
        return tab;
      }
    } catch (e) {
      console.warn('Error querying active tab in current window:', e);
    }
  }

  try {
    const normalWindows = await chrome.windows.getAll({ windowTypes: ['normal'], populate: true });
    normalWindows.sort((a, b) => (b.focused ? 1 : 0) - (a.focused ? 1 : 0));
    for (const win of normalWindows) {
      if (win.tabs && win.tabs.length > 0) {
        const activeTab = win.tabs.find((t) => t.active && t.url && !t.url.startsWith('chrome-extension://'));
        if (activeTab) return activeTab;
      }
    }
  } catch (e) {
    console.warn('Error finding active tab in normal windows:', e);
  }

  try {
    const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    if (tab && tab.url && !tab.url.startsWith('chrome-extension://')) {
      return tab;
    }
  } catch (e) {
    console.warn('Error querying last focused window tab:', e);
  }

  return null;
}

async function initStandaloneWindowMode() {
  const urlParams = new URLSearchParams(window.location.search);
  const isWindowMode = urlParams.get('mode') === 'window';
  const isDetached = isWindowMode || (window.location.protocol === 'chrome-extension:' && (window.outerWidth > 800 || window.outerHeight > 620));

  const popoutBtn = document.getElementById('btn-popout-window');
  const popoutText = document.getElementById('popout-btn-text');
  const chkAlwaysWindow = document.getElementById('chk-always-window');

  if (isDetached) {
    document.body.classList.add('standalone-window');
    if (popoutText) popoutText.textContent = 'New Tab';
    if (popoutBtn) {
      popoutBtn.title = 'Open My Extras in a browser tab';
      popoutBtn.addEventListener('click', () => {
        chrome.tabs.create({ url: chrome.runtime.getURL('popup/popup.html?mode=window') });
      });
    }
  } else {
    const settings = await chrome.storage.local.get({ alwaysOpenAsWindow: true });
    if (settings.alwaysOpenAsWindow) {
      await openStandaloneWindow();
      return false;
    }

    if (popoutBtn) {
      popoutBtn.addEventListener('click', openStandaloneWindow);
    }
  }

  if (chkAlwaysWindow) {
    const settings = await chrome.storage.local.get({ alwaysOpenAsWindow: true });
    chkAlwaysWindow.checked = Boolean(settings.alwaysOpenAsWindow);
    chkAlwaysWindow.addEventListener('change', async (e) => {
      await chrome.storage.local.set({ alwaysOpenAsWindow: e.target.checked });
    });
  }

  const closeBtn = document.getElementById('btn-close-app');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      window.close();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.querySelector('.modal.show')) {
      window.close();
    }
  });
  return true;
}

async function openStandaloneWindow() {
  await chrome.windows.create({
    url: chrome.runtime.getURL('popup/popup.html?mode=window'),
    type: 'popup',
    width: 960,
    height: 850
  });
  window.close();
}

document.addEventListener('DOMContentLoaded', async () => {
  const shouldContinue = await initStandaloneWindowMode();
  if (!shouldContinue) return;
  const initialThemeCfg = window.GuiThemeEngine
    ? await window.GuiThemeEngine.loadGuiThemeConfig()
    : null;
  setupNavigation();
  setupStarRatingListeners();
  await setupFipModule();
  setupLibraryModule();
  setupEventsModule();
  setupBnfModule();
  setupParametersModule();
  setupGuiTunerModule(initialThemeCfg);

  if (window.bootstrap && window.bootstrap.Modal) {
    const modalEl = document.getElementById('trackModal');
    trackModalInstance = new bootstrap.Modal(modalEl);
    const paramsModalEl = document.getElementById('parametersModal');
    if (paramsModalEl) {
      parametersModalInstance = new bootstrap.Modal(paramsModalEl);
    }
  }

  await loadActiveTabInfo();
  await refreshCalendarExtractionFromTab();
  await loadLibrary();
});

async function loadActiveTabInfo() {
  try {
    const tab = await getTargetTab();
    if (tab) {
      activeTabInfo = tab;
      const bnfUrlEl = document.getElementById("bnf-current-url");
      if (bnfUrlEl) {
        bnfUrlEl.textContent = tab.url || "No active URL";
      }

      // Check for pending calendar selection from context menu
      const storageRes = await chrome.storage.local.get({ pendingCalendarSelection: "" });
      let pendingSel = (storageRes.pendingCalendarSelection || "").trim();
      if (pendingSel) {
        await chrome.storage.local.remove("pendingCalendarSelection");
      }

      // Try smart page extraction on the active tab
      if (tab.url && !tab.url.startsWith("chrome://") && !tab.url.startsWith("edge://")) {
        try {
          const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: runSmartPageExtractor,
            args: [false]
          });
          const pageData = results?.[0]?.result || {};

          if (pendingSel) {
            pageData.selection = pendingSel;
            pageData.sample = pendingSel;
            const targetBtn = document.querySelector('#nav-tabs button[data-bs-target="#tab-events"]');
            if (targetBtn && window.bootstrap && window.bootstrap.Tab) {
              bootstrap.Tab.getOrCreateInstance(targetBtn).show();
            }
          }

          updateSelectionBanner(pageData.selection, false);

          const eventTitleEl = document.getElementById("event-input-title");
          const eventLocationEl = document.getElementById("event-input-location");

          if (eventTitleEl && pageData.formattedTitle) {
            eventTitleEl.value = pageData.formattedTitle;
          } else if (eventTitleEl && pageData.title && (!eventTitleEl.value || eventTitleEl.value.startsWith("www."))) {
            eventTitleEl.value = pageData.title;
          }

          if (eventLocationEl && pageData.location) {
            eventLocationEl.value = pageData.location;
          }

          // If structured dates or sample text exists, pre-detect
          if ((pageData.structuredDates && pageData.structuredDates.length > 0) || pageData.sample) {
            detectedEvents = extractDatesFromMetadata(pageData);
            renderDetectedDates();
          }

          // If image page detected, guide user to click AI Smart Scan
          if (pageData.isImagePage || (tab.url && /\.(jpe?g|png|webp|gif|bmp|avif)(\?.*)?$/i.test(tab.url))) {
            const emptyMsg = document.getElementById("events-empty-msg");
            if (emptyMsg && detectedEvents.length === 0) {
              emptyMsg.innerHTML = `<span class="text-primary fw-semibold">Image flyer detected.</span> Click <strong>AI Smart Scan</strong> above to analyze this poster with Gemini Vision.`;
            }
          }
        } catch (e) {
          // Fallback simple title
          const eventTitleEl = document.getElementById("event-input-title");
          if (eventTitleEl && !eventTitleEl.value && tab.title) {
            const isFileTitle = /\.(jpe?g|png|webp|gif|bmp)(\?.*)?$/i.test(tab.title) || /^\d{6,}/.test(tab.title);
            if (!isFileTitle) {
              const cleanTitle = tab.title.replace(/\s*[\-\u2013|].*$/, "").replace(/^concert\s*[:\-]?\s*/i, "").trim();
              eventTitleEl.value = cleanTitle || tab.title;
            }
          }
        }
      }
    }
  } catch (err) {
    console.error("Failed to get active tab:", err);
  }
}

function updateSelectionBanner(selectionText, isFullPageForce = false) {
  const banner = document.getElementById("selection-focus-banner");
  const countEl = document.getElementById("selection-char-count");
  if (!banner) return;
  const hasSel = Boolean(selectionText && selectionText.trim().length > 0 && !isFullPageForce);
  if (hasSel) {
    if (countEl) countEl.textContent = String(selectionText.trim().length);
    banner.classList.remove("d-none");
  } else {
    banner.classList.add("d-none");
  }
}

async function refreshCalendarExtractionFromTab() {
  try {
    const tab = await getTargetTab();
    if (!tab || !tab.url || tab.url.startsWith("chrome://") || tab.url.startsWith("edge://")) return;

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: runSmartPageExtractor,
      args: [false]
    });
    const pageData = results?.[0]?.result;
    if (pageData) {
      updateSelectionBanner(pageData.selection, false);
      if (pageData.selection && pageData.selection.trim().length > 0) {
        const eventTitleEl = document.getElementById("event-input-title");
        const eventLocationEl = document.getElementById("event-input-location");

        if (eventTitleEl && pageData.formattedTitle) {
          eventTitleEl.value = pageData.formattedTitle;
        }
        if (eventLocationEl && pageData.location) {
          eventLocationEl.value = pageData.location;
        }

        detectedEvents = extractDatesFromMetadata(pageData);
        renderDetectedDates();
      }
    }
  } catch (e) {
    // Ignore errors on non-accessible pages
  }
}

function scrollExpandedIntoView(targetEl) {
  if (!targetEl) return;
  requestAnimationFrame(() => {
    const container = targetEl.closest(".main-view") || document.querySelector(".main-view");
    if (!container) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const elRect = targetEl.getBoundingClientRect();
    if (elRect.height === 0) return;

    const pad = 12;
    let targetTop = null;

    if (elRect.height + pad * 2 >= containerRect.height) {
      targetTop = container.scrollTop + (elRect.top - containerRect.top) - pad;
    } else if (elRect.bottom + pad > containerRect.bottom) {
      const bottomAlignedTop = container.scrollTop + (elRect.bottom - containerRect.bottom) + pad;
      const topAlignedTop = container.scrollTop + (elRect.top - containerRect.top) - pad;
      targetTop = Math.min(bottomAlignedTop, topAlignedTop);
    } else if (elRect.top - pad < containerRect.top) {
      targetTop = container.scrollTop + (elRect.top - containerRect.top) - pad;
    }

    if (targetTop !== null) {
      container.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
  });
}

function updateGuiTunerTabAvailability(activeTabTarget) {
  const isFip = activeTabTarget === "#tab-fip";
  const toggleBtn = document.getElementById("btn-toggle-gui-tuner");
  const divider = document.getElementById("header-gui-style-divider");
  const panel = document.getElementById("gui-tuner-panel");

  if (toggleBtn) toggleBtn.classList.toggle("d-none", !isFip);
  if (divider) divider.classList.toggle("d-none", !isFip);
  if (!isFip && panel) {
    panel.classList.add("d-none");
    if (toggleBtn) {
      toggleBtn.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  }
  if (!isFip && typeof hideFipStationPeek === "function") {
    hideFipStationPeek(true);
  }
}

function setupNavigation() {
  const tabs = document.querySelectorAll('#nav-tabs button');

  updateGuiTunerTabAvailability("#tab-events");

  document.addEventListener("shown.bs.collapse", (e) => {
    if (e.target && e.target.closest(".main-view")) {
      scrollExpandedIntoView(e.target);
    }
  });
  
  tabs.forEach((tabBtn) => {
    tabBtn.addEventListener('shown.bs.tab', (event) => {
      const targetId = event.target.getAttribute('data-bs-target');
      if (targetId) {
        chrome.storage.local.set({ lastActiveTab: targetId });
        updateGuiTunerTabAvailability(targetId);
      }
      if (tabBtn.id === 'tab-bnf-btn') {
        loadActiveTabInfo();
      }
      if (tabBtn.id === 'tab-events-btn') {
        refreshCalendarExtractionFromTab();
      }
    });
  });

  // Restore the last active tab (default: #tab-events)
  chrome.storage.local.get({ lastActiveTab: '#tab-events' }, (res) => {
    const lastTabTarget = res.lastActiveTab || '#tab-events';
    updateGuiTunerTabAvailability(lastTabTarget);
    if (lastTabTarget && lastTabTarget !== '#tab-events') {
      const targetBtn = document.querySelector(`#nav-tabs button[data-bs-target="${lastTabTarget}"]`);
      if (targetBtn) {
        if (window.bootstrap && window.bootstrap.Tab) {
          const tabInstance = bootstrap.Tab.getOrCreateInstance(targetBtn);
          tabInstance.show();
        } else {
          targetBtn.click();
        }
      }
    }
  });
}

// STAR RATING COMPONENT
function setupStarRatingListeners() {
  const setupWidget = (containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const stars = container.querySelectorAll(".star-item");
    stars.forEach((star) => {
      star.addEventListener("click", () => {
        const val = parseInt(star.getAttribute("data-val"), 10);
        const currentVal = parseInt(container.getAttribute("data-rating"), 10) || 0;
        const newVal = currentVal === val ? 0 : val;
        setStarRating(containerId, newVal);
      });
    });
  };

  setupWidget("fip-star-rating");
  setupWidget("modal-star-rating");
}

function setStarRating(containerId, rating) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.setAttribute("data-rating", rating);
  const stars = container.querySelectorAll(".star-item");
  stars.forEach((star) => {
    const val = parseInt(star.getAttribute("data-val"), 10);
    if (val <= rating) {
      star.classList.add("active");
    } else {
      star.classList.remove("active");
    }
  });
}

function renderStarDisplay(rating) {
  let starsHtml = "";
  for (let i = 1; i <= 5; i++) {
    const activeClass = i <= rating ? "active text-warning" : "text-muted opacity-25";
    starsHtml += `<span class="${activeClass}">&#9733;</span>`;
  }
  return `<span class="star-rating d-inline-flex gap-0" style="font-size:0.9rem;">${starsHtml}</span>`;
}

// 1. FIP LIVE MODULE
// Low-bandwidth Station Hover Peek (zero polling, debounced, abortable, endTime + next cache)
const FIP_PEEK_HOVER_DELAY_MS = 220;
const FIP_PEEK_CACHED_DELAY_MS = 90;
const FIP_PEEK_HIDE_DELAY_MS = 120;
const FIP_PEEK_FALLBACK_TTL_MS = 25000;
const fipStationPeekCache = new Map();
let fipPeekHoverTimer = null;
let fipPeekHideTimer = null;
let fipPeekActiveStationKey = null;
let fipPeekAbortController = null;
let fipPeekRequestSeq = 0;

function parseFipTransistorPeekItem(item, station) {
  if (!item || !station) return null;
  const secondLine = (item.secondLine || "").trim();
  let artist = "";
  let title = "";
  if (secondLine.includes(" \u2022 ")) {
    const parts = secondLine.split(" \u2022 ");
    artist = parts[0].trim();
    title = parts.slice(1).join(" \u2022 ").trim();
  } else if (secondLine.includes(" - ")) {
    const parts = secondLine.split(" - ");
    artist = parts[0].trim();
    title = parts.slice(1).join(" - ").trim();
  } else {
    title = secondLine || station.name;
    artist = (item.firstLine || station.name).trim();
  }

  const coverUuid = (item.cover || "").trim();
  const coverUrl = coverUuid
    ? "https://www.radiofrance.fr/pikapi/images/" + coverUuid + "/120x120"
    : "../icons/icon48.png";

  const start = Number(item.startTime) || 0;
  const end = Number(item.endTime) || 0;
  const hasTiming = start > 0 && end > start;

  return {
    stationKey: station.id,
    stationName: station.name,
    title: title || station.name,
    artist: artist || station.name,
    coverUrl,
    start,
    end,
    hasTiming
  };
}

function getCachedFipPeekTrack(stationKey, nowMs = Date.now()) {
  const entry = fipStationPeekCache.get(stationKey);
  if (!entry) return null;
  const nowSec = Math.floor(nowMs / 1000);

  if (entry.now) {
    if (entry.now.hasTiming) {
      if (nowSec < entry.now.end - 1) return entry.now;
    } else if (nowMs - entry.fetchedAtMs < FIP_PEEK_FALLBACK_TTL_MS) {
      return entry.now;
    }
  }

  if (entry.next && entry.next.hasTiming && nowSec >= entry.next.start - 2 && nowSec < entry.next.end - 1) {
    return entry.next;
  }

  return null;
}

function seedFipPeekCacheFromTrack(stationKey, track) {
  if (!stationKey || !track || !track.title) return;
  const station = FIP_STATIONS[stationKey];
  if (!station) return;

  const nowMs = Date.now();
  const nowSec = Math.floor(nowMs / 1000);
  const start = Number(track.start) || 0;
  const end = Number(track.end) || 0;
  const hasTiming = start > 0 && end > start;
  if (hasTiming && nowSec >= end - 1) return;

  const existing = fipStationPeekCache.get(stationKey);
  const preservedNext = (existing && existing.next && existing.next.hasTiming && nowSec < existing.next.end - 1)
    ? existing.next
    : null;

  fipStationPeekCache.set(stationKey, {
    now: {
      stationKey: station.id,
      stationName: station.name,
      title: track.title,
      artist: track.artist || station.name,
      coverUrl: track.coverUrl || "../icons/icon48.png",
      start,
      end,
      hasTiming
    },
    next: preservedNext,
    fetchedAtMs: nowMs
  });
}

async function fetchFipStationPeekTrack(stationKey, signal) {
  const station = FIP_STATIONS[stationKey];
  if (!station) return null;

  const liveUrl = "https://api.radiofrance.fr/livemeta/live/" + station.stationId + "/transistor_musical_player";
  const resp = await fetch(liveUrl, { signal });
  if (!resp.ok) {
    throw new Error("HTTP " + resp.status);
  }
  const liveData = await resp.json();
  const parsedNow = parseFipTransistorPeekItem(liveData && liveData.now, station);
  const rawNext = liveData && Array.isArray(liveData.next) ? liveData.next[0] : null;
  const parsedNext = parseFipTransistorPeekItem(rawNext, station);
  const validNext = (parsedNext && parsedNext.hasTiming) ? parsedNext : null;

  fipStationPeekCache.set(stationKey, {
    now: parsedNow,
    next: validNext,
    fetchedAtMs: Date.now()
  });

  return parsedNow;
}

function positionFipStationPeek(anchorEl) {
  const peekEl = document.getElementById("fip-station-peek");
  if (!peekEl || !anchorEl) return;
  const deckEl = peekEl.closest(".fip-tuner-deck");
  if (!deckEl) return;

  const deckRect = deckEl.getBoundingClientRect();
  const anchorRect = anchorEl.getBoundingClientRect();
  if (!deckRect.width) return;

  const peekWidth = peekEl.offsetWidth || Math.min(292, deckRect.width);
  const desiredLeft = (anchorRect.left - deckRect.left) + (anchorRect.width / 2) - (peekWidth / 2);
  const maxLeft = Math.max(0, deckRect.width - peekWidth);
  const clampedLeft = Math.max(0, Math.min(maxLeft, desiredLeft));
  peekEl.style.left = Math.round(clampedLeft) + "px";
}

function renderFipStationPeek(track, station, isLoading, isError) {
  const peekEl = document.getElementById("fip-station-peek");
  const coverEl = document.getElementById("fip-peek-cover");
  const stationEl = document.getElementById("fip-peek-station");
  const ctaEl = document.getElementById("fip-peek-cta");
  const titleEl = document.getElementById("fip-peek-title");
  const artistEl = document.getElementById("fip-peek-artist");
  if (!peekEl || !station) return;

  if (stationEl) stationEl.textContent = station.name;
  if (ctaEl) {
    const audioEl = document.getElementById("fip-audio-element");
    ctaEl.textContent = isFipAudioPlaying(audioEl) ? "Click to switch & play" : "Click to select";
  }

  if (isLoading) {
    if (titleEl) titleEl.textContent = "Checking live track...";
    if (artistEl) artistEl.textContent = "";
    if (coverEl) {
      coverEl.onerror = null;
      coverEl.classList.add("is-loading");
      coverEl.src = "../icons/icon48.png";
    }
  } else if (isError || !track) {
    if (titleEl) titleEl.textContent = "Unavailable right now";
    if (artistEl) artistEl.textContent = "";
    if (coverEl) {
      coverEl.onerror = null;
      coverEl.classList.remove("is-loading");
      coverEl.src = "../icons/icon48.png";
    }
  } else {
    if (titleEl) titleEl.textContent = track.title || station.name;
    if (artistEl) artistEl.textContent = track.artist || "";
    if (coverEl) {
      coverEl.classList.remove("is-loading");
      const nextSrc = track.coverUrl || "../icons/icon48.png";
      coverEl.onerror = () => {
        coverEl.onerror = null;
        coverEl.src = "../icons/icon48.png";
      };
      if (coverEl.getAttribute("src") !== nextSrc) {
        coverEl.src = nextSrc;
      }
    }
  }

  peekEl.classList.remove("d-none");
  peekEl.setAttribute("aria-hidden", "false");
}

function hideFipStationPeek(abortInFlight = true) {
  if (fipPeekHoverTimer) {
    clearTimeout(fipPeekHoverTimer);
    fipPeekHoverTimer = null;
  }
  if (fipPeekHideTimer) {
    clearTimeout(fipPeekHideTimer);
    fipPeekHideTimer = null;
  }
  fipPeekActiveStationKey = null;
  if (abortInFlight && fipPeekAbortController) {
    fipPeekAbortController.abort();
    fipPeekAbortController = null;
  }
  const peekEl = document.getElementById("fip-station-peek");
  if (peekEl) {
    peekEl.classList.add("d-none");
    peekEl.setAttribute("aria-hidden", "true");
  }
}

function scheduleFipStationPeek(stationKey, anchorEl) {
  if (fipPeekHideTimer) {
    clearTimeout(fipPeekHideTimer);
    fipPeekHideTimer = null;
  }
  if (fipPeekHoverTimer) {
    clearTimeout(fipPeekHoverTimer);
    fipPeekHoverTimer = null;
  }

  if (!stationKey || stationKey === currentStationKey || !FIP_STATIONS[stationKey]) {
    hideFipStationPeek(true);
    return;
  }

  if (stationKey === fipPeekActiveStationKey) {
    positionFipStationPeek(anchorEl);
    return;
  }

  const cached = getCachedFipPeekTrack(stationKey);
  const delayMs = cached ? FIP_PEEK_CACHED_DELAY_MS : FIP_PEEK_HOVER_DELAY_MS;

  fipPeekHoverTimer = setTimeout(async () => {
    fipPeekHoverTimer = null;
    if (stationKey === currentStationKey || !FIP_STATIONS[stationKey]) {
      hideFipStationPeek(true);
      return;
    }

    const station = FIP_STATIONS[stationKey];
    fipPeekActiveStationKey = stationKey;
    const reqSeq = ++fipPeekRequestSeq;

    const hit = getCachedFipPeekTrack(stationKey);
    if (hit) {
      renderFipStationPeek(hit, station, false, false);
      positionFipStationPeek(anchorEl);
      return;
    }

    if (fipPeekAbortController) {
      fipPeekAbortController.abort();
      fipPeekAbortController = null;
    }
    const controller = new AbortController();
    fipPeekAbortController = controller;

    renderFipStationPeek(null, station, true, false);
    positionFipStationPeek(anchorEl);

    try {
      const peekTrack = await fetchFipStationPeekTrack(stationKey, controller.signal);
      if (fipPeekAbortController === controller) {
        fipPeekAbortController = null;
      }
      if (reqSeq !== fipPeekRequestSeq || fipPeekActiveStationKey !== stationKey) {
        return;
      }
      renderFipStationPeek(peekTrack, station, false, false);
      positionFipStationPeek(anchorEl);
    } catch (err) {
      if (fipPeekAbortController === controller) {
        fipPeekAbortController = null;
      }
      if (err && err.name === "AbortError") return;
      if (reqSeq !== fipPeekRequestSeq || fipPeekActiveStationKey !== stationKey) return;
      renderFipStationPeek(null, station, false, true);
      positionFipStationPeek(anchorEl);
    }
  }, delayMs);
}

function scheduleHideFipStationPeek() {
  if (fipPeekHoverTimer) {
    clearTimeout(fipPeekHoverTimer);
    fipPeekHoverTimer = null;
  }
  if (fipPeekHideTimer) {
    clearTimeout(fipPeekHideTimer);
  }
  fipPeekHideTimer = setTimeout(() => {
    fipPeekHideTimer = null;
    hideFipStationPeek(true);
  }, FIP_PEEK_HIDE_DELAY_MS);
}

function updateFipStationButtonsUI() {
  const buttons = document.querySelectorAll("#fip-station-selector .fip-station-btn");
  const radios = document.querySelectorAll("#fip-station-selector .fip-radio-input");
  const audioEl = document.getElementById("fip-audio-element");
  const isPlaying = isFipAudioPlaying(audioEl);

  radios.forEach((radio) => {
    radio.checked = radio.value === currentStationKey;
  });

  buttons.forEach((btn) => {
    const key = btn.getAttribute("data-station");
    btn.classList.toggle("active", key === currentStationKey);
    btn.classList.toggle("is-playing", key === currentStationKey && isPlaying && !fipPreviewStationKey);
    btn.classList.toggle("previewing", key === fipPreviewStationKey);
  });
}

function updateFipPreviewButtonsUI() {
  const container = document.getElementById("fip-antirap-preview-btns");
  if (!container) return;
  const btns = container.querySelectorAll("[data-preview-station]");
  btns.forEach((btn) => {
    const key = btn.getAttribute("data-preview-station");
    const st = FIP_STATIONS[key];
    const shortName = st ? st.name : key;
    if (key === fipPreviewStationKey) {
      btn.className = "btn btn-sm btn-warning py-0 px-2 fw-semibold";
      btn.textContent = `Stop preview (${fipPreviewRemainingSec}s)`;
    } else {
      btn.className = "btn btn-sm btn-outline-dark py-0 px-2";
      btn.textContent = `Check ${shortName} (${FIP_PREVIEW_SECONDS}s)`;
    }
  });
}

function setFipStoppedState(isStopped) {
  const contentEl = document.getElementById("fip-content");
  if (contentEl) {
    contentEl.classList.toggle("fip-stopped", isStopped);
  }
  if (isStopped) {
    clearFipAutoCheckTimer();
    stopFipLyricsSync();
  }
  chrome.storage.local.set({ fipIsStopped: isStopped });
}

function setFipPlayButtonState(isPlaying) {
  const playBtn = document.getElementById("fip-play-btn");
  if (!playBtn) return;
  if (isPlaying) {
    playBtn.innerHTML = `<span class="fip-key-icon">&#9632;</span><span class="fip-key-label">Stop</span>`;
    playBtn.setAttribute("aria-label", "Stop");
    playBtn.classList.remove("fip-btn-play");
    playBtn.classList.add("fip-btn-stop");
  } else {
    playBtn.innerHTML = `<span class="fip-key-icon">&#9654;</span><span class="fip-key-label">Play</span>`;
    playBtn.setAttribute("aria-label", "Play");
    playBtn.classList.remove("fip-btn-stop");
    playBtn.classList.add("fip-btn-play");
  }
}

function stopFipPreview(restoreAudio = true) {
  if (fipPreviewInterval) {
    clearInterval(fipPreviewInterval);
    fipPreviewInterval = null;
  }
  const hadPreview = Boolean(fipPreviewStationKey);
  const wasPlaying = fipPreviewWasPlaying;
  fipPreviewStationKey = null;
  fipPreviewRemainingSec = 0;
  fipPreviewWasPlaying = false;

  if (hadPreview && restoreAudio) {
    const audioEl = document.getElementById("fip-audio-element");
    const station = getActiveStation();
    if (audioEl) {
      if (wasPlaying) {
        startFipAudioStream(audioEl, station);
        setFipPlayButtonState(true);
        setFipStoppedState(false);
        if (fipLyricsParsedLines.length > 0 && fipLyricsTrackStartTs > 0 && !fipLyricsSyncInterval) {
          updateFipLyricsHighlight();
          fipLyricsSyncInterval = setInterval(updateFipLyricsHighlight, 300);
        }
      } else {
        stopFipAudioStream(audioEl);
        setFipPlayButtonState(false);
        setFipStoppedState(true);
      }
    }
  }
  updateFipPreviewButtonsUI();
  updateFipStationButtonsUI();
}

function toggleFipPreview(stationKey) {
  const targetStation = FIP_STATIONS[stationKey];
  if (!targetStation) return;

  if (fipPreviewStationKey === stationKey) {
    stopFipPreview(true);
    return;
  }

  const audioEl = document.getElementById("fip-audio-element");
  const playBtn = document.getElementById("fip-play-btn");
  if (!audioEl) return;

  const preserveWasPlaying = fipPreviewStationKey ? fipPreviewWasPlaying : isFipAudioPlaying(audioEl);
  stopFipPreview(false);

  fipPreviewStationKey = stationKey;
  fipPreviewRemainingSec = FIP_PREVIEW_SECONDS;
  fipPreviewWasPlaying = preserveWasPlaying;

  startFipAudioStream(audioEl, targetStation);
  setFipPlayButtonState(true);

  updateFipPreviewButtonsUI();
  updateFipStationButtonsUI();

  fipPreviewInterval = setInterval(() => {
    fipPreviewRemainingSec -= 1;
    if (fipPreviewRemainingSec <= 0) {
      stopFipPreview(true);
    } else {
      updateFipPreviewButtonsUI();
    }
  }, 1000);
}

async function setupFipModule() {
  const stationRadios = document.querySelectorAll("#fip-station-selector .fip-radio-input");
  const refreshBtn = document.getElementById("fip-refresh-btn");
  const saveBtn = document.getElementById("fip-save-library-btn");
  const playBtn = document.getElementById("fip-play-btn");
  const audioEl = document.getElementById("fip-audio-element");
  const antiRapToggle = document.getElementById("fip-antirap-toggle");
  const antiRapDismissBtn = document.getElementById("fip-antirap-dismiss-btn");
  const antiRapWhitelistBtn = document.getElementById("fip-antirap-whitelist-btn");
  const antiRapParamsBtn = document.getElementById("fip-antirap-params-btn");
  const antiRapCopyEmailBtn = document.getElementById("fip-antirap-copy-email-btn");

  // Load saved station and anti-rap preferences
  const savedFipRes = await chrome.storage.local.get({
    selectedFipStation: "fip",
    fipAntiRapEnabled: false,
    fipLyricsOffsetSec: 0,
    fipLyricsAutoScroll: true,
    fipLyricsSearchMode: "chanson",
    fipLyricsTranslateEnToFr: false,
    fipLyricsTranslateFrToEn: false,
    fipSaveCardCollapsed: false
  });
  if (savedFipRes.selectedFipStation && FIP_STATIONS[savedFipRes.selectedFipStation]) {
    currentStationKey = savedFipRes.selectedFipStation;
  }
  fipAntiRapEnabled = Boolean(savedFipRes.fipAntiRapEnabled);
  fipLyricsOffsetSec = 0;
  chrome.storage.local.set({ fipLyricsOffsetSec: 0 });
  fipLyricsAutoScroll = savedFipRes.fipLyricsAutoScroll !== false;
  fipLyricsSearchMode = savedFipRes.fipLyricsSearchMode === "always" ? "always" : "chanson";
  fipLyricsTranslateEnToFr = Boolean(savedFipRes.fipLyricsTranslateEnToFr);
  fipLyricsTranslateFrToEn = Boolean(savedFipRes.fipLyricsTranslateFrToEn);

  const safetyBox = document.getElementById("fip-safety-box");
  const updateAntiRapBoxUI = (enabled) => {
    if (safetyBox) {
      safetyBox.classList.toggle("is-active", Boolean(enabled));
    }
  };
  if (antiRapToggle) {
    antiRapToggle.checked = fipAntiRapEnabled;
  }
  updateAntiRapBoxUI(fipAntiRapEnabled);

  // Collapsible Save to Music Library card (expanded by default)
  const saveHeader = document.getElementById("fip-save-header");
  const saveCollapseBtn = document.getElementById("fip-save-collapse-btn");
  const saveCardBody = document.getElementById("fip-save-card-body");
  let fipSaveCardCollapsed = Boolean(savedFipRes.fipSaveCardCollapsed);
  const setFipSaveCardCollapsed = (collapsed) => {
    fipSaveCardCollapsed = Boolean(collapsed);
    if (saveCardBody) {
      saveCardBody.classList.toggle("d-none", fipSaveCardCollapsed);
    }
    if (saveCollapseBtn) {
      saveCollapseBtn.classList.toggle("is-collapsed", fipSaveCardCollapsed);
      saveCollapseBtn.setAttribute("aria-expanded", fipSaveCardCollapsed ? "false" : "true");
    }
  };
  const toggleFipSaveCard = () => {
    setFipSaveCardCollapsed(!fipSaveCardCollapsed);
    chrome.storage.local.set({ fipSaveCardCollapsed });
    if (!fipSaveCardCollapsed) {
      scrollExpandedIntoView(document.getElementById("fip-save-card"));
    }
  };
  setFipSaveCardCollapsed(fipSaveCardCollapsed);
  if (saveCollapseBtn) {
    saveCollapseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFipSaveCard();
    });
  }
  if (saveHeader) {
    saveHeader.addEventListener("click", (e) => {
      if (e.target.closest("#fip-save-collapse-btn")) return;
      toggleFipSaveCard();
    });
  }

  setupFipLyricsControls();

  const websiteLink = document.getElementById("fip-link-website");
  const updateWebsiteLink = (st) => {
    if (websiteLink) {
      websiteLink.href = (st && st.webUrl) ? st.webUrl : "https://www.radiofrance.fr/fip";
    }
  };
  updateWebsiteLink(getActiveStation());
  updateFipStationButtonsUI();

  if (antiRapToggle) {
    antiRapToggle.addEventListener("change", async (e) => {
      fipAntiRapEnabled = e.target.checked;
      updateAntiRapBoxUI(fipAntiRapEnabled);
      await chrome.storage.local.set({ fipAntiRapEnabled });
      if (fipAntiRapEnabled) {
        if (isFipAudioPlaying(audioEl)) {
          await refreshFipLive();
        }
      } else {
        stopFipPreview(true);
        hideFipAntiRapAlert();
      }
    });
  }

  if (antiRapDismissBtn) {
    antiRapDismissBtn.addEventListener("click", () => {
      stopFipPreview(true);
      hideFipAntiRapAlert();
    });
  }

  if (antiRapParamsBtn) {
    antiRapParamsBtn.addEventListener("click", openParametersModal);
  }

  if (antiRapCopyEmailBtn) {
    antiRapCopyEmailBtn.addEventListener("click", async () => {
      const emailEl = document.getElementById("fip-antirap-email-text");
      if (!emailEl || !emailEl.value) return;
      try {
        await navigator.clipboard.writeText(emailEl.value);
      } catch (err) {
        emailEl.select();
        document.execCommand("copy");
      }
      const prevText = antiRapCopyEmailBtn.textContent;
      antiRapCopyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        antiRapCopyEmailBtn.textContent = prevText;
      }, 2000);
    });
  }

  if (antiRapWhitelistBtn) {
    antiRapWhitelistBtn.addEventListener("click", async () => {
      if (!fipLastSkippedTrack) return;
      const shouldPlay = Boolean(fipPreviewStationKey ? fipPreviewWasPlaying : isFipAudioPlaying(audioEl));
      stopFipPreview(false);

      const cacheKey = getFipTrackCacheKey(fipLastSkippedTrack.artist, fipLastSkippedTrack.title);
      await saveFipRapCacheEntry(cacheKey, {
        isRap: false,
        genre: "Not rap (manual)",
        userOverride: true,
        ts: Date.now()
      });
      const revertStationKey = fipLastSkippedFromStation;
      const label = formatFipTrackLabel(fipLastSkippedTrack);
      fipLastSkippedTrack = null;
      fipLastSkippedFromStation = null;

      if (revertStationKey && FIP_STATIONS[revertStationKey]) {
        await switchFipStation(revertStationKey, shouldPlay);
        await refreshFipLive();
      }
      showFipAntiRapAlert(
        "alert-success",
        "OK",
        `Whitelisted "${label}" as non-rap.`,
        false,
        false,
        []
      );
    });
  }

  const stationSelectorEl = document.getElementById("fip-station-selector");
  const stationButtons = document.querySelectorAll("#fip-station-selector .fip-station-btn");

  stationButtons.forEach((btn) => {
    const key = btn.getAttribute("data-station");
    btn.addEventListener("mouseenter", () => scheduleFipStationPeek(key, btn));
    btn.addEventListener("mouseleave", () => scheduleHideFipStationPeek());
    btn.addEventListener("mousedown", () => hideFipStationPeek(true));
  });

  if (stationSelectorEl) {
    stationSelectorEl.addEventListener("mouseleave", () => scheduleHideFipStationPeek());
  }

  stationRadios.forEach((radio) => {
    radio.addEventListener("focus", () => {
      let isKeyboardFocus = false;
      try {
        isKeyboardFocus = radio.matches(":focus-visible");
      } catch (_err) {
        isKeyboardFocus = false;
      }
      if (!isKeyboardFocus) return;
      const labelEl = document.querySelector(`#fip-station-selector .fip-station-btn[data-station="${radio.value}"]`);
      if (labelEl) {
        scheduleFipStationPeek(radio.value, labelEl);
      }
    });
    radio.addEventListener("blur", () => scheduleHideFipStationPeek());

    radio.addEventListener("change", async () => {
      hideFipStationPeek(true);
      if (!radio.checked) return;
      const selectedKey = radio.value;
      if (!selectedKey || !FIP_STATIONS[selectedKey]) return;
      const shouldPlay = Boolean(fipPreviewStationKey ? fipPreviewWasPlaying : isFipAudioPlaying(audioEl));
      stopFipPreview(false);

      currentStationKey = selectedKey;
      await chrome.storage.local.set({ selectedFipStation: currentStationKey });
      const station = getActiveStation();
      updateWebsiteLink(station);
      clearFipAutoCheckTimer();
      hideFipAntiRapAlert();

      if (audioEl && shouldPlay) {
        startFipAudioStream(audioEl, station);
        setFipPlayButtonState(true);
        setFipStoppedState(false);
        updateFipStationButtonsUI();
        await refreshFipLive();
      } else {
        setFipPlayButtonState(false);
        setFipStoppedState(true);
        updateFipStationButtonsUI();
      }
    });
  });

  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => refreshFipLive(false));
  }

  const titleEl = document.getElementById("fip-title");
  const artistEl = document.getElementById("fip-artist");
  const albumEl = document.getElementById("fip-album");
  if (titleEl && titleEl.textContent === "Loading track...") {
    titleEl.textContent = "Stopped";
    if (artistEl) artistEl.textContent = "Press Play to listen";
    if (albumEl) albumEl.textContent = "";
  }
  if (playBtn && audioEl) {
    setFipPlayButtonState(false);
    setFipStoppedState(true);

    playBtn.addEventListener("click", async () => {
      if (fipPreviewStationKey) {
        stopFipPreview(false);
        stopFipAudioStream(audioEl);
        setFipPlayButtonState(false);
        setFipStoppedState(true);
        updateFipStationButtonsUI();
        return;
      }

      const station = getActiveStation();
      if (!isFipAudioPlaying(audioEl)) {
        startFipAudioStream(audioEl, station);
        setFipPlayButtonState(true);
        setFipStoppedState(false);
        updateFipStationButtonsUI();
        await refreshFipLive();
      } else {
        stopFipAudioStream(audioEl);
        setFipPlayButtonState(false);
        setFipStoppedState(true);
        updateFipStationButtonsUI();
      }
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      if (!currentFipTrack) return;
      const rating = parseInt(document.getElementById("fip-star-rating").getAttribute("data-rating"), 10) || 0;
      const tagsRaw = document.getElementById("fip-input-tags").value;
      const notes = document.getElementById("fip-input-notes").value.trim();

      const tags = tagsRaw
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter((t) => t.length > 0);

      if (!tags.includes("fip")) {
        tags.unshift("fip");
      }
      if (currentFipTrack.stationTag && !tags.includes(currentFipTrack.stationTag)) {
        tags.push(currentFipTrack.stationTag);
      }

      const genreEl = document.getElementById("fip-input-genre");
      const genre = genreEl ? genreEl.value.trim() : "";

      const trackToSave = {
        id: "trk_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        title: currentFipTrack.title || "Unknown Title",
        artist: currentFipTrack.artist || "Unknown Artist",
        album: currentFipTrack.album || "",
        year: currentFipTrack.year || "",
        genre: genre,
        origin: currentFipTrack.origin || "FIP",
        tags: tags,
        rating: rating,
        notes: notes,
        coverUrl: currentFipTrack.coverUrl || "",
        links: currentFipTrack.links || {},
        createdAt: Date.now(),
        updatedAt: Date.now()
      };

      saveTrackToLibrary(trackToSave);

      const alertEl = document.getElementById("fip-save-alert");
      if (alertEl) {
        alertEl.classList.remove("d-none");
        setTimeout(() => alertEl.classList.add("d-none"), 3000);
      }
    });
  }
}

function clearFipAutoCheckTimer() {
  if (fipAutoCheckTimer) {
    clearTimeout(fipAutoCheckTimer);
    fipAutoCheckTimer = null;
  }
}

function isFipAntiRapMonitoredStation(stationKey) {
  return Boolean(FIP_STATIONS[stationKey]);
}

const FIP_STATION_ORDER = Object.keys(FIP_STATIONS);

function getFipTrackCacheKey(artist, title) {
  return `${(artist || "").trim().toLowerCase()}::${(title || "").trim().toLowerCase()}`;
}

function formatFipTrackLabel(track) {
  if (!track) return "Unknown Track";
  const parts = [track.artist, track.title].filter(Boolean);
  return parts.length > 0 ? parts.join(" - ") : "Unknown Track";
}

function setFipGenreBadge(text, extraClass = "bg-light text-secondary border", tooltip = "") {
  const badge = document.getElementById("fip-genre-badge");
  if (!badge) return;
  if (!text) {
    badge.className = "badge fip-genre-pill bg-light text-secondary border fw-normal d-none";
    badge.textContent = "";
    badge.title = "";
    return;
  }
  badge.className = `badge fip-genre-pill fw-normal ${extraClass}`;
  badge.textContent = text;
  badge.title = tooltip;
}

function buildFipComplaintEmail(skippedEntries, isStrike, safeStationName = "") {
  const now = new Date();
  const dateStr = now.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const timeStr = now.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit"
  }).replace(":", "h");

  const stationLines = skippedEntries
    .map((entry) => `- ${entry.stationName} : "${entry.trackLabel}"`)
    .join("\n");

  const totalStations = FIP_STATION_ORDER.length;
  const subject = isStrike
    ? `Objet : Avis de sinistre musical total sur FIP (STRIKE ${skippedEntries.length}/${totalStations} !)`
    : `Objet : Petit signalement d'un auditeur fidele (${skippedEntries.length} chaines touchees)`;

  const intro = isStrike
    ? `Bonjour chere equipe de FIP,\n\nJe me permets de vous ecrire ce ${dateStr} a ${timeStr} pour declarer un sinistre musical exceptionnel : les ${totalStations} chaines de l'univers FIP que j'ecoute d'ordinaire religieusement ont reussi l'exploit de diffuser du rap simultanement.`
    : `Bonjour chere equipe de FIP,\n\nJe vous ecris ce ${dateStr} a ${timeStr} en toute amitie (et avec un leger sourire crispe) : en zappant pour echapper au rap, je suis tombe sur pas moins de ${skippedEntries.length} antennes FIP qui diffusaient du rap au meme moment.`;

  const closing = isStrike
    ? `En l'absence d'abri musical sur vos ondes, j'ai du me resoudre a couper le poste dans l'attente d'une accalmie.\n\nJe vous rassure, je vous aime toujours autant... mais s'il vous plait, laissez-nous au moins un petit refuge jazz, soul, chanson ou musiques du monde en cas de coup dur !`
    : `Heureusement, ${safeStationName || "une autre antenne FIP"} veillait au grain et a sauve mes oreilles.\n\nJe reste evidemment un auditeur fidele, mais avouez que la coincidence meritait un petit clin d'oeil (legerement raleur) !`;

  return `${subject}\n\n${intro}\n\nConstat d'huissier amateur :\n${stationLines}\n\n${closing}\n\nMusicalement votre,\nUn auditeur fidele (et un peu taquin)`;
}

function showFipAntiRapAlert(alertClass, emoji, message, showWhitelistBtn = false, showParamsBtn = false, previewStationKeys = [], complaintEmailText = "") {
  const alertEl = document.getElementById("fip-antirap-alert");
  const emojiEl = document.getElementById("fip-antirap-emoji");
  const msgEl = document.getElementById("fip-antirap-message");
  const whitelistBtn = document.getElementById("fip-antirap-whitelist-btn");
  const paramsBtn = document.getElementById("fip-antirap-params-btn");
  const previewContainer = document.getElementById("fip-antirap-preview-btns");
  const emailWrap = document.getElementById("fip-antirap-email-wrap");
  const emailTextEl = document.getElementById("fip-antirap-email-text");
  if (!alertEl || !emojiEl || !msgEl) return;

  alertEl.className = `alert ${alertClass} py-2 px-2 mt-3 mb-0 small`;
  emojiEl.textContent = emoji;
  msgEl.textContent = message;
  if (whitelistBtn) {
    whitelistBtn.classList.toggle("d-none", !showWhitelistBtn);
  }
  if (paramsBtn) {
    paramsBtn.classList.toggle("d-none", !showParamsBtn);
  }
  if (emailWrap && emailTextEl) {
    if (complaintEmailText) {
      emailTextEl.value = complaintEmailText;
      emailWrap.classList.remove("d-none");
    } else {
      emailTextEl.value = "";
      emailWrap.classList.add("d-none");
    }
  }
  if (previewContainer) {
    previewContainer.innerHTML = "";
    previewStationKeys.forEach((key) => {
      const st = FIP_STATIONS[key];
      if (!st) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-preview-station", key);
      btn.style.fontSize = "0.72rem";
      btn.className = "btn btn-sm btn-outline-dark py-0 px-2";
      btn.textContent = `Check ${st.name} (${FIP_PREVIEW_SECONDS}s)`;
      btn.title = `Listen temporarily to ${st.name} for ${FIP_PREVIEW_SECONDS} seconds to verify`;
      btn.addEventListener("click", () => toggleFipPreview(key));
      previewContainer.appendChild(btn);
    });
    updateFipPreviewButtonsUI();
  }
}

function hideFipAntiRapAlert() {
  const alertEl = document.getElementById("fip-antirap-alert");
  if (alertEl) {
    alertEl.classList.add("d-none");
  }
}

async function saveFipRapCacheEntry(cacheKey, entry) {
  if (!cacheKey || cacheKey === "::") return;
  const res = await chrome.storage.local.get({ fipRapCache: {} });
  const cache = res.fipRapCache || {};
  cache[cacheKey] = entry;

  const keys = Object.keys(cache);
  if (keys.length > FIP_RAP_CACHE_LIMIT) {
    keys.sort((a, b) => (cache[a].ts || 0) - (cache[b].ts || 0));
    const toDelete = keys.slice(0, keys.length - FIP_RAP_CACHE_LIMIT);
    for (const k of toDelete) {
      delete cache[k];
    }
  }
  await chrome.storage.local.set({ fipRapCache: cache });
}

async function switchFipStation(targetKey, autoPlay = true) {
  const targetStation = FIP_STATIONS[targetKey];
  if (!targetStation) return;

  currentStationKey = targetKey;
  await chrome.storage.local.set({ selectedFipStation: currentStationKey });

  const websiteLink = document.getElementById("fip-link-website");
  if (websiteLink) {
    websiteLink.href = targetStation.webUrl || "https://www.radiofrance.fr/fip";
  }

  const audioEl = document.getElementById("fip-audio-element");
  const playBtn = document.getElementById("fip-play-btn");
  if (audioEl && autoPlay) {
    startFipAudioStream(audioEl, targetStation);
    setFipPlayButtonState(true);
  }
  updateFipStationButtonsUI();
}

let fipBoundaryRetryCount = 0;
let fipLastRenderedTrackKey = "";
let fipLastRenderedStationKey = "";

function scheduleNextFipCheck(trackEndTs) {
  clearFipAutoCheckTimer();
  const audioEl = document.getElementById("fip-audio-element");
  if (!isFipAudioPlaying(audioEl)) {
    return;
  }

  const nowTs = Math.floor(Date.now() / 1000);
  let delaySeconds = 10;
  if (trackEndTs && trackEndTs > nowTs) {
    // Poll just 1 second after scheduled track end instead of +5s/min 8s
    delaySeconds = Math.max(2, Math.min(180, (trackEndTs - nowTs) + 1));
    fipBoundaryRetryCount = 0;
  } else {
    // API rollover lag: retry fast every 3s for up to 6 attempts, then 10s
    fipBoundaryRetryCount += 1;
    delaySeconds = fipBoundaryRetryCount <= 6 ? 3 : 10;
  }

  fipAutoCheckTimer = setTimeout(() => {
    refreshFipLive(true);
  }, delaySeconds * 1000);
}

async function callGeminiQuickJson(apiKey, modelName, promptText, timeoutMs = 8000) {
  const cleanModel = modelName.replace(/^models\//, "");
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${apiKey}`;

  const generationConfig = {
    responseMimeType: "application/json",
    temperature: 0,
    maxOutputTokens: 64
  };
  // Disable thinking tokens on Gemini 2.5 Flash so trivial genre classification stays fast
  if (cleanModel.includes("2.5") && cleanModel.includes("flash")) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const startTime = performance.now();

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: promptText }] }],
        generationConfig
      })
    });
    const elapsed = Math.round(performance.now() - startTime);
    if (!response.ok) {
      console.warn(`[FIP Anti-Rap] ${cleanModel} HTTP ${response.status} in ${elapsed}ms`);
      return null;
    }
    const json = await response.json();
    const textContent = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (textContent) {
      console.log(`[FIP Anti-Rap] ${cleanModel} OK in ${elapsed}ms`);
      return { text: textContent.trim(), elapsedMs: elapsed, model: cleanModel };
    }
    return null;
  } catch (err) {
    console.warn(`[FIP Anti-Rap] ${cleanModel} failed:`, err.name === "AbortError" ? `timeout (${timeoutMs}ms)` : err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function isChansonGenre(verdict, stationKey) {
  if (!verdict) return false;
  if (verdict.isChanson === true) return true;
  const g = (verdict.genre || "").toLowerCase();
  if (/chanson|vari[eé]t[eé]|french pop|nova chanson|singer-songwriter/.test(g)) return true;
  if (stationKey === "fip_sacre_francais" && !verdict.isRap) return true;
  return false;
}

function updateFipLyricsButtonVisibility(_show) {
  // Lyrics expand/collapse is unified in the Lyrics card header.
}

function updateFipLyricsOffsetLabel() {
  const label = document.getElementById("fip-lyrics-offset-label");
  if (label) {
    const sign = fipLyricsOffsetSec > 0 ? "+" : "";
    label.textContent = `${sign}${fipLyricsOffsetSec}s`;
    label.classList.toggle("is-offset", fipLyricsOffsetSec !== 0);
  }
}

function setFipLyricsOffset(nextSec) {
  const clamped = Math.max(-60, Math.min(60, Math.round(Number(nextSec) || 0)));
  fipLyricsOffsetSec = clamped;
  updateFipLyricsOffsetLabel();
  chrome.storage.local.set({ fipLyricsOffsetSec });
  updateFipLyricsHighlight();
}

function stopFipLyricsSync() {
  if (fipLyricsSyncInterval) {
    clearInterval(fipLyricsSyncInterval);
    fipLyricsSyncInterval = null;
  }
}

function updateFipLyricsToggleLabel() {
  const collapseBtn = document.getElementById("fip-lyrics-collapse-btn");
  const collapseBody = document.getElementById("fip-lyrics-collapse-body");
  if (!collapseBtn) return;
  const isOpen = Boolean(collapseBody && !collapseBody.classList.contains("d-none"));
  collapseBtn.classList.toggle("is-collapsed", !isOpen);
  collapseBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
}

function closeFipLyricsCard() {
  stopFipLyricsSync();
  const collapseBody = document.getElementById("fip-lyrics-collapse-body");
  if (collapseBody) collapseBody.classList.add("d-none");
  updateFipLyricsToggleLabel();
}

let fipLyricsPopoutWindowId = null;
let fipPinnedCopyCount = 0;

function computeLyricsSideWindowBounds(popWidth, popHeight, cascadeOffset = 0) {
  const availLeft = typeof window.screen.availLeft === "number" ? window.screen.availLeft : 0;
  const availWidth = typeof window.screen.availWidth === "number" ? window.screen.availWidth : 1920;
  const rightCandidate = window.screenX + window.outerWidth + 12;
  let left = rightCandidate;
  if (rightCandidate + popWidth > availLeft + availWidth) {
    left = Math.max(availLeft, window.screenX - popWidth - 12);
  }
  const top = Math.max(0, window.screenY + cascadeOffset);
  return {
    left: Math.round(left + cascadeOffset),
    top: Math.round(top)
  };
}

function flashPinCopyFeedback(btnEl) {
  if (!btnEl) return;
  btnEl.textContent = "\u2713 Pinned copy";
  btnEl.classList.add("fip-btn-primary");
  clearTimeout(btnEl._pinFlashTimer);
  btnEl._pinFlashTimer = setTimeout(() => {
    btnEl.textContent = "\ud83d\udccc Pin Copy";
    btnEl.classList.remove("fip-btn-primary");
  }, 1300);
}

async function openLyricsPopoutWindow() {
  const popWidth = 460;
  const popHeight = Math.min(720, Math.max(520, Math.round(window.outerHeight || 640)));

  if (fipLyricsPopoutWindowId !== null) {
    try {
      await chrome.windows.update(fipLyricsPopoutWindowId, { focused: true });
      closeFipLyricsCard();
      return;
    } catch (err) {
      fipLyricsPopoutWindowId = null;
    }
  }

  // Place pop-out beside the FIP Live window so it never covers the player
  const pos = computeLyricsSideWindowBounds(popWidth, popHeight, 0);

  const created = await chrome.windows.create({
    url: chrome.runtime.getURL("popup/lyrics.html"),
    type: "popup",
    width: popWidth,
    height: popHeight,
    left: pos.left,
    top: pos.top
  });
  if (created && created.id) {
    fipLyricsPopoutWindowId = created.id;
  }
  // Collapse inline lyrics card after popping out (user can re-open it via Show Lyrics)
  closeFipLyricsCard();
}

async function openPinnedLyricsCopyWindow() {
  const state = fipLastLyricsRenderData;
  if (!state) return;

  const snapId = `snap_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const lines = state.isSynced
    ? (state.syncedLines || []).map((l) => l.text || "\u266a")
    : (state.plainLines || []);

  let translations = Array.isArray(state.translations) ? state.translations.slice() : [];
  if (state.canTranslate && translations.length === 0 && state.track) {
    const trackKey = getFipTrackCacheKey(state.track.artist, state.track.title);
    const cacheKey = getLyricsTransCacheKey(trackKey, state.targetLang);
    const cacheRes = await chrome.storage.local.get({ fipLyricsTransCache: {} });
    const cached = cacheRes.fipLyricsTransCache && cacheRes.fipLyricsTransCache[cacheKey];
    if (cached && Array.isArray(cached.translations) && cached.translations.length === lines.length) {
      translations = cached.translations.slice();
    }
  }

  const snapshot = {
    id: snapId,
    pinnedAt: Date.now(),
    title: (state.track && state.track.title) || "Lyrics",
    artist: (state.track && state.track.artist) || "",
    modeLabel: state.modeLabel || "",
    plainText: lines.join("\n"),
    lang: state.lang || "unknown",
    canTranslate: Boolean(state.canTranslate),
    targetLang: state.targetLang || "",
    translateLabel: state.translateLabel || "",
    isEnglish: state.lang === "en",
    translations,
    translateEnabled: isTranslationEnabledForState(state)
  };

  const res = await chrome.storage.local.get({ fipPinnedLyricsSnapshots: {} });
  const rawSnaps = res.fipPinnedLyricsSnapshots && typeof res.fipPinnedLyricsSnapshots === "object"
    ? res.fipPinnedLyricsSnapshots
    : {};
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  const entries = Object.entries(rawSnaps)
    .filter(([, val]) => val && Number(val.pinnedAt) >= cutoff)
    .sort((a, b) => Number(b[1].pinnedAt) - Number(a[1].pinnedAt))
    .slice(0, 11);

  const nextSnaps = {};
  entries.forEach(([k, v]) => {
    nextSnaps[k] = v;
  });
  nextSnaps[snapId] = snapshot;
  await chrome.storage.local.set({ fipPinnedLyricsSnapshots: nextSnaps });

  const popWidth = 440;
  const popHeight = Math.min(720, Math.max(500, Math.round(window.outerHeight || 620)));
  const cascade = (fipPinnedCopyCount % 5) * 26;
  const pos = computeLyricsSideWindowBounds(popWidth, popHeight, cascade);
  fipPinnedCopyCount += 1;

  await chrome.windows.create({
    url: chrome.runtime.getURL(`popup/lyrics.html?pinned=${encodeURIComponent(snapId)}`),
    type: "popup",
    width: popWidth,
    height: popHeight,
    left: pos.left,
    top: pos.top
  });

  flashPinCopyFeedback(document.getElementById("fip-lyrics-pin-btn"));
}

function setupFipLyricsControls() {
  const lyricsHeader = document.getElementById("fip-lyrics-header");
  const collapseBtn = document.getElementById("fip-lyrics-collapse-btn");
  const popoutBtn = document.getElementById("fip-lyrics-popout-btn");
  const pinBtn = document.getElementById("fip-lyrics-pin-btn");
  const lyricsModeSelect = document.getElementById("fip-lyrics-mode-select");
  const autoScrollToggle = document.getElementById("fip-lyrics-autoscroll-toggle");
  const translateToggle = document.getElementById("fip-lyrics-translate-toggle");
  const minus3Btn = document.getElementById("fip-lyrics-offset-minus3");
  const minusBtn = document.getElementById("fip-lyrics-offset-minus");
  const offsetResetBtn = document.getElementById("fip-lyrics-offset-label");
  const plusBtn = document.getElementById("fip-lyrics-offset-plus");
  const plus3Btn = document.getElementById("fip-lyrics-offset-plus3");

  const toggleLyricsCollapse = () => {
    const collapseBody = document.getElementById("fip-lyrics-collapse-body");
    const bodyEl = document.getElementById("fip-lyrics-body");
    const isOpen = Boolean(collapseBody && !collapseBody.classList.contains("d-none"));
    if (isOpen) {
      closeFipLyricsCard();
      return;
    }

    const curKey = currentFipTrack ? getFipTrackCacheKey(currentFipTrack.artist, currentFipTrack.title) : "";
    const hasMatchingState = Boolean(
      fipLastLyricsRenderData && fipLyricsCurrentTrackKey === curKey
    );
    if (hasMatchingState) {
      if (collapseBody) collapseBody.classList.remove("d-none");
      updateFipLyricsToggleLabel();
      renderInlineLyricsFromState(fipLastLyricsRenderData);
      scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
      if (
        fipLastLyricsRenderData.canTranslate &&
        isTranslationEnabledForState(fipLastLyricsRenderData) &&
        (!fipLastLyricsRenderData.translations || fipLastLyricsRenderData.translations.length === 0)
      ) {
        applyCurrentLyricsTranslationAndRender();
      }
    } else if (currentFipTrack) {
      openFipLyricsForTrack(currentFipTrack, { scrollIntoView: true });
    } else if (collapseBody && bodyEl) {
      collapseBody.classList.remove("d-none");
      bodyEl.classList.add("fip-lyrics-compact");
      bodyEl.innerHTML = `<div class="fip-lyrics-empty-row"><span>Waiting for track...</span></div>`;
      updateFipLyricsToggleLabel();
      scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
    }
  };

  if (lyricsModeSelect) {
    lyricsModeSelect.value = fipLyricsSearchMode;
    lyricsModeSelect.addEventListener("change", () => {
      fipLyricsSearchMode = lyricsModeSelect.value === "always" ? "always" : "chanson";
      chrome.storage.local.set({ fipLyricsSearchMode });
      refreshFipLive();
    });
  }

  if (translateToggle) {
    translateToggle.checked = fipLyricsTranslateEnToFr;
    translateToggle.addEventListener("change", async (e) => {
      const checked = Boolean(e.target.checked);
      const isFrToEn = Boolean(fipLastLyricsRenderData && fipLastLyricsRenderData.targetLang === "en");
      if (isFrToEn) {
        fipLyricsTranslateFrToEn = checked;
        await chrome.storage.local.set({ fipLyricsTranslateFrToEn });
      } else {
        fipLyricsTranslateEnToFr = checked;
        await chrome.storage.local.set({ fipLyricsTranslateEnToFr });
      }
      await applyCurrentLyricsTranslationAndRender();
    });
  }

  if (autoScrollToggle) {
    autoScrollToggle.checked = fipLyricsAutoScroll;
    autoScrollToggle.addEventListener("change", (e) => {
      fipLyricsAutoScroll = e.target.checked;
      chrome.storage.local.set({ fipLyricsAutoScroll });
    });
  }
  updateFipLyricsOffsetLabel();

  if (minus3Btn) {
    minus3Btn.addEventListener("click", () => {
      setFipLyricsOffset(fipLyricsOffsetSec - 3);
    });
  }
  if (minusBtn) {
    minusBtn.addEventListener("click", () => {
      setFipLyricsOffset(fipLyricsOffsetSec - 1);
    });
  }
  if (offsetResetBtn) {
    offsetResetBtn.addEventListener("click", () => {
      setFipLyricsOffset(0);
    });
  }
  if (plusBtn) {
    plusBtn.addEventListener("click", () => {
      setFipLyricsOffset(fipLyricsOffsetSec + 1);
    });
  }
  if (plus3Btn) {
    plus3Btn.addEventListener("click", () => {
      setFipLyricsOffset(fipLyricsOffsetSec + 3);
    });
  }
  if (popoutBtn) {
    popoutBtn.addEventListener("click", openLyricsPopoutWindow);
  }
  if (pinBtn) {
    pinBtn.addEventListener("click", openPinnedLyricsCopyWindow);
  }
  if (collapseBtn) {
    collapseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLyricsCollapse();
    });
  }
  if (lyricsHeader) {
    lyricsHeader.addEventListener("click", (e) => {
      if (e.target.closest("#fip-lyrics-mode-select") || e.target.closest("label[for='fip-lyrics-mode-select']") || e.target.closest("#fip-lyrics-collapse-btn")) {
        return;
      }
      toggleLyricsCollapse();
    });
  }
  updateFipLyricsToggleLabel();

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes.fipLyricsOffsetSec) {
      fipLyricsOffsetSec = Number(changes.fipLyricsOffsetSec.newValue) || 0;
      updateFipLyricsOffsetLabel();
      updateFipLyricsHighlight();
    }
    if (changes.fipLyricsAutoScroll) {
      fipLyricsAutoScroll = changes.fipLyricsAutoScroll.newValue !== false;
      if (autoScrollToggle) autoScrollToggle.checked = fipLyricsAutoScroll;
    }
    if (changes.fipLyricsTranslateEnToFr) {
      const nextVal = Boolean(changes.fipLyricsTranslateEnToFr.newValue);
      if (nextVal !== fipLyricsTranslateEnToFr) {
        fipLyricsTranslateEnToFr = nextVal;
        if (translateToggle && (!fipLastLyricsRenderData || fipLastLyricsRenderData.targetLang !== "en")) {
          translateToggle.checked = fipLyricsTranslateEnToFr;
        }
        applyCurrentLyricsTranslationAndRender();
      }
    }
    if (changes.fipLyricsTranslateFrToEn) {
      const nextVal = Boolean(changes.fipLyricsTranslateFrToEn.newValue);
      if (nextVal !== fipLyricsTranslateFrToEn) {
        fipLyricsTranslateFrToEn = nextVal;
        if (translateToggle && fipLastLyricsRenderData && fipLastLyricsRenderData.targetLang === "en") {
          translateToggle.checked = fipLyricsTranslateFrToEn;
        }
        applyCurrentLyricsTranslationAndRender();
      }
    }
  });
}

function detectLyricsLanguage(fullText) {
  if (!fullText || fullText.trim().length < 20) return "unknown";
  const normalized = fullText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const words = normalized.match(/[a-z']+/g) || [];
  if (words.length < 6) {
    const lettersOnly = fullText.replace(/[\s\p{P}\p{S}\d]+/gu, "");
    return lettersOnly.length >= 20 ? "other" : "unknown";
  }

  const enStop = new Set([
    "the", "and", "you", "your", "i", "i'm", "i'll", "don't", "can't", "won't",
    "that", "this", "with", "from", "have", "what", "when", "where", "they",
    "love", "like", "know", "just", "all", "are", "was", "were", "for", "not",
    "but", "out", "my", "me", "we", "our", "she", "he", "his", "her", "there"
  ]);
  const frStop = new Set([
    "le", "la", "les", "des", "une", "que", "qui", "dans", "pour", "pas", "plus",
    "avec", "sur", "tout", "mais", "nous", "vous", "ils", "elles", "sont", "est",
    "mon", "ton", "son", "mes", "tes", "ses", "cette", "ces", "rien", "toujours",
    "jamais", "quand", "sans", "comme", "moi", "toi", "lui", "etre", "avoir",
    "et", "ou", "ca", "etait", "tres", "meme", "chez", "suis", "veux", "fais",
    "sais", "dire", "tous", "toute", "encore", "alors", "notre", "votre", "leurs",
    "aussi", "bien", "fait", "peux", "trop"
  ]);

  let enCount = 0;
  let frCount = 0;
  for (const w of words) {
    if (enStop.has(w)) enCount++;
    if (frStop.has(w)) frCount++;
  }
  if (frCount >= 3 && frCount > enCount * 1.4) return "fr";
  if (enCount >= 4 && enCount > frCount * 1.4) return "en";
  return "other";
}

function getLyricsTranslationMeta(lang) {
  if (lang === "fr") {
    return { canTranslate: true, targetLang: "en", label: "FR\u2192EN" };
  }
  if (lang === "en") {
    return { canTranslate: true, targetLang: "fr", label: "EN\u2192FR" };
  }
  if (lang === "other") {
    return { canTranslate: true, targetLang: "fr", label: "\u2192FR" };
  }
  return { canTranslate: false, targetLang: "", label: "" };
}

function getLyricsTransCacheKey(trackKey, targetLang) {
  return targetLang === "en" ? `${trackKey}::to_en` : trackKey;
}

function isTranslationEnabledForState(state) {
  if (!state || !state.canTranslate) return false;
  return state.targetLang === "en" ? fipLyricsTranslateFrToEn : fipLyricsTranslateEnToFr;
}

async function saveFipTransCacheEntry(cacheKey, translations) {
  if (!cacheKey || !Array.isArray(translations)) return;
  const res = await chrome.storage.local.get({ fipLyricsTransCache: {} });
  const cache = res.fipLyricsTransCache || {};
  cache[cacheKey] = { translations, ts: Date.now() };
  const keys = Object.keys(cache);
  if (keys.length > FIP_TRANS_CACHE_LIMIT) {
    keys.sort((a, b) => (cache[a].ts || 0) - (cache[b].ts || 0));
    keys.slice(0, keys.length - FIP_TRANS_CACHE_LIMIT).forEach((k) => delete cache[k]);
  }
  await chrome.storage.local.set({ fipLyricsTransCache: cache });
}

async function translateLyricsLines(trackKey, lineTexts, targetLang = "fr") {
  if (!Array.isArray(lineTexts) || lineTexts.length === 0) return [];
  const cacheKey = getLyricsTransCacheKey(trackKey, targetLang);
  const res = await chrome.storage.local.get({
    fipLyricsTransCache: {},
    geminiApiKey: "",
    fipFastGeminiModel: "",
    lastWorkingGeminiModel: ""
  });
  const cached = res.fipLyricsTransCache && res.fipLyricsTransCache[cacheKey];
  if (cached && Array.isArray(cached.translations) && cached.translations.length === lineTexts.length) {
    return cached.translations;
  }

  const apiKey = (res.geminiApiKey || "").trim();
  if (!apiKey) return [];

  const preferredCandidates = [
    res.fipFastGeminiModel,
    res.lastWorkingGeminiModel,
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
    "gemini-2.0-flash"
  ]
    .filter(Boolean)
    .map((m) => String(m).replace(/^models\//, "").trim())
    .filter(Boolean);
  const candidateModels = [...new Set(preferredCandidates)].slice(0, 3);

  const instruction = targetLang === "en"
    ? "Translate each French song lyric line into natural English."
    : "Translate each song lyric line (from English or any other language) into natural French.";

  const prompt = [
    instruction,
    `Return ONLY a JSON array of strings with EXACTLY ${lineTexts.length} items, keeping the same order and leaving empty or symbol-only lines (like "\u266a") unchanged.`,
    "Input JSON array:",
    JSON.stringify(lineTexts)
  ].join("\n");

  const baseMaxTokens = Math.min(4096, Math.max(512, lineTexts.length * 40));

  for (const cleanModel of candidateModels) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${apiKey}`;
    const generationConfig = {
      responseMimeType: "application/json",
      temperature: 0.1,
      maxOutputTokens: baseMaxTokens
    };
    if (cleanModel.includes("2.5") && cleanModel.includes("flash")) {
      generationConfig.thinkingConfig = { thinkingBudget: 0 };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig
        })
      });
      if (!resp.ok) {
        console.warn(`[FIP Lyrics] Translation HTTP ${resp.status} on ${cleanModel}`);
        if (resp.status === 401 || resp.status === 403) {
          break;
        }
        continue;
      }
      const json = await resp.json();
      const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) continue;
      const cleaned = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed) && parsed.length > 0 && Math.abs(parsed.length - lineTexts.length) <= 2) {
        const aligned = parsed.slice(0, lineTexts.length);
        while (aligned.length < lineTexts.length) {
          aligned.push("");
        }
        await saveFipTransCacheEntry(cacheKey, aligned);
        if (cleanModel !== (res.fipFastGeminiModel || "").replace(/^models\//, "")) {
          chrome.storage.local.set({ fipFastGeminiModel: cleanModel });
        }
        return aligned;
      }
    } catch (err) {
      console.warn(`[FIP Lyrics] Translation error on ${cleanModel}:`, err);
    } finally {
      clearTimeout(timer);
    }
  }
  return [];
}

function buildInlineLyricLineEl(origText, frText, showBilingual) {
  const div = document.createElement("div");
  if (showBilingual && frText !== null && frText !== undefined) {
    div.className = "fip-lyric-line bilingual";
    const origSpan = document.createElement("span");
    origSpan.className = "fip-lyric-orig";
    origSpan.textContent = origText || "\u266a";
    const frSpan = document.createElement("span");
    frSpan.className = "fip-lyric-fr";
    frSpan.textContent = frText || "";
    div.appendChild(origSpan);
    div.appendChild(frSpan);
  } else {
    div.className = "fip-lyric-line";
    div.textContent = origText || " ";
  }
  return div;
}

function renderInlineLyricsFromState(state) {
  const bodyEl = document.getElementById("fip-lyrics-body");
  const modeBadge = document.getElementById("fip-lyrics-mode-badge");
  const syncControls = document.getElementById("fip-lyrics-sync-controls");
  const autoScrollWrap = document.getElementById("fip-lyrics-autoscroll-wrap");
  const translateWrap = document.getElementById("fip-lyrics-translate-wrap");
  if (!bodyEl || !state) return;

  stopFipLyricsSync();
  fipLyricsParsedLines = [];
  fipLyricsActiveIndex = -1;

  const translateLabel = document.getElementById("fip-lyrics-translate-label");
  const translateToggle = document.getElementById("fip-lyrics-translate-toggle");
  const canTranslate = Boolean(state.canTranslate);
  const transEnabled = isTranslationEnabledForState(state);
  if (translateWrap) translateWrap.classList.toggle("d-none", !canTranslate);
  if (translateLabel && state.translateLabel) translateLabel.textContent = state.translateLabel;
  if (translateToggle) translateToggle.checked = transEnabled;
  const translations = Array.isArray(state.translations) ? state.translations : [];
  const showBilingual = canTranslate && transEnabled && translations.length > 0;
  const suffix = showBilingual ? ` · ${state.translateLabel || "EN\u2192FR"}` : "";
  if (modeBadge) modeBadge.textContent = `${state.modeLabel}${suffix}`;

  bodyEl.innerHTML = "";
  if (state.isSynced) {
    fipLyricsParsedLines = state.syncedLines;
    if (syncControls) syncControls.classList.remove("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.remove("d-none");
    state.syncedLines.forEach((line, idx) => {
      bodyEl.appendChild(buildInlineLyricLineEl(line.text, translations[idx], showBilingual));
    });
    updateFipLyricsHighlight();
    fipLyricsSyncInterval = setInterval(updateFipLyricsHighlight, 300);
  } else {
    if (syncControls) syncControls.classList.add("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.add("d-none");
    state.plainLines.forEach((line, idx) => {
      bodyEl.appendChild(buildInlineLyricLineEl(line, translations[idx], showBilingual));
    });
  }

  chrome.storage.local.set({
    fipPopoutLyricsState: {
      title: state.track.title || "Lyrics",
      artist: state.track.artist || "",
      modeLabel: `${state.modeLabel}${suffix}`,
      trackStartTs: state.isSynced ? fipLyricsTrackStartTs : 0,
      syncedLines: state.isSynced ? state.syncedLines : [],
      plainText: state.isSynced ? "" : state.plainLines.join("\n"),
      lang: state.lang || "unknown",
      canTranslate,
      targetLang: state.targetLang || "",
      translateLabel: state.translateLabel || "",
      isEnglish: state.lang === "en",
      translations: canTranslate ? translations : []
    }
  });
}

async function applyCurrentLyricsTranslationAndRender() {
  if (!fipLastLyricsRenderData) return;
  const state = fipLastLyricsRenderData;
  const modeBadge = document.getElementById("fip-lyrics-mode-badge");
  const transLabel = state.translateLabel || "EN\u2192FR";

  if (state.canTranslate && isTranslationEnabledForState(state) && (!state.translations || state.translations.length === 0)) {
    if (state._translationPromise) {
      if (modeBadge) modeBadge.textContent = `Translating ${transLabel}...`;
      await state._translationPromise;
      if (fipLastLyricsRenderData === state) {
        renderInlineLyricsFromState(state);
      }
      return;
    }

    if (modeBadge) modeBadge.textContent = `Translating ${transLabel}...`;
    const sourceLines = state.isSynced
      ? state.syncedLines.map((l) => l.text)
      : state.plainLines;
    const trackKey = getFipTrackCacheKey(state.track.artist, state.track.title);
    const promise = translateLyricsLines(trackKey, sourceLines, state.targetLang || "fr");
    state._translationPromise = promise;
    try {
      const translated = await promise;
      if (Array.isArray(translated) && translated.length > 0) {
        state.translations = translated;
      }
    } finally {
      if (state._translationPromise === promise) {
        state._translationPromise = null;
      }
    }
    if (fipLastLyricsRenderData !== state) return;
  }
  renderInlineLyricsFromState(state);
}

function parseLrcLyrics(lrcText) {
  if (!lrcText) return [];
  const lines = [];
  const lineRegex = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\](.*)/;
  for (const rawLine of lrcText.split(/\r?\n/)) {
    const match = rawLine.match(lineRegex);
    if (!match) continue;
    const mins = parseInt(match[1], 10) || 0;
    const secs = parseInt(match[2], 10) || 0;
    const fracStr = match[3] || "0";
    const frac = parseInt(fracStr, 10) / Math.pow(10, fracStr.length);
    const text = (match[4] || "").trim();
    lines.push({
      timeSec: mins * 60 + secs + frac,
      text: text || "\u266a"
    });
  }
  lines.sort((a, b) => a.timeSec - b.timeSec);
  return lines;
}

async function fetchJsonWithTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    if (!resp.ok) return null;
    return await resp.json();
  } catch (err) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function cleanTrackPartForLyrics(text) {
  return (text || "")
    .replace(/\s*\([^)]*\)/g, " ")
    .replace(/\s*\[[^\]]*\]/g, " ")
    .replace(/\s+(feat\.?|ft\.?|avec)\s+.*/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function primaryArtistName(artist) {
  return cleanTrackPartForLyrics(artist)
    .split(/\s*(?:,|&|\/|\bet\b)\s*/i)[0]
    .trim();
}

async function fetchLyricsFromLrclib(artist, title) {
  const cleanArtist = (artist || "").trim();
  const cleanTitle = (title || "").trim();
  if (!cleanArtist && !cleanTitle) return null;

  // 1. LRCLIB exact lookup
  const exactParams = new URLSearchParams({
    artist_name: cleanArtist,
    track_name: cleanTitle
  });
  const exactData = await fetchJsonWithTimeout(`https://lrclib.net/api/get?${exactParams.toString()}`, 5000);
  if (exactData && (exactData.syncedLyrics || exactData.plainLyrics)) {
    return { ...exactData, source: "LRCLIB" };
  }

  // 2. LRCLIB fuzzy search (original + cleaned primary artist/title)
  const searchQueries = [];
  const rawQuery = `${cleanArtist} ${cleanTitle}`.trim();
  if (rawQuery) searchQueries.push(rawQuery);

  const simplifiedQuery = `${primaryArtistName(cleanArtist)} ${cleanTrackPartForLyrics(cleanTitle)}`.trim();
  if (simplifiedQuery && simplifiedQuery.toLowerCase() !== rawQuery.toLowerCase()) {
    searchQueries.push(simplifiedQuery);
  }

  for (const query of searchQueries) {
    const q = new URLSearchParams({ q: query });
    const results = await fetchJsonWithTimeout(`https://lrclib.net/api/search?${q.toString()}`, 5000);
    if (Array.isArray(results) && results.length > 0) {
      const bestSynced = results.find((r) => r && r.syncedLyrics);
      if (bestSynced) return { ...bestSynced, source: "LRCLIB" };
      const bestPlain = results.find((r) => r && r.plainLyrics);
      if (bestPlain) return { ...bestPlain, source: "LRCLIB" };
    }
  }

  // 3. Fallback: lyrics.ovh API (free, no key, 0 tokens)
  const ovhCandidates = [
    [cleanArtist, cleanTitle],
    [primaryArtistName(cleanArtist), cleanTrackPartForLyrics(cleanTitle)]
  ];
  const seen = new Set();
  for (const [a, t] of ovhCandidates) {
    if (!a || !t) continue;
    const key = `${a.toLowerCase()}::${t.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const ovhUrl = `https://api.lyrics.ovh/v1/${encodeURIComponent(a)}/${encodeURIComponent(t)}`;
    const ovhData = await fetchJsonWithTimeout(ovhUrl, 5000);
    if (ovhData && typeof ovhData.lyrics === "string" && ovhData.lyrics.trim().length > 20) {
      return {
        plainLyrics: ovhData.lyrics.trim(),
        syncedLyrics: "",
        source: "lyrics.ovh"
      };
    }
  }

  return null;
}

function updateFipLyricsHighlight() {
  if (!fipLyricsParsedLines.length || !fipLyricsTrackStartTs) return;
  const elapsedSec = (Date.now() / 1000) - fipLyricsTrackStartTs + fipLyricsOffsetSec;

  let activeIdx = -1;
  for (let i = 0; i < fipLyricsParsedLines.length; i++) {
    if (fipLyricsParsedLines[i].timeSec <= elapsedSec) {
      activeIdx = i;
    } else {
      break;
    }
  }
  if (activeIdx === fipLyricsActiveIndex) return;
  fipLyricsActiveIndex = activeIdx;

  const bodyEl = document.getElementById("fip-lyrics-body");
  if (!bodyEl) return;
  const lineEls = bodyEl.querySelectorAll(".fip-lyric-line");
  lineEls.forEach((el, idx) => {
    el.classList.toggle("active", idx === activeIdx);
    el.classList.toggle("past", activeIdx >= 0 && idx < activeIdx);
  });

  if (fipLyricsAutoScroll && activeIdx >= 0 && lineEls[activeIdx]) {
    lineEls[activeIdx].scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

async function openFipLyricsForTrack(track, options = {}) {
  const shouldScroll = Boolean(options && options.scrollIntoView);
  const collapseBody = document.getElementById("fip-lyrics-collapse-body");
  const toolbar = document.getElementById("fip-lyrics-toolbar");
  const bodyEl = document.getElementById("fip-lyrics-body");
  const modeBadge = document.getElementById("fip-lyrics-mode-badge");
  const syncControls = document.getElementById("fip-lyrics-sync-controls");
  const autoScrollWrap = document.getElementById("fip-lyrics-autoscroll-wrap");
  if (!collapseBody || !bodyEl) return;

  const nextTrackKey = getFipTrackCacheKey(track.artist, track.title);
  if (nextTrackKey === fipLyricsCurrentTrackKey && fipLyricsLoadingTrackKey === nextTrackKey) {
    collapseBody.classList.remove("d-none");
    updateFipLyricsToggleLabel();
    if (shouldScroll) {
      scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
    }
    return;
  }

  const reqSeq = ++fipLyricsRequestSeq;
  fipLyricsLoadingTrackKey = nextTrackKey;

  stopFipLyricsSync();
  fipLyricsParsedLines = [];
  fipLyricsActiveIndex = -1;
  if (nextTrackKey !== fipLyricsCurrentTrackKey) {
    setFipLyricsOffset(0);
  }
  fipLyricsTrackStartTs = Number(track.start) || 0;
  fipLyricsCurrentTrackKey = nextTrackKey;

  collapseBody.classList.remove("d-none");
  const popoutBtn = document.getElementById("fip-lyrics-popout-btn");
  const pinBtn = document.getElementById("fip-lyrics-pin-btn");
  const translateWrap = document.getElementById("fip-lyrics-translate-wrap");
  fipLastLyricsRenderData = null;
  updateFipLyricsToggleLabel();
  if (modeBadge) {
    modeBadge.classList.remove("d-none");
    modeBadge.textContent = "Searching...";
  }
  if (toolbar) toolbar.classList.add("d-none");
  if (syncControls) syncControls.classList.add("d-none");
  if (autoScrollWrap) autoScrollWrap.classList.add("d-none");
  if (translateWrap) translateWrap.classList.add("d-none");
  if (popoutBtn) popoutBtn.classList.add("d-none");
  if (pinBtn) pinBtn.classList.add("d-none");
  bodyEl.classList.add("fip-lyrics-compact");
  bodyEl.innerHTML = `<div class="fip-lyrics-empty-row"><span><span class="spinner-border spinner-border-sm me-2"></span>Searching LRCLIB &amp; lyrics.ovh (0 tokens)...</span></div>`;
  if (shouldScroll) {
    scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
  }

  let data = null;
  try {
    data = await fetchLyricsFromLrclib(track.artist, track.title);
  } finally {
    if (reqSeq === fipLyricsRequestSeq) {
      fipLyricsLoadingTrackKey = "";
    }
  }
  if (reqSeq !== fipLyricsRequestSeq || fipLyricsCurrentTrackKey !== nextTrackKey) {
    return;
  }

  if (!data) {
    if (modeBadge) {
      modeBadge.classList.remove("d-none");
      modeBadge.textContent = "Not found";
    }
    chrome.storage.local.set({ fipPopoutLyricsState: null });
    const searchQuery = encodeURIComponent(`${track.artist || ""} ${track.title || ""} paroles lyrics`.trim());
    bodyEl.classList.add("fip-lyrics-compact");
    bodyEl.innerHTML = `<div class="fip-lyrics-empty-row"><span>Not found on LRCLIB or lyrics.ovh.</span><a href="https://www.google.com/search?q=${searchQuery}" target="_blank" class="btn btn-sm fip-btn">Search on Google &#8599;</a></div>`;
    if (shouldScroll) {
      scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
    }
    return;
  }

  const parsed = data.syncedLyrics ? parseLrcLyrics(data.syncedLyrics) : [];
  const sourceLabel = data.source || "LRCLIB";
  const isSynced = parsed.length > 0 && fipLyricsTrackStartTs > 0;
  const plainLines = (data.plainLyrics || parsed.map((l) => l.text).join("\n")).split(/\r?\n/);
  const sampleText = isSynced ? parsed.map((l) => l.text).join(" ") : plainLines.join(" ");
  const lang = detectLyricsLanguage(sampleText);
  const transMeta = getLyricsTranslationMeta(lang);
  const sourceLines = isSynced ? parsed.map((l) => l.text) : plainLines;
  const dirEnabled = transMeta.canTranslate && (transMeta.targetLang === "en" ? fipLyricsTranslateFrToEn : fipLyricsTranslateEnToFr);

  let initialTranslations = [];
  if (dirEnabled) {
    const cacheKey = getLyricsTransCacheKey(nextTrackKey, transMeta.targetLang);
    const cacheRes = await chrome.storage.local.get({ fipLyricsTransCache: {} });
    if (reqSeq !== fipLyricsRequestSeq || fipLyricsCurrentTrackKey !== nextTrackKey) {
      return;
    }
    const cached = cacheRes.fipLyricsTransCache && cacheRes.fipLyricsTransCache[cacheKey];
    if (cached && Array.isArray(cached.translations) && cached.translations.length === sourceLines.length) {
      initialTranslations = cached.translations;
    }
  }

  fipLastLyricsRenderData = {
    track,
    modeLabel: isSynced ? `${sourceLabel} · synced` : `${sourceLabel} · full text`,
    isSynced,
    lang,
    canTranslate: transMeta.canTranslate,
    targetLang: transMeta.targetLang,
    translateLabel: transMeta.label,
    isEnglish: lang === "en",
    syncedLines: isSynced ? parsed : [],
    plainLines: isSynced ? [] : plainLines,
    translations: initialTranslations,
    _translationPromise: null
  };

  bodyEl.classList.remove("fip-lyrics-compact");
  if (toolbar) toolbar.classList.remove("d-none");
  if (popoutBtn) popoutBtn.classList.remove("d-none");
  if (pinBtn) {
    pinBtn.classList.remove("d-none");
  }
  renderInlineLyricsFromState(fipLastLyricsRenderData);
  if (shouldScroll) {
    scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
  }

  if (dirEnabled && fipLastLyricsRenderData.translations.length === 0) {
    await applyCurrentLyricsTranslationAndRender();
  }
}

async function classifyFipTrackWithGemini(track) {
  if (!track || (!track.title && !track.artist)) {
    return { error: "empty_track" };
  }
  if (track.title === "Unknown Track" && track.artist === "Unknown Artist") {
    return { error: "unknown_track" };
  }

  const cacheKey = getFipTrackCacheKey(track.artist, track.title);
  const res = await chrome.storage.local.get({
    fipRapCache: {},
    geminiApiKey: "",
    fipFastGeminiModel: "",
    lastWorkingGeminiModel: ""
  });
  const cache = res.fipRapCache || {};
  if (cache[cacheKey] && typeof cache[cacheKey].isRap === "boolean") {
    return {
      isRap: cache[cacheKey].isRap,
      isChanson: Boolean(cache[cacheKey].isChanson),
      genre: cache[cacheKey].genre || (cache[cacheKey].isRap ? "Rap/Hip-Hop" : "Non-rap"),
      cached: true,
      userOverride: Boolean(cache[cacheKey].userOverride)
    };
  }

  const apiKey = (res.geminiApiKey || "").trim();
  if (!apiKey) {
    return { error: "no_key" };
  }

  const prompt = [
    "Classify this music track.",
    `Artist: ${track.artist || "Unknown"}`,
    `Title: ${track.title || "Unknown"}`,
    track.album ? `Album: ${track.album}` : "",
    track.year ? `Year: ${track.year}` : "",
    'Reply JSON only: {"isRap": true|false, "isChanson": true|false, "genre": "short genre"}.',
    "isRap=true for rap, hip-hop, trap, drill, boom bap, French rap, cloud rap, grime.",
    "isChanson=true for French chanson, variete francaise, or lyric-focused French songs."
  ].filter(Boolean).join("\n");

  let result = null;
  const preferredModel = res.fipFastGeminiModel || res.lastWorkingGeminiModel || "";

  if (preferredModel) {
    result = await callGeminiQuickJson(apiKey, preferredModel, prompt, 8000);
  }

  if (!result) {
    let candidateModels = await getAllAvailableGeminiModels(apiKey);
    if (candidateModels.length === 0) {
      candidateModels = ["gemini-2.5-flash-lite", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
    } else {
      // Sort flash-lite models first for lowest latency
      candidateModels.sort((a, b) => {
        const aScore = a.includes("flash-lite") ? 0 : (a.includes("flash") ? 1 : 2);
        const bScore = b.includes("flash-lite") ? 0 : (b.includes("flash") ? 1 : 2);
        return aScore - bScore;
      });
    }
    for (const model of candidateModels.slice(0, 4)) {
      if (model === preferredModel) continue;
      result = await callGeminiQuickJson(apiKey, model, prompt, 8000);
      if (result) break;
    }
  }

  if (!result) {
    return { error: "api_error" };
  }

  if (result.model && result.model !== res.fipFastGeminiModel) {
    chrome.storage.local.set({ fipFastGeminiModel: result.model });
  }

  try {
    const cleaned = result.text.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
    const parsed = JSON.parse(cleaned);
    const entry = {
      isRap: Boolean(parsed.isRap),
      isChanson: Boolean(parsed.isChanson),
      genre: (parsed.genre || (parsed.isRap ? "Rap/Hip-Hop" : "Non-rap")).toString().slice(0, 40),
      ts: Date.now()
    };
    await saveFipRapCacheEntry(cacheKey, entry);
    return { ...entry, cached: false, elapsedMs: result.elapsedMs, model: result.model };
  } catch (parseErr) {
    console.warn("Could not parse Gemini rap classification:", parseErr, result.text);
    return { error: "parse_error" };
  }
}

async function fetchStationLiveTrack(station) {
  let title = "";
  let artist = "";
  let album = "";
  let year = "";
  let label = "";
  let cover = "";
  let start = 0;
  let end = 0;

  // 1. Try pullId first if available (provides rich metadata: album, year, label, start/end)
  if (station.pullId) {
    try {
      const pullUrl = "https://api.radiofrance.fr/livemeta/pull/" + station.pullId + "?ts=" + Date.now();
      const pullResp = await fetch(pullUrl);
      if (pullResp.ok) {
        const pullData = await pullResp.json();
        const nowTs = Math.floor(Date.now() / 1000);
        const steps = Object.values(pullData.steps || {});
        // Strictly prefer song steps that have already started (skip radio shows & future schedule items)
        let songs = steps.filter((s) => s && s.embedType === "song");
        if (songs.length === 0) {
          songs = steps.filter((s) => s && s.title && (Number(s.start) || 0) <= nowTs && ((Number(s.end) || 0) - (Number(s.start) || 0)) < 1200);
        }
        const startedSongs = songs.filter((s) => (Number(s.start) || 0) <= nowTs);
        let songData = startedSongs.find((s) => s.start <= nowTs && nowTs <= s.end);
        if (!songData && startedSongs.length > 0) {
          startedSongs.sort((a, b) => (b.start || 0) - (a.start || 0));
          songData = startedSongs[0];
        }
        if (songData) {
          title = songData.title || songData.name || "";
          artist = songData.authors || songData.performers || (songData.highlightedArtists && songData.highlightedArtists[0]) || songData.artist || "";
          album = songData.titreAlbum || songData.album?.title || songData.album || "";
          year = songData.anneeEditionMusique || songData.releaseYear || songData.year || "";
          label = songData.label || "";
          cover = songData.visual || songData.coverUrl || songData.cover?.src || "";
          start = Number(songData.start) || 0;
          end = Number(songData.end) || 0;
        }
      }
    } catch (pullErr) {
      console.warn("Pull fetch failed, falling back to live endpoint:", pullErr);
    }
  }

  // 2. If no song from pull, fetch transistor live endpoint
  if (!title || !artist) {
    const liveUrl = "https://api.radiofrance.fr/livemeta/live/" + station.stationId + "/transistor_musical_player?ts=" + Date.now();
    const liveResp = await fetch(liveUrl);
    if (liveResp.ok) {
      const liveData = await liveResp.json();
      const now = liveData.now || {};
      const secondLine = (now.secondLine || "").trim();
      if (secondLine.includes(" \u2022 ")) {
        const parts = secondLine.split(" \u2022 ");
        artist = parts[0].trim();
        title = parts.slice(1).join(" \u2022 ").trim();
      } else if (secondLine.includes(" - ")) {
        const parts = secondLine.split(" - ");
        artist = parts[0].trim();
        title = parts.slice(1).join(" - ").trim();
      } else if (secondLine) {
        title = secondLine;
        artist = now.firstLine || station.name;
      }

      if (!album && now.firstLine) {
        album = now.firstLine;
      }

      if (!cover && now.cover) {
        cover = "https://www.radiofrance.fr/pikapi/images/" + now.cover + "/400x400";
      }

      if (!start && now.startTime) {
        start = Number(now.startTime) || 0;
      }

      if (!end && now.endTime) {
        end = Number(now.endTime) || 0;
      }
    }
  }

  title = title || "Unknown Track";
  artist = artist || "Unknown Artist";
  cover = cover || "../icons/icon48.png";

  const resultTrack = {
    title,
    artist,
    album,
    year,
    label,
    start,
    end,
    origin: station.name,
    stationTag: station.tag,
    coverUrl: cover,
    links: generateSearchLinks(artist, title)
  };
  seedFipPeekCacheFromTrack(station.id, resultTrack);
  return resultTrack;
}

function renderFipTrackUI(track, station) {
  const titleEl = document.getElementById("fip-title");
  const artistEl = document.getElementById("fip-artist");
  const albumEl = document.getElementById("fip-album");
  const coverEl = document.getElementById("fip-cover");

  currentFipTrack = track;
  titleEl.textContent = track.title;
  artistEl.textContent = track.artist;
  albumEl.textContent = [track.album, track.year].filter(Boolean).join(" - ") || station.name;
  coverEl.src = track.coverUrl;
  updateSearchLinks("fip-link-", track.links);
}

async function evaluateAntiRapForTrack(track, stationKey, seq) {
  if (fipIsSwitching) {
    return;
  }

  const monitorAntiRap = fipAntiRapEnabled && isFipAntiRapMonitoredStation(stationKey);
  setFipGenreBadge("Checking genre...", "bg-light text-secondary border");
  updateFipLyricsButtonVisibility(false);

  const verdict = await classifyFipTrackWithGemini(track);
  if (seq !== fipCheckSequence) return;

  if (verdict.error === "no_key") {
    setFipGenreBadge("Set Gemini key", "bg-warning-subtle text-dark border border-warning", "Configure Gemini API Key in Parameters");
    if (monitorAntiRap) {
      showFipAntiRapAlert(
        "alert-warning",
        "!",
        "Gemini API key missing. Open Parameters to configure it and enable Auto-skip Rap.",
        false,
        true
      );
    }
    return;
  }

  if (verdict.error) {
    setFipGenreBadge("Genre unknown", "bg-light text-muted border");
    if (stationKey === "fip_sacre_francais") {
      updateFipLyricsButtonVisibility(true);
    }
    scheduleNextFipCheck(track.end);
    return;
  }

  const tip = verdict.cached
    ? "Cached classification"
    : `${verdict.model || "Gemini"} (${verdict.elapsedMs || "?"}ms)`;

  // Pre-populate the editable Genre input in Save to Music Library (only if not manually edited for this track)
  const genreInput = document.getElementById("fip-input-genre");
  const trackKey = getFipTrackCacheKey(track.artist, track.title);
  if (genreInput && verdict.genre) {
    if (genreInput.getAttribute("data-track-key") !== trackKey || !genreInput.value.trim()) {
      genreInput.value = verdict.genre;
      genreInput.setAttribute("data-track-key", trackKey);
    }
  }
  if (currentFipTrack && getFipTrackCacheKey(currentFipTrack.artist, currentFipTrack.title) === trackKey) {
    currentFipTrack.genre = verdict.genre || "";
  }

  // Auto-open and load lyrics based on preference
  const shouldAutoSearchLyrics = fipLyricsSearchMode === "always" || isChansonGenre(verdict, stationKey);
  const currentKey = getFipTrackCacheKey(track.artist, track.title);
  if (shouldAutoSearchLyrics) {
    if (fipLyricsCurrentTrackKey === currentKey && (fipLyricsLoadingTrackKey === currentKey || fipLastLyricsRenderData)) {
      if (
        fipLastLyricsRenderData &&
        fipLastLyricsRenderData.canTranslate &&
        isTranslationEnabledForState(fipLastLyricsRenderData) &&
        (!fipLastLyricsRenderData.translations || fipLastLyricsRenderData.translations.length === 0)
      ) {
        applyCurrentLyricsTranslationAndRender();
      }
    } else {
      openFipLyricsForTrack(track);
    }
  } else {
    if (fipLyricsCurrentTrackKey && fipLyricsCurrentTrackKey !== currentKey) {
      closeFipLyricsCard();
      fipLastLyricsRenderData = null;
      fipLyricsCurrentTrackKey = "";
      const toolbar = document.getElementById("fip-lyrics-toolbar");
      const modeBadge = document.getElementById("fip-lyrics-mode-badge");
      if (toolbar) toolbar.classList.add("d-none");
      if (modeBadge) {
        modeBadge.textContent = "";
        modeBadge.classList.add("d-none");
      }
    }
  }

  if (!verdict.isRap) {
    setFipGenreBadge(verdict.genre, "bg-success-subtle text-success border border-success-subtle", tip);
    scheduleNextFipCheck(track.end);
    return;
  }

  // Track is rap: always display badge, only auto-switch if enabled on FIP / FIP Nouveautes
  setFipGenreBadge(`🤢 ${verdict.genre}`, "bg-danger-subtle text-danger border border-danger-subtle", tip);
  if (!monitorAntiRap) {
    scheduleNextFipCheck(track.end);
    return;
  }

  // Rap detected on monitored station!
  const currentStation = FIP_STATIONS[stationKey];
  const currentLabel = formatFipTrackLabel(track);

  const audioEl = document.getElementById("fip-audio-element");
  const isPlaying = isFipAudioPlaying(audioEl);
  if (!isPlaying) {
    showFipAntiRapAlert(
      "alert-warning",
      "🤢",
      `Rap detected on ${currentStation.name} ("${currentLabel}"). Press Play to auto-switch.`,
      true,
      false,
      [stationKey]
    );
    fipLastSkippedTrack = track;
    fipLastSkippedFromStation = stationKey;
    return;
  }

  // Switch automatically across all FIP stations in circular order while playing
  fipIsSwitching = true;
  try {
    const startIdx = Math.max(0, FIP_STATION_ORDER.indexOf(stationKey));
    const skippedKeys = [stationKey];
    const skippedEntries = [{ stationName: currentStation.name, trackLabel: currentLabel }];
    const skippedSummaries = [`${currentStation.name} ("${currentLabel}")`];
    fipLastSkippedTrack = track;
    fipLastSkippedFromStation = stationKey;

    let safeKey = null;
    let safeTrack = null;
    let safeVerdict = null;

    for (let step = 1; step < FIP_STATION_ORDER.length; step++) {
      const candidateKey = FIP_STATION_ORDER[(startIdx + step) % FIP_STATION_ORDER.length];
      const candidateStation = FIP_STATIONS[candidateKey];
      if (!candidateStation) continue;

      setFipGenreBadge(`Checking ${candidateStation.name}...`, "bg-warning-subtle text-dark border border-warning");
      const candidateTrack = await fetchStationLiveTrack(candidateStation);
      const candidateVerdict = await classifyFipTrackWithGemini(candidateTrack);

      if (candidateVerdict && candidateVerdict.isRap === true) {
        const candidateLabel = formatFipTrackLabel(candidateTrack);
        skippedKeys.push(candidateKey);
        skippedEntries.push({ stationName: candidateStation.name, trackLabel: candidateLabel });
        skippedSummaries.push(`${candidateStation.name} ("${candidateLabel}")`);
      } else {
        safeKey = candidateKey;
        safeTrack = candidateTrack;
        safeVerdict = candidateVerdict;
        break;
      }
    }

    if (!safeKey) {
      // ALL FIP stations are playing rap at the same time: STRIKE!
      const totalStations = FIP_STATION_ORDER.length;
      clearFipAutoCheckTimer();
      stopFipAudioStream(audioEl);
      setFipPlayButtonState(false);
      setFipStoppedState(true);
      updateFipStationButtonsUI();
      setFipGenreBadge(`STRIKE! ${totalStations}/${totalStations} rap`, "bg-danger text-white");
      const complaintEmail = buildFipComplaintEmail(skippedEntries, true);
      showFipAntiRapAlert(
        "alert-danger",
        "🎳🤢",
        `STRIKE! ALL ${totalStations} FIP stations are playing rap right now! Audio paused. (${skippedSummaries.join(" · ")})`,
        true,
        false,
        skippedKeys,
        complaintEmail
      );
    } else {
      const safeStation = FIP_STATIONS[safeKey];
      await switchFipStation(safeKey, true);
      renderFipTrackUI(safeTrack, safeStation);
      if (safeVerdict && !safeVerdict.error && !safeVerdict.isRap) {
        const safeTip = safeVerdict.cached
          ? "Cached classification"
          : `${safeVerdict.model || "Gemini"} (${safeVerdict.elapsedMs || "?"}ms)`;
        setFipGenreBadge(safeVerdict.genre, "bg-success-subtle text-success border border-success-subtle", safeTip);
      } else {
        setFipGenreBadge("Switched", "bg-warning-subtle text-dark border border-warning");
      }

      const isMultiSkip = skippedKeys.length > 1;
      const emoji = isMultiSkip ? "🤢".repeat(Math.min(skippedKeys.length, 3)) : "🤢";
      const alertClass = isMultiSkip ? "alert-danger" : "alert-warning";
      const msg = isMultiSkip
        ? `Rap on ${skippedKeys.length} stations (${skippedSummaries.join(" · ")}) -> switched to ${safeStation.name}.`
        : `Rap detected on ${currentStation.name} ("${currentLabel}") -> switched to ${safeStation.name}.`;
      const complaintEmail = isMultiSkip
        ? buildFipComplaintEmail(skippedEntries, false, safeStation.name)
        : "";

      showFipAntiRapAlert(alertClass, emoji, msg, true, false, skippedKeys, complaintEmail);
      scheduleNextFipCheck(safeTrack.end);
    }
  } finally {
    fipIsSwitching = false;
  }
}

async function refreshFipLive(isAutoPoll = false) {
  const loadingEl = document.getElementById("fip-loading");
  const loadingTextEl = document.getElementById("fip-loading-text");
  const contentEl = document.getElementById("fip-content");
  const titleEl = document.getElementById("fip-title");
  const artistEl = document.getElementById("fip-artist");
  const albumEl = document.getElementById("fip-album");
  const coverEl = document.getElementById("fip-cover");

  const stationKey = currentStationKey;
  const station = getActiveStation();
  const seq = ++fipCheckSequence;

  if (!isAutoPoll && loadingTextEl) {
    loadingTextEl.textContent = "Fetching live track from " + station.name + "...";
  }

  let track = null;
  try {
    if (!isAutoPoll) {
      loadingEl.classList.remove("d-none");
      contentEl.classList.add("opacity-50");
    }

    track = await fetchStationLiveTrack(station);
    if (seq !== fipCheckSequence) return;

    const newTrackKey = getFipTrackCacheKey(track.artist, track.title);
    const sameTrackAsBefore = (
      isAutoPoll &&
      newTrackKey === fipLastRenderedTrackKey &&
      stationKey === fipLastRenderedStationKey
    );

    if (sameTrackAsBefore) {
      // Avoid flickering, re-calling Gemini, or re-fetching lyrics during boundary fast-polling
      scheduleNextFipCheck(track.end);
      return;
    }

    fipLastRenderedTrackKey = newTrackKey;
    fipLastRenderedStationKey = stationKey;
    fipBoundaryRetryCount = 0;
    renderFipTrackUI(track, station);
    seedFipPeekCacheFromTrack(station.id, track);
  } catch (err) {
    console.warn("Could not fetch FIP live directly:", err);
    if (!isAutoPoll) {
      titleEl.textContent = station.name + " Live";
      artistEl.textContent = "Radio France";
      albumEl.textContent = "Click refresh or open FIP website";
      coverEl.src = "../icons/icon48.png";
    } else {
      scheduleNextFipCheck(0);
      return;
    }
  } finally {
    loadingEl.classList.add("d-none");
    contentEl.classList.remove("opacity-50");
  }

  // Run genre check on all FIP stations after hiding the spinner so the UI stays responsive
  if (track) {
    const newTrackKey = getFipTrackCacheKey(track.artist, track.title);
    if (fipLyricsCurrentTrackKey && newTrackKey !== fipLyricsCurrentTrackKey) {
      setFipLyricsOffset(0);
      closeFipLyricsCard();
    }
    evaluateAntiRapForTrack(track, stationKey, seq);
  }
}

function generateSearchLinks(artist, title) {
  const query = encodeURIComponent((artist + " " + title).trim());
  return {
    youtube: `https://www.youtube.com/results?search_query=${query}`,
    discogs: `https://www.discogs.com/search/?q=${query}&type=all`,
    spotify: `https://open.spotify.com/search/${query}`,
    wikipedia: `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(artist)}`,
    bandcamp: `https://bandcamp.com/search?q=${query}`
  };
}

function updateSearchLinks(prefix, links) {
  const yt = document.getElementById(prefix + "yt");
  const discogs = document.getElementById(prefix + "discogs");
  const spotify = document.getElementById(prefix + "spotify");
  const wiki = document.getElementById(prefix + "wiki");
  const bandcamp = document.getElementById(prefix + "bandcamp");

  if (yt && links.youtube) yt.href = links.youtube;
  if (discogs && links.discogs) discogs.href = links.discogs;
  if (spotify && links.spotify) spotify.href = links.spotify;
  if (wiki && links.wikipedia) wiki.href = links.wikipedia;
  if (bandcamp && links.bandcamp) bandcamp.href = links.bandcamp;
}

// 2. GLOBAL MUSIC LIBRARY MODULE
function setupLibraryModule() {
  const searchInput = document.getElementById("library-search-input");
  const filterOrigin = document.getElementById("library-filter-origin");
  const filterRating = document.getElementById("library-filter-rating");
  const filterTag = document.getElementById("library-filter-tag");
  const addBtn = document.getElementById("library-manual-add-btn");
  const modalSaveBtn = document.getElementById("modal-track-save-btn");

  const exportJsonBtn = document.getElementById("export-json-btn");
  const exportCsvBtn = document.getElementById("export-csv-btn");
  const importInput = document.getElementById("import-json-input");

  searchInput.addEventListener("input", filterAndRenderLibrary);
  filterOrigin.addEventListener("change", filterAndRenderLibrary);
  filterRating.addEventListener("change", filterAndRenderLibrary);
  filterTag.addEventListener("change", filterAndRenderLibrary);

  addBtn.addEventListener("click", () => openTrackModal(null));
  modalSaveBtn.addEventListener("click", handleModalSave);

  exportJsonBtn.addEventListener("click", exportLibraryAsJson);
  exportCsvBtn.addEventListener("click", exportLibraryAsCsv);
  importInput.addEventListener("change", handleImportJson);
}

async function loadLibrary() {
  const res = await chrome.storage.local.get({ musicLibrary: [] });
  currentLibrary = res.musicLibrary || [];
  updateLibraryBadge();
  populateTagFilter();
  filterAndRenderLibrary();
}

async function saveTrackToLibrary(track) {
  const existingIndex = currentLibrary.findIndex((t) => t.id === track.id);
  if (existingIndex >= 0) {
    currentLibrary[existingIndex] = track;
  } else {
    currentLibrary.unshift(track);
  }
  await chrome.storage.local.set({ musicLibrary: currentLibrary });
  updateLibraryBadge();
  populateTagFilter();
  filterAndRenderLibrary();
}

async function deleteTrackFromLibrary(trackId) {
  currentLibrary = currentLibrary.filter((t) => t.id !== trackId);
  await chrome.storage.local.set({ musicLibrary: currentLibrary });
  updateLibraryBadge();
  populateTagFilter();
  filterAndRenderLibrary();
}

function updateLibraryBadge() {
  const badge = document.getElementById("library-count-badge");
  if (badge) {
    badge.textContent = currentLibrary.length;
  }
}

function populateTagFilter() {
  const tagSelect = document.getElementById("library-filter-tag");
  if (!tagSelect) return;

  const currentSelection = tagSelect.value;
  const tagSet = new Set();
  currentLibrary.forEach((t) => {
    (t.tags || []).forEach((tag) => tagSet.add(tag));
  });

  tagSelect.innerHTML = `<option value="">All Tags</option>`;
  Array.from(tagSet).sort().forEach((tag) => {
    const opt = document.createElement("option");
    opt.value = tag;
    opt.textContent = tag;
    if (tag === currentSelection) opt.selected = true;
    tagSelect.appendChild(opt);
  });
}

function filterAndRenderLibrary() {
  const container = document.getElementById("library-tracks-container");
  const emptyMsg = document.getElementById("library-empty-msg");
  const term = document.getElementById("library-search-input").value.toLowerCase().trim();
  const selectedOrigin = document.getElementById("library-filter-origin").value;
  const selectedRating = parseInt(document.getElementById("library-filter-rating").value, 10) || 0;
  const selectedTag = document.getElementById("library-filter-tag").value;

  const filtered = currentLibrary.filter((track) => {
    if (selectedOrigin && track.origin !== selectedOrigin) return false;
    if (selectedRating && (track.rating || 0) < selectedRating) return false;
    if (selectedTag && !(track.tags || []).includes(selectedTag)) return false;

    if (term) {
      const matchTitle = (track.title || "").toLowerCase().includes(term);
      const matchArtist = (track.artist || "").toLowerCase().includes(term);
      const matchAlbum = (track.album || "").toLowerCase().includes(term);
      const matchNotes = (track.notes || "").toLowerCase().includes(term);
      const matchTags = (track.tags || []).some((tg) => tg.toLowerCase().includes(term));
      if (!matchTitle && !matchArtist && !matchAlbum && !matchNotes && !matchTags) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = "";
    emptyMsg.classList.remove("d-none");
    return;
  }

  emptyMsg.classList.add("d-none");
  container.innerHTML = "";

  filtered.forEach((track) => {
    const card = document.createElement("div");
    card.className = "card shadow-sm p-2 track-card bg-white";

    const tagBadges = (track.tags || [])
      .map((tag) => `<span class="tag-badge">#${escapeHtml(tag)}</span>`)
      .join(" ");

    const links = track.links || generateSearchLinks(track.artist, track.title);
    const createdStr = track.createdAt ? new Date(track.createdAt).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }) : "";
    const updatedStr = (track.updatedAt && track.updatedAt !== track.createdAt) ? new Date(track.updatedAt).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }) : "";

    card.innerHTML = `
      <div class="d-flex justify-content-between align-items-start mb-1">
        <div class="min-w-0 flex-grow-1 me-2">
          <div class="fw-bold text-dark text-truncate">${escapeHtml(track.title)}</div>
          <div class="small text-secondary text-truncate">${escapeHtml(track.artist)} ${track.album ? `• <em>${escapeHtml(track.album)}</em>` : ""} ${track.year ? `(${escapeHtml(track.year)})` : ""}</div>
        </div>
        <div class="text-end flex-shrink-0">
          <span class="badge bg-secondary origin-badge">${escapeHtml(track.origin || "Manual")}</span>
          <div>${renderStarDisplay(track.rating || 0)}</div>
        </div>
      </div>
      ${track.notes ? `<div class="small text-muted mb-1 fst-italic">"${escapeHtml(track.notes)}"</div>` : ""}
      <div class="d-flex justify-content-between align-items-center text-muted mb-1" style="font-size:0.7rem;">
        <span>${createdStr ? `Added: ${createdStr}` : ""}</span>
        ${updatedStr ? `<span>(Mod: ${updatedStr})</span>` : ""}
      </div>
      <div class="d-flex flex-wrap gap-1 align-items-center justify-content-between mt-1 pt-1 border-top">
        <div class="d-flex flex-wrap gap-1 align-items-center">
          ${tagBadges}
        </div>
        <div class="d-flex gap-1 align-items-center">
          <a href="${links.youtube}" target="_blank" class="badge bg-danger text-decoration-none py-1">YT</a>
          <a href="${links.discogs}" target="_blank" class="badge bg-dark text-decoration-none py-1">Discogs</a>
          <a href="${links.spotify}" target="_blank" class="badge bg-success text-decoration-none py-1">Spotify</a>
          <button class="btn btn-sm btn-outline-secondary py-0 px-2 btn-edit-track" title="Edit track" style="font-size:0.75rem;">Edit</button>
          <button class="btn btn-sm btn-outline-danger py-0 px-2 btn-delete-track" title="Delete track" style="font-size:0.75rem;">Del</button>
        </div>
      </div>
    `;

    card.querySelector(".btn-edit-track").addEventListener("click", () => openTrackModal(track));
    card.querySelector(".btn-delete-track").addEventListener("click", () => {
      if (confirm(`Remove "${track.title}" from library?`)) {
        deleteTrackFromLibrary(track.id);
      }
    });

    container.appendChild(card);
  });
}

function openTrackModal(track) {
  const modalIdEl = document.getElementById("modal-track-id");
  const modalTitleEl = document.getElementById("modal-track-title");
  const modalArtistEl = document.getElementById("modal-track-artist");
  const modalAlbumEl = document.getElementById("modal-track-album");
  const modalYearEl = document.getElementById("modal-track-year");
  const modalOriginEl = document.getElementById("modal-track-origin");
  const modalTagsEl = document.getElementById("modal-track-tags");
  const modalNotesEl = document.getElementById("modal-track-notes");
  const modalLabel = document.getElementById("trackModalLabel");

  if (track) {
    modalLabel.textContent = "Edit Track";
    modalIdEl.value = track.id;
    modalTitleEl.value = track.title || "";
    modalArtistEl.value = track.artist || "";
    modalAlbumEl.value = track.album || "";
    modalYearEl.value = track.year || "";
    modalOriginEl.value = track.origin || "Manual";
    modalTagsEl.value = (track.tags || []).join(", ");
    modalNotesEl.value = track.notes || "";
    setStarRating("modal-star-rating", track.rating || 0);
  } else {
    modalLabel.textContent = "Add New Track";
    modalIdEl.value = "";
    modalTitleEl.value = "";
    modalArtistEl.value = "";
    modalAlbumEl.value = "";
    modalYearEl.value = "";
    modalOriginEl.value = "Manual";
    modalTagsEl.value = "";
    modalNotesEl.value = "";
    setStarRating("modal-star-rating", 0);
  }

  if (trackModalInstance) {
    trackModalInstance.show();
  }
}

function handleModalSave() {
  const title = document.getElementById("modal-track-title").value.trim();
  const artist = document.getElementById("modal-track-artist").value.trim();
  if (!title || !artist) {
    alert("Title and Artist are required.");
    return;
  }

  const existingId = document.getElementById("modal-track-id").value;
  const existingTrack = existingId ? currentLibrary.find((t) => t.id === existingId) : null;
  const id = existingId || ("trk_" + Date.now() + "_" + Math.floor(Math.random() * 1000));
  const createdAt = existingTrack?.createdAt || Date.now();
  const updatedAt = Date.now();

  const album = document.getElementById("modal-track-album").value.trim();
  const year = document.getElementById("modal-track-year").value.trim();
  const origin = document.getElementById("modal-track-origin").value.trim() || "Manual";
  const tags = document.getElementById("modal-track-tags").value
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  const notes = document.getElementById("modal-track-notes").value.trim();
  const rating = parseInt(document.getElementById("modal-star-rating").getAttribute("data-rating"), 10) || 0;

  const track = {
    id,
    title,
    artist,
    album,
    year,
    origin,
    tags,
    rating,
    notes,
    links: generateSearchLinks(artist, title),
    createdAt: createdAt,
    updatedAt: updatedAt
  };

  saveTrackToLibrary(track);

  if (trackModalInstance) {
    trackModalInstance.hide();
  }
}

function exportLibraryAsJson() {
  const jsonStr = JSON.stringify(currentLibrary, null, 2);
  downloadBlob(jsonStr, "music_library.json", "application/json");
}

function exportLibraryAsCsv() {
  const headers = ["ID", "Title", "Artist", "Album", "Year", "Origin", "Rating", "Tags", "Notes", "CreatedAt", "UpdatedAt"];
  const rows = currentLibrary.map((t) => [
    t.id,
    `"${(t.title || "").replace(/"/g, '""')}"`,
    `"${(t.artist || "").replace(/"/g, '""')}"`,
    `"${(t.album || "").replace(/"/g, '""')}"`,
    t.year || "",
    `"${(t.origin || "").replace(/"/g, '""')}"`,
    t.rating || 0,
    `"${(t.tags || []).join(",")}"`,
    `"${(t.notes || "").replace(/"/g, '""')}"`,
    t.createdAt ? `"${new Date(t.createdAt).toISOString()}"` : "",
    t.updatedAt ? `"${new Date(t.updatedAt).toISOString()}"` : (t.createdAt ? `"${new Date(t.createdAt).toISOString()}"` : "")
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  downloadBlob(csvContent, "music_library.csv", "text/csv");
}

function handleImportJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const imported = JSON.parse(e.target.result);
      if (!Array.isArray(imported)) {
        throw new Error("Invalid format: expected JSON array of tracks.");
      }

      let addedCount = 0;
      imported.forEach((item) => {
        if (item.title && item.artist) {
          const itemKey = (item.artist + " - " + item.title).toLowerCase();
          const exists = currentLibrary.some(
            (t) => t.id === item.id || (t.artist + " - " + t.title).toLowerCase() === itemKey
          );
          if (!exists) {
            if (!item.id) item.id = "trk_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
            if (!item.createdAt) item.createdAt = Date.now();
            if (!item.updatedAt) item.updatedAt = item.createdAt;
            currentLibrary.push(item);
            addedCount++;
          }
        }
      });

      await chrome.storage.local.set({ musicLibrary: currentLibrary });
      alert(`Import complete! Added ${addedCount} new track(s).`);
      updateLibraryBadge();
      populateTagFilter();
      filterAndRenderLibrary();
    } catch (err) {
      alert("Error parsing JSON file: " + err.message);
    }
  };
  reader.readAsText(file);
}

function downloadBlob(content, filename, contentType) {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// 0. GLOBAL PARAMETERS MODULE
function setupGuiTunerModule(initialCfg) {
  const engine = window.GuiThemeEngine;
  if (!engine) return;

  const panel = document.getElementById("gui-tuner-panel");
  const toggleBtn = document.getElementById("btn-toggle-gui-tuner");
  const closeBtn = document.getElementById("tuner-close-btn");
  const paramsOpenBtn = document.getElementById("params-open-tuner-btn");
  const presetsGrid = document.getElementById("tuner-presets-grid");
  const favoritesGrid = document.getElementById("tuner-favorites-grid");
  const favNameInput = document.getElementById("tuner-fav-name-input");
  const favSaveBtn = document.getElementById("tuner-fav-save-btn");
  const randomBtn = document.getElementById("tuner-random-btn");
  const resetBtn = document.getElementById("tuner-reset-btn");
  const fontSelect = document.getElementById("tuner-font-select");
  const colorInputs = {
    bg: document.getElementById("tuner-color-bg"),
    surface: document.getElementById("tuner-color-surface"),
    accent: document.getElementById("tuner-color-accent"),
    text: document.getElementById("tuner-color-text"),
    border: document.getElementById("tuner-color-border")
  };
  const faders = Array.from(document.querySelectorAll("#gui-tuner-panel .mixer-fader"));
  const resetFaderBtns = Array.from(document.querySelectorAll("#gui-tuner-panel .mixer-reset-btn"));
  const pads = Array.from(document.querySelectorAll("#gui-tuner-panel .synth-pad"));
  const fxBurstTimers = {};

  let currentCfg = engine.normalizeConfig(initialCfg || engine.DEFAULT_CONFIG);
  let lastCustomCfg = currentCfg.customColors ? engine.normalizeConfig(currentCfg) : null;
  let savedFavorites = [];

  function rememberCustomConfig(cfg, persist = true) {
    if (!cfg) return;
    lastCustomCfg = engine.normalizeConfig(Object.assign({}, cfg, { customColors: true }));
    if (persist && engine.saveLastCustomStyle) {
      engine.saveLastCustomStyle(lastCustomCfg);
    }
    syncCustomPresetButtonUI();
  }

  function syncCustomPresetButtonUI() {
    const customBtn = document.getElementById("tuner-preset-custom-btn");
    if (!customBtn) return;
    const dots = customBtn.querySelectorAll(".tuner-swatch-dot");
    if (!lastCustomCfg) {
      customBtn.disabled = true;
      customBtn.classList.remove("is-active");
      customBtn.title = "Tweak any color to store a Custom palette";
      const placeholders = ["#334155", "#475569", "#64748b"];
      dots.forEach((dot, idx) => {
        dot.style.backgroundColor = placeholders[idx] || "#475569";
      });
      return;
    }

    customBtn.disabled = false;
    customBtn.title = "Restore your last custom palette";
    const swatches = [lastCustomCfg.bg, lastCustomCfg.surface, lastCustomCfg.accent];
    dots.forEach((dot, idx) => {
      dot.style.backgroundColor = swatches[idx] || lastCustomCfg.accent;
    });
    const isActive = Boolean(
      currentCfg.customColors || (engine.configsEqual && engine.configsEqual(currentCfg, lastCustomCfg))
    );
    customBtn.classList.toggle("is-active", isActive);
  }

  function setPanelOpen(isOpen) {
    if (!panel) return;
    panel.classList.toggle("d-none", !isOpen);
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }
  }

  function formatFaderValue(key, val) {
    if (key === "borderWidth" || key === "radius") return `${val}px`;
    if (key === "hue") return `${val}\u00b0`;
    if (key === "saturation") return `${val}%`;
    return String(val);
  }

  function syncFaderUI(faderEl, value) {
    const key = faderEl.getAttribute("data-fader");
    const defaultVal = Number(faderEl.getAttribute("data-default"));
    faderEl.value = String(value);
    const readout = document.getElementById(`fader-val-${key}`);
    if (readout) {
      readout.textContent = formatFaderValue(key, value);
    }
    const resetBtnEl = resetFaderBtns.find((btn) => btn.getAttribute("data-reset-fader") === key);
    if (resetBtnEl) {
      resetBtnEl.classList.toggle("is-modified", Number(value) !== defaultVal);
    }
  }

  function triggerFxBurst(className, durationMs) {
    const root = document.documentElement;
    if (!root) return;
    if (fxBurstTimers[className]) {
      clearTimeout(fxBurstTimers[className]);
    }
    root.classList.remove(className);
    void root.offsetWidth;
    root.classList.add(className);
    fxBurstTimers[className] = setTimeout(() => {
      root.classList.remove(className);
      delete fxBurstTimers[className];
    }, durationMs);
  }

  function syncControlsFromConfig(cfg) {
    if (colorInputs.bg) colorInputs.bg.value = cfg.bg;
    if (colorInputs.surface) colorInputs.surface.value = cfg.surface;
    if (colorInputs.accent) colorInputs.accent.value = cfg.accent;
    if (colorInputs.text) colorInputs.text.value = cfg.text;
    if (colorInputs.border) colorInputs.border.value = cfg.border;
    if (fontSelect) fontSelect.value = cfg.font;

    if (presetsGrid) {
      const presetBtns = presetsGrid.querySelectorAll(".tuner-preset-btn:not(.tuner-preset-custom)");
      presetBtns.forEach((btn) => {
        const isActive = !cfg.customColors && btn.getAttribute("data-preset") === cfg.theme;
        btn.classList.toggle("is-active", isActive);
      });
    }

    syncCustomPresetButtonUI();

    faders.forEach((faderEl) => {
      const key = faderEl.getAttribute("data-fader");
      if (key && cfg[key] !== undefined) {
        syncFaderUI(faderEl, Number(cfg[key]));
      }
    });

    pads.forEach((padEl) => {
      const fxKey = padEl.getAttribute("data-fx");
      const active = Boolean(cfg.fx && cfg.fx[fxKey]);
      padEl.classList.toggle("is-on", active);
      padEl.setAttribute("aria-pressed", active ? "true" : "false");
    });

    syncFavoriteActiveState();
  }

  function syncFavoriteActiveState() {
    if (!favoritesGrid || !engine.configsEqual) return;
    const pills = favoritesGrid.querySelectorAll(".tuner-fav-pill");
    pills.forEach((pill) => {
      const favId = pill.getAttribute("data-fav-id");
      const fav = savedFavorites.find((item) => item.id === favId);
      pill.classList.toggle("is-active", Boolean(fav && engine.configsEqual(fav.config, currentCfg)));
    });
  }

  function renderFavoriteButtons() {
    if (!favoritesGrid) return;
    favoritesGrid.innerHTML = "";
    if (!savedFavorites || savedFavorites.length === 0) {
      const empty = document.createElement("span");
      empty.className = "tuner-fav-empty";
      empty.textContent = "No favorites saved yet";
      favoritesGrid.appendChild(empty);
      return;
    }

    savedFavorites.forEach((fav) => {
      const pill = document.createElement("div");
      pill.className = "tuner-fav-pill";
      pill.setAttribute("role", "button");
      pill.setAttribute("tabindex", "0");
      pill.setAttribute("data-fav-id", fav.id);
      pill.title = `Apply saved style: ${fav.name}`;

      const swatches = document.createElement("span");
      swatches.className = "tuner-swatches";
      [fav.config.bg, fav.config.surface, fav.config.accent].forEach((hex) => {
        const dot = document.createElement("span");
        dot.className = "tuner-swatch-dot";
        dot.style.backgroundColor = hex;
        swatches.appendChild(dot);
      });

      const label = document.createElement("span");
      label.textContent = fav.name;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "tuner-fav-delete";
      delBtn.title = `Delete ${fav.name}`;
      delBtn.setAttribute("aria-label", `Delete ${fav.name}`);
      delBtn.innerHTML = "&times;";
      delBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        savedFavorites = await engine.deleteFavoriteStyle(fav.id);
        renderFavoriteButtons();
      });

      pill.addEventListener("click", () => {
        applyAndSave(fav.config, true);
      });
      pill.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          applyAndSave(fav.config, true);
        }
      });

      pill.appendChild(swatches);
      pill.appendChild(label);
      pill.appendChild(delBtn);
      favoritesGrid.appendChild(pill);
    });

    syncFavoriteActiveState();
  }

  async function handleSaveFavorite() {
    if (!engine.saveFavoriteStyle) return;
    const rawName = favNameInput ? favNameInput.value : "";
    const result = await engine.saveFavoriteStyle(rawName, currentCfg);
    savedFavorites = result.favorites || [];
    if (favNameInput) favNameInput.value = "";
    renderFavoriteButtons();

    if (favSaveBtn) {
      favSaveBtn.textContent = "\u2713 Saved";
      clearTimeout(favSaveBtn._savedTimer);
      favSaveBtn._savedTimer = setTimeout(() => {
        favSaveBtn.textContent = "\u2605 Save";
      }, 1200);
    }
  }

  function applyAndSave(nextCfg, immediate) {
    currentCfg = engine.saveGuiThemeConfig(nextCfg, Boolean(immediate));
    if (currentCfg.customColors) {
      rememberCustomConfig(currentCfg, Boolean(immediate));
    }
    syncControlsFromConfig(currentCfg);
  }

  function renderPresetButtons() {
    if (!presetsGrid) return;
    presetsGrid.innerHTML = "";
    engine.THEME_PRESETS.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tuner-preset-btn";
      btn.setAttribute("data-preset", preset.id);
      btn.title = `Apply ${preset.name} theme`;

      const swatches = document.createElement("span");
      swatches.className = "tuner-swatches";
      preset.swatches.forEach((hex) => {
        const dot = document.createElement("span");
        dot.className = "tuner-swatch-dot";
        dot.style.backgroundColor = hex;
        swatches.appendChild(dot);
      });

      const label = document.createElement("span");
      label.textContent = preset.name;
      btn.appendChild(swatches);
      btn.appendChild(label);

      btn.addEventListener("click", () => {
        if (currentCfg.customColors) {
          rememberCustomConfig(currentCfg, true);
        }
        const nextCfg = engine.buildConfigFromPreset(preset.id);
        applyAndSave(nextCfg, true);
      });

      presetsGrid.appendChild(btn);
    });

    const customBtn = document.createElement("button");
    customBtn.type = "button";
    customBtn.id = "tuner-preset-custom-btn";
    customBtn.className = "tuner-preset-btn tuner-preset-custom";
    const customSwatches = document.createElement("span");
    customSwatches.className = "tuner-swatches";
    for (let i = 0; i < 3; i++) {
      const dot = document.createElement("span");
      dot.className = "tuner-swatch-dot";
      customSwatches.appendChild(dot);
    }
    const customLabel = document.createElement("span");
    customLabel.textContent = "Custom";
    customBtn.appendChild(customSwatches);
    customBtn.appendChild(customLabel);
    customBtn.addEventListener("click", () => {
      if (!lastCustomCfg) return;
      applyAndSave(lastCustomCfg, true);
    });
    presetsGrid.appendChild(customBtn);
    syncCustomPresetButtonUI();
  }

  function updateColorField(field, hexValue) {
    const nextCfg = Object.assign({}, currentCfg, {
      customColors: true,
      [field]: hexValue
    });
    if (field === "surface") {
      nextCfg.surfaceAlt = engine.shadeHex(hexValue, engine.isDarkColor(hexValue) ? 10 : -5);
      nextCfg.textMuted = engine.mixHex(nextCfg.text, hexValue, 0.38);
    } else if (field === "border") {
      nextCfg.borderStrong = engine.shadeHex(hexValue, engine.isDarkColor(nextCfg.surface) ? 20 : -22);
    } else if (field === "text") {
      nextCfg.textMuted = engine.mixHex(hexValue, nextCfg.surface, 0.38);
    }
    applyAndSave(nextCfg, false);
    rememberCustomConfig(currentCfg, false);
  }

  function setFaderValue(faderEl, rawVal, immediate) {
    const key = faderEl.getAttribute("data-fader");
    const min = Number(faderEl.getAttribute("min"));
    const max = Number(faderEl.getAttribute("max"));
    const step = Number(faderEl.getAttribute("step")) || 1;
    const snapped = Math.round(rawVal / step) * step;
    const clamped = Math.min(max, Math.max(min, Math.round(snapped * 100) / 100));
    const nextCfg = Object.assign({}, currentCfg, { [key]: clamped });
    applyAndSave(nextCfg, immediate);
  }

  function bindFader(faderEl) {
    const step = Number(faderEl.getAttribute("step")) || 1;
    const defaultVal = Number(faderEl.getAttribute("data-default"));
    const key = faderEl.getAttribute("data-fader");

    faderEl.addEventListener("input", () => {
      setFaderValue(faderEl, Number(faderEl.value), false);
    });

    faderEl.addEventListener("change", () => {
      setFaderValue(faderEl, Number(faderEl.value), true);
    });

    faderEl.addEventListener("wheel", (e) => {
      e.preventDefault();
      const dir = e.deltaY < 0 ? 1 : -1;
      setFaderValue(faderEl, Number(currentCfg[key]) + dir * step, false);
    }, { passive: false });

    faderEl.addEventListener("dblclick", () => {
      setFaderValue(faderEl, defaultVal, true);
    });
  }

  renderPresetButtons();
  renderFavoriteButtons();
  syncControlsFromConfig(currentCfg);

  if (engine.loadLastCustomStyle) {
    engine.loadLastCustomStyle().then((loaded) => {
      if (loaded && !lastCustomCfg) {
        lastCustomCfg = loaded;
        syncCustomPresetButtonUI();
      }
    });
  }

  if (engine.loadFavoriteStyles) {
    engine.loadFavoriteStyles().then((list) => {
      savedFavorites = list;
      renderFavoriteButtons();
    });
  }

  if (favSaveBtn) {
    favSaveBtn.addEventListener("click", handleSaveFavorite);
  }
  if (favNameInput) {
    favNameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSaveFavorite();
      }
    });
  }

  if (engine.subscribeFavoriteChanges) {
    engine.subscribeFavoriteChanges((updatedList) => {
      savedFavorites = updatedList;
      renderFavoriteButtons();
    });
  }

  if (toggleBtn && panel) {
    toggleBtn.addEventListener("click", () => {
      setPanelOpen(panel.classList.contains("d-none"));
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => setPanelOpen(false));
  }

  if (paramsOpenBtn) {
    paramsOpenBtn.addEventListener("click", () => {
      if (parametersModalInstance) {
        parametersModalInstance.hide();
      }
      const fipTabBtn = document.getElementById("tab-fip-btn");
      if (fipTabBtn && window.bootstrap && window.bootstrap.Tab) {
        bootstrap.Tab.getOrCreateInstance(fipTabBtn).show();
      } else if (fipTabBtn) {
        fipTabBtn.click();
      }
      updateGuiTunerTabAvailability("#tab-fip");
      setPanelOpen(true);
    });
  }

  Object.keys(colorInputs).forEach((field) => {
    const inputEl = colorInputs[field];
    if (!inputEl) return;
    inputEl.addEventListener("input", () => {
      updateColorField(field, inputEl.value);
    });
    inputEl.addEventListener("change", () => {
      updateColorField(field, inputEl.value);
      engine.saveGuiThemeConfig(currentCfg, true);
      rememberCustomConfig(currentCfg, true);
    });
  });

  if (fontSelect) {
    fontSelect.addEventListener("change", () => {
      const nextCfg = Object.assign({}, currentCfg, { font: fontSelect.value });
      applyAndSave(nextCfg, true);
    });
  }

  faders.forEach(bindFader);

  resetFaderBtns.forEach((btnEl) => {
    btnEl.addEventListener("click", () => {
      const key = btnEl.getAttribute("data-reset-fader");
      const faderEl = faders.find((el) => el.getAttribute("data-fader") === key);
      if (!faderEl) return;
      setFaderValue(faderEl, Number(faderEl.getAttribute("data-default")), true);
    });
  });

  pads.forEach((padEl) => {
    padEl.addEventListener("click", () => {
      const fxKey = padEl.getAttribute("data-fx");
      if (!fxKey) return;
      const nextState = !Boolean(currentCfg.fx && currentCfg.fx[fxKey]);
      const nextFx = Object.assign({}, currentCfg.fx, { [fxKey]: nextState });
      const nextCfg = Object.assign({}, currentCfg, { fx: nextFx });
      applyAndSave(nextCfg, true);
      if (nextState && fxKey === "boing") {
        triggerFxBurst("fx-boing-burst", 800);
      } else if (nextState && fxKey === "glitch") {
        triggerFxBurst("fx-glitch-burst", 500);
      }
    });
  });

  if (randomBtn) {
    randomBtn.addEventListener("click", () => {
      applyAndSave(engine.generateRandomConfig(), true);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (currentCfg.customColors) {
        rememberCustomConfig(currentCfg, true);
      }
      applyAndSave(engine.buildConfigFromPreset("default"), true);
    });
  }

  engine.subscribeGuiThemeChanges((updatedCfg) => {
    currentCfg = updatedCfg;
    syncControlsFromConfig(currentCfg);
  });
}

function openParametersModal() {
  if (!parametersModalInstance && window.bootstrap && window.bootstrap.Modal) {
    const paramsModalEl = document.getElementById("parametersModal");
    if (paramsModalEl) {
      parametersModalInstance = new bootstrap.Modal(paramsModalEl);
    }
  }
  if (parametersModalInstance) {
    parametersModalInstance.show();
    setTimeout(() => {
      const keyInput = document.getElementById("gemini-api-key-input");
      if (keyInput) keyInput.focus();
    }, 150);
  }
}

function setupParametersModule() {
  const openBtn = document.getElementById("btn-open-parameters");
  const eventsLink = document.getElementById("events-open-params-link");
  const geminiKeyInput = document.getElementById("gemini-api-key-input");
  const geminiSaveKeyBtn = document.getElementById("gemini-save-key-btn");
  const geminiSavedMsg = document.getElementById("gemini-key-saved-msg");

  if (openBtn) {
    openBtn.addEventListener("click", openParametersModal);
  }
  if (eventsLink) {
    eventsLink.addEventListener("click", openParametersModal);
  }

  chrome.storage.local.get({ geminiApiKey: "" }, (res) => {
    const key = res.geminiApiKey || "";
    if (geminiKeyInput) geminiKeyInput.value = key;
    updateGeminiStatusBadge(key);
  });

  if (geminiSaveKeyBtn) {
    geminiSaveKeyBtn.addEventListener("click", () => {
      const keyVal = geminiKeyInput ? geminiKeyInput.value.trim() : "";
      chrome.storage.local.set({ geminiApiKey: keyVal }, () => {
        updateGeminiStatusBadge(keyVal);
        geminiSaveKeyBtn.textContent = "Saved!";
        geminiSaveKeyBtn.classList.replace("btn-outline-primary", "btn-success");
        if (geminiSavedMsg) {
          geminiSavedMsg.classList.remove("d-none");
        }
        if (keyVal && fipAntiRapEnabled && isFipAntiRapMonitoredStation(currentStationKey)) {
          refreshFipLive();
        }
        setTimeout(() => {
          geminiSaveKeyBtn.textContent = "Save";
          geminiSaveKeyBtn.classList.replace("btn-success", "btn-outline-primary");
          if (geminiSavedMsg) {
            geminiSavedMsg.classList.add("d-none");
          }
        }, 2000);
      });
    });
  }

  if (geminiKeyInput) {
    geminiKeyInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (geminiSaveKeyBtn) {
          geminiSaveKeyBtn.click();
        }
      }
    });
  }
}

// 3. SPECTACLES & CALENDAR MODULE
function setupEventsModule() {
  const scanBtn = document.getElementById("events-scan-tab-btn");
  const aiScanBtn = document.getElementById("events-ai-scan-btn");
  const openSelectedBtn = document.getElementById("events-open-selected-btn");
  const targetCalInput = document.getElementById("event-input-calendar");
  const debugToggle = document.getElementById("ai-debug-toggle");
  const debugClearBtn = document.getElementById("ai-debug-clear-btn");

  // Default Calendar ID for "Interesting" agenda
  const DEFAULT_CALENDAR_ID = "";

  // Load saved Target Calendar & Debug Log state
  chrome.storage.local.get({ targetCalendarId: DEFAULT_CALENDAR_ID, showAiDebugLog: false }, (res) => {
    let savedCal = res.targetCalendarId;
    if (!savedCal || savedCal === "Interesting") savedCal = DEFAULT_CALENDAR_ID;
    if (targetCalInput) targetCalInput.value = savedCal;
    chrome.storage.local.set({ targetCalendarId: savedCal });

    if (debugToggle) {
      debugToggle.checked = Boolean(res.showAiDebugLog);
      toggleDebugConsoleVisibility(debugToggle.checked);
    }
  });

  if (debugToggle) {
    debugToggle.addEventListener("change", () => {
      const isChecked = debugToggle.checked;
      chrome.storage.local.set({ showAiDebugLog: isChecked });
      toggleDebugConsoleVisibility(isChecked);
      if (isChecked) {
        scrollExpandedIntoView(document.getElementById("ai-debug-log-container"));
      }
    });
  }

  if (debugClearBtn) {
    debugClearBtn.addEventListener("click", () => {
      const contentEl = document.getElementById("ai-debug-log-content");
      if (contentEl) contentEl.innerHTML = '<span class="text-muted">Log cleared.</span>';
    });
  }

  if (targetCalInput) {
    targetCalInput.addEventListener("change", () => {
      chrome.storage.local.set({ targetCalendarId: targetCalInput.value.trim() });
    });
  }

  if (aiScanBtn) {
    aiScanBtn.addEventListener("click", scanCurrentPageWithGeminiAI);
  }

  if (scanBtn) {
    scanBtn.addEventListener("click", () => scanCurrentPageForDates(false));
  }

  const fullPageBtn = document.getElementById("btn-scan-full-page");
  if (fullPageBtn) {
    fullPageBtn.addEventListener("click", () => scanCurrentPageForDates(true));
  }

  if (openSelectedBtn) {
    openSelectedBtn.addEventListener("click", openSelectedDatesInCalendar);
  }

  setupManualDateFeature();
}

function setupManualDateFeature() {
  const toggleBtn = document.getElementById("btn-toggle-manual-date");
  const closeBtn = document.getElementById("btn-close-manual-date");
  const manualContainer = document.getElementById("manual-date-container");
  const addBtn = document.getElementById("btn-add-manual-date");
  const addOpenBtn = document.getElementById("btn-add-open-manual-date");
  const dateInput = document.getElementById("manual-date-input");
  const timeInput = document.getElementById("manual-time-input");
  const textInput = document.getElementById("manual-text-input");

  if (toggleBtn && manualContainer) {
    toggleBtn.addEventListener("click", () => {
      manualContainer.classList.toggle("d-none");
      if (!manualContainer.classList.contains("d-none")) {
        if (dateInput) dateInput.focus();
        scrollExpandedIntoView(manualContainer);
      }
    });
  }

  if (closeBtn && manualContainer) {
    closeBtn.addEventListener("click", () => {
      manualContainer.classList.add("d-none");
    });
  }

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const newEvt = parseManualDateInput();
      if (newEvt) {
        if (!detectedEvents.some((e) => e.start.getTime() === newEvt.start.getTime())) {
          detectedEvents.push(newEvt);
          detectedEvents.sort((a, b) => a.start.getTime() - b.start.getTime());
        }
        renderDetectedDates();
        if (textInput) textInput.value = "";
      }
    });
  }

  if (addOpenBtn) {
    addOpenBtn.addEventListener("click", () => {
      const newEvt = parseManualDateInput();
      if (newEvt) {
        if (!detectedEvents.some((e) => e.start.getTime() === newEvt.start.getTime())) {
          detectedEvents.push(newEvt);
          detectedEvents.sort((a, b) => a.start.getTime() - b.start.getTime());
        }
        renderDetectedDates();
        openGoogleCalendarForEvents([newEvt]);
      }
    });
  }

  const handleKeydown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (addBtn) addBtn.click();
    }
  };

  if (textInput) textInput.addEventListener("keydown", handleKeydown);
  if (dateInput) dateInput.addEventListener("keydown", handleKeydown);
  if (timeInput) timeInput.addEventListener("keydown", handleKeydown);
}

function parseManualDateInput() {
  const dateInput = document.getElementById("manual-date-input");
  const timeInput = document.getElementById("manual-time-input");
  const textInput = document.getElementById("manual-text-input");
  const errorEl = document.getElementById("manual-date-error");

  if (errorEl) {
    errorEl.textContent = "";
    errorEl.classList.add("d-none");
  }

  const dateVal = dateInput ? dateInput.value.trim() : "";
  const timeVal = timeInput ? timeInput.value.trim() : "20:00";
  const textVal = textInput ? textInput.value.trim() : "";

  // 1. Check HTML5 date input
  if (dateVal) {
    const parts = dateVal.split("-");
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      const day = parseInt(parts[2], 10);

      let hour = 20;
      let minute = 0;
      if (timeVal) {
        const timeParts = timeVal.split(":");
        if (timeParts.length >= 2) {
          hour = parseInt(timeParts[0], 10) || 20;
          minute = parseInt(timeParts[1], 10) || 0;
        }
      }

      if (year >= 2000 && month >= 1 && month <= 12 && day >= 1 && day <= 31) {
        const startDate = new Date(year, month - 1, day, hour, minute);
        const endDate = new Date(startDate.getTime() + 2 * 3600 * 1000);
        const label = startDate.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
        return {
          id: "evt_manual_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
          label: label,
          start: startDate,
          end: endDate,
          raw: startDate.toISOString()
        };
      }
    }
  }

  // 2. Check free text input with regex parser
  if (textVal) {
    const extracted = extractDatesFromMetadata({ sample: textVal, selection: "" });
    if (extracted && extracted.length > 0) {
      return extracted[0];
    }
  }

  if (errorEl) {
    errorEl.textContent = "Please pick a date or type a valid date (e.g. 16/10/2026 or 16 oct 2026).";
    errorEl.classList.remove("d-none");
  }
  return null;
}

function toggleDebugConsoleVisibility(show) {
  const debugLogContainer = document.getElementById("ai-debug-log-container");
  const debugClearBtn = document.getElementById("ai-debug-clear-btn");
  if (debugLogContainer) {
    if (show) {
      debugLogContainer.classList.remove("d-none");
    } else {
      debugLogContainer.classList.add("d-none");
    }
  }
  if (debugClearBtn) {
    if (show) {
      debugClearBtn.classList.remove("d-none");
    } else {
      debugClearBtn.classList.add("d-none");
    }
  }
}

function logAiTrace(message, type = "info") {
  const contentEl = document.getElementById("ai-debug-log-content");
  const container = document.getElementById("ai-debug-log-container");
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}.${String(now.getMilliseconds()).padStart(3, "0")}`;

  let color = "#a3e635"; // green default
  if (type === "warn") color = "#facc15"; // yellow
  if (type === "err") color = "#f87171"; // red
  if (type === "req") color = "#38bdf8"; // cyan
  if (type === "res") color = "#c084fc"; // purple

  const line = document.createElement("div");
  line.style.color = color;
  line.style.wordBreak = "break-all";
  line.textContent = `[${timeStr}] ${message}`;

  if (contentEl) {
    if (contentEl.textContent === "Waiting for AI request...") {
      contentEl.innerHTML = "";
    }
    contentEl.appendChild(line);
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }
  console.log(`[AI-Trace] [${timeStr}] ${message}`);
}

function updateGeminiStatusBadge(key) {
  const badge = document.getElementById("gemini-status-badge");
  if (!badge) return;
  if (key && key.length > 5) {
    badge.textContent = "AI Ready (Gemini)";
    badge.className = "badge bg-success";
  } else {
    badge.textContent = "Key not configured";
    badge.className = "badge bg-secondary";
  }
}

async function scanCurrentPageWithGeminiAI() {
  const listContainer = document.getElementById("events-list-container");
  const eventTitleInput = document.getElementById("event-input-title");
  const eventLocationInput = document.getElementById("event-input-location");
  const overallStartTime = performance.now();

  const storageRes = await chrome.storage.local.get({ geminiApiKey: "" });
  const apiKey = (storageRes.geminiApiKey || "").trim();

  if (!apiKey) {
    listContainer.innerHTML = `<div class="alert alert-warning small text-center py-2 mb-0">Gemini API key missing. <button type="button" class="btn btn-sm btn-outline-primary py-0 px-2 ms-1" id="events-missing-key-params-btn">&#9881; Open Parameters</button></div>`;
    const missingKeyBtn = document.getElementById("events-missing-key-params-btn");
    if (missingKeyBtn) {
      missingKeyBtn.addEventListener("click", openParametersModal);
    }
    openParametersModal();
    return;
  }

  logAiTrace("Starting AI Smart Scan...", "info");
  listContainer.innerHTML = `<div class="text-center py-3"><div class="spinner-border spinner-border-sm text-primary"></div> Analyzing page with Google Gemini AI...</div>`;

  try {
    const tab = await getTargetTab();
    if (!tab) throw new Error("No active browser webpage detected. Switch to a webpage tab.");

    logAiTrace(`Active Tab: "${(tab.title || "").substring(0, 40)}" (${tab.url || ""})`, "info");

    const isDirectImageUrl = Boolean(tab.url && /\.(jpe?g|png|webp|gif|bmp|avif)(\?.*)?$/i.test(tab.url));

    let pageData = {};
    try {
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: runSmartPageExtractor,
        args: [false]
      });
      pageData = results?.[0]?.result || {};
    } catch (e) {
      logAiTrace(`Note: Script injection skipped (${e.message})`, "info");
    }

    const hasSelection = Boolean(pageData.selection && pageData.selection.trim().length > 0);
    const textSample = hasSelection ? pageData.selection.trim() : (pageData.sample || "");
    const isImageTarget = Boolean(pageData.isImagePage || isDirectImageUrl);

    let imageObj = null;

    if (isImageTarget && !hasSelection) {
      logAiTrace("Image poster/flyer detected. Extracting image for multimodal Gemini Vision...", "info");
      if (pageData.imageBase64) {
        imageObj = {
          base64: pageData.imageBase64,
          mimeType: pageData.imageMimeType || "image/jpeg"
        };
      } else {
        const targetUrl = pageData.imageUrl || tab.url;
        logAiTrace(`Fetching image from ${targetUrl.substring(0, 70)}...`, "info");
        imageObj = await fetchAndResizeImage(targetUrl);
      }
      const kbSize = Math.round((imageObj.base64.length * 0.75) / 1024);
      logAiTrace(`Image prepared successfully (${kbSize} KB). Multimodal Vision activated.`, "info");
    }

    if (!imageObj && (!textSample || textSample.length < 5)) {
      throw new Error(hasSelection ? "Selected text is too short to analyze." : "No readable text or image found on page.");
    }

    const now = new Date();
    const currentYear = now.getFullYear();
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const todayStr = `${dayNames[now.getDay()]}, ${now.getDate()} ${monthNames[now.getMonth()]} ${currentYear}`;

    let aiPrompt = "";

    if (imageObj) {
      aiPrompt = `You are an expert AI assistant specialized in analyzing event posters, flyers, concert announcements, workshops (stages/cours), and programs from images.
Carefully inspect the provided image and extract all visible details about the event, artists/performers, venue, city, and schedules.
Return ONLY a strict JSON object.

CURRENT REFERENCE DATE: Today is ${todayStr}. Current year is ${currentYear}.

CRITICAL DATE AND UPCOMING YEAR RULES:
1. The event announced on this flyer is an UPCOMING event.
2. If the year is explicitly printed on the flyer, use it.
3. If the year is NOT printed on the flyer (e.g. only "Dimanche 27 septembre" or "20 septembre"):
   - Determine the upcoming year relative to today (${todayStr}):
     * If the month and day have not yet passed in ${currentYear}, use ${currentYear}.
     * If the month and day have already passed in ${currentYear}, use ${currentYear + 1}.
   - NEVER use past years (such as 2020, 2021, etc.)! Flyers found online are for upcoming events.

CRITICAL TIME AND SCHEDULE RULES:
1. Search the ENTIRE image thoroughly for specific times, schedules, and duration.
   - Look for time ranges like "10h - 12h", "10h - 13h", "13h30 - 15h30", "14h", "20h30", "de 10h a 18h", etc.
   - Look inside colored boxes, badges, text banners, and session descriptions.
   - Daytime events, workshops, stages, and courses typically run during morning and afternoon (e.g. 10:00 to 12:00, 13:30 to 15:30).
2. If the flyer lists MULTIPLE sessions, workshops, or time blocks on the same day:
   - Create a distinct entry in "events" for EACH session so the user can select and add them individually to calendar:
     Example for 2 workshops on 27 Sept:
     Session 1: "label": "Danse traditionnelle (10h - 12h)", "session_name": "Danse traditionnelle", "start_iso": "${currentYear}-09-27T10:00:00", "end_iso": "${currentYear}-09-27T12:00:00"
     Session 2: "label": "Doum danse (13h30 - 15h30)", "session_name": "Doum danse", "start_iso": "${currentYear}-09-27T13:30:00", "end_iso": "${currentYear}-09-27T15:30:00"
3. If an explicit time range is given (e.g. "10h - 12h" or "10h - 13h"), you MUST use that exact start hour (10:00:00) and end hour (12:00:00 or 13:00:00).
4. NEVER default to 20:00:00 when an actual time (such as 10h, 13h30, 14h, etc.) is visible anywhere on the flyer! Only default to 20:00:00 if absolutely no time of day is mentioned anywhere.

PAGE TITLE (context): ${pageData.title || tab.title || ""}
PAGE URL: ${tab.url || ""}

REQUIREMENTS:
1. "event_type": Type of event: "Stage", "Danse", "Concert", "Theatre", "Opera", "Comedy", "Conference", "Festival", "Exposition", or "Spectacle".
2. "event_title": Short clean title formatted according to event type:
   - Concert/Music: "<Artist/Band> / <City>" (NEVER prefix with "Concert", start directly with artist or band name)
   - Workshop/Stage: "Stage <Discipline/Theme> : <Artist/Teacher> / <City>" (e.g. "Stage Danse : Medson Coulibaly / Fontaine")
   - Dance/Ballet: "Danse : <Show/Artist> / <City>"
   - Theater/Play: "Theatre : <Play Name> / <City>"
   - Comedy: "Spectacle <Artist> / <City>"
   - Conference: "Conference : <Title> / <City>"
   - Festival: "Festival <Name> / <City>"
   - Generic/Other: "<Show/Event Name> / <City>"
   MAXIMUM 50 characters. NEVER include pricing, ticket categories, or boilerplate.
3. "artist": Name of the main artist, teacher, performer, band, or speaker (e.g. "Medson Coulibaly").
4. "venue": Specific venue or hall name (e.g. "Salle Emile Bert", "Zehntscheuer", "La Source").
5. "city": City or town name (e.g. "Fontaine", "Ravensburg", "Paris").
6. "location": Combined concise string, e.g. "Fontaine (Salle Emile Bert)".
7. "events": Array of all performance or workshop sessions found. For each:
   - "label": Clear readable label (e.g. "Dimanche 27 sept - Danse traditionnelle (10h - 12h)").
   - "session_name": Specific session or workshop name if applicable (e.g. "Danse traditionnelle", "Doum danse").
   - "start_iso": Local datetime in ISO 8601 format: "YYYY-MM-DDTHH:mm:ss".
   - "end_iso": Local datetime in ISO 8601 format: "YYYY-MM-DDTHH:mm:ss".

JSON FORMAT:
{
  "event_type": "string",
  "event_title": "string",
  "artist": "string",
  "venue": "string",
  "city": "string",
  "location": "string",
  "events": [
    {
      "label": "string",
      "session_name": "string",
      "start_iso": "string",
      "end_iso": "string"
    }
  ]
}`;
    } else {
      logAiTrace(hasSelection
        ? `Active selection detected (${textSample.length} characters). Focusing AI on selection...`
        : `DOM extracted: text sample size = ${textSample.length} characters.`, "info");

      const compactText = textSample.substring(0, 8000).replace(/[ \t]+/g, " ");

      let promptContext = "";
      if (hasSelection) {
        promptContext = `IMPORTANT INSTRUCTION: The user has selected a specific text section on the page.
You MUST focus EXCLUSIVELY on the event, performer, title, venue, and dates described in this SELECTED TEXT.
Do not use generic page titles if this selection contains an event title or artist.

PAGE TITLE (context only): ${pageData.title || tab.title || ""}
PAGE URL (context only): ${tab.url || ""}
SELECTED TEXT (FOCUS TARGET):
"""
${compactText}
"""`;
      } else {
        promptContext = `PAGE TITLE: ${pageData.title || tab.title || ""}
PAGE URL: ${tab.url || ""}
PAGE CONTENT:
"""
${compactText}
"""`;
      }

      aiPrompt = `You are an expert AI assistant that parses concert, theater, spectacles, workshops, and events from web pages.
Extract the exact details from the following web page content and return ONLY a strict JSON object.

CURRENT REFERENCE DATE: Today is ${todayStr}. Current year is ${currentYear}.

CRITICAL DATE AND UPCOMING YEAR RULES:
- The event being parsed is an UPCOMING event.
- If the year is explicitly written on the page, use it.
- If the year is NOT written on the page (e.g. only "27 septembre" or "20 septembre"):
  * If the month and day have not yet passed in ${currentYear}, use ${currentYear}.
  * If the month and day have already passed in ${currentYear}, use ${currentYear + 1}.
  * NEVER use a past year (such as 2020, 2021, etc.).

CRITICAL TIME AND SCHEDULE RULES:
- Search carefully for specific times and schedules (e.g. "10h - 12h", "10h - 13h", "13h30 - 15h30", "14h", "20h30").
- Morning and afternoon events typically run during daytime (e.g. 10:00, 13:30, 14:00).
- If multiple sessions or workshops are mentioned on the same day, create a separate entry in "events" for each session.
- If an exact start and end hour are indicated (e.g. "10h - 12h" or "10h - 13h"), use that exact start hour (10:00:00) and end hour (12:00:00 or 13:00:00).
- ONLY default to 20:00:00 if absolutely no time or schedule is mentioned anywhere.

${promptContext}

REQUIREMENTS:
1. "event_type": Type of event: "Stage", "Danse", "Concert", "Theatre", "Opera", "Comedy", "Conference", "Festival", "Exposition", or "Spectacle".
2. "event_title": Short clean title formatted according to the event type:
   - Concert/Music: "<Artist/Band> / <City>" (NEVER prefix with "Concert", start directly with the artist or band name)
   - Workshop/Stage: "Stage <Discipline/Theme> : <Artist/Teacher> / <City>" (e.g. "Stage Danse : Medson Coulibaly / Fontaine")
   - Dance/Ballet: "Danse : <Show Name> / <City>"
   - Theater/Play: "Theatre : <Play Name> / <City>" (or "<Play Name> / <City>")
   - Opera: "Opera : <Opera Name> / <City>"
   - Comedy: "Spectacle <Artist> / <City>"
   - Conference: "Conference : <Title> / <City>"
   - Festival: "Festival <Name> / <City>"
   - Generic/Other: "<Show/Event Name> / <City>"
   MAXIMUM 50 characters. NEVER include pricing, ticket categories (e.g. Assis/Debout), discounts, TVA, or boilerplate.
3. "artist": Short name of the main performer, teacher, playwright, author, band, or show title.
4. "venue": Specific venue or hall name (e.g. "Salle Emile Bert", "La Source - Grande Salle").
5. "city": City or town name (e.g. "Fontaine", "Paris").
6. "location": Combined concise string, e.g. "Fontaine (Salle Emile Bert)". NEVER include prices or ticket text.
7. "events": Array of all performance or workshop sessions found. For each:
   - "label": Readable date (e.g. "dim. 27 septembre 2026 (10h - 12h)").
   - "session_name": Specific session or workshop name if applicable (e.g. "Danse traditionnelle", "Doum danse").
   - "start_iso": Exact local datetime in ISO 8601 format: "YYYY-MM-DDTHH:mm:ss".
   - "end_iso": Exact local end datetime in ISO 8601 format: "YYYY-MM-DDTHH:mm:ss".

JSON FORMAT:
{
  "event_type": "string",
  "event_title": "string",
  "artist": "string",
  "venue": "string",
  "city": "string",
  "location": "string",
  "events": [
    {
      "label": "string",
      "session_name": "string",
      "start_iso": "string",
      "end_iso": "string"
    }
  ]
}`;
    }

    // 1. Check if we already have a cached working model
    const { lastWorkingGeminiModel } = await chrome.storage.local.get({ lastWorkingGeminiModel: "" });
    let aiResponse = null;
    let successfulModel = null;

    if (lastWorkingGeminiModel) {
      logAiTrace(`Trying cached model: ${lastWorkingGeminiModel}...`, "info");
      aiResponse = await callGeminiApi(apiKey, lastWorkingGeminiModel, aiPrompt, 1, imageObj);
      if (aiResponse) {
        successfulModel = lastWorkingGeminiModel;
      }
    }

    // 2. If no cached model worked, discover and iterate candidates
    if (!aiResponse) {
      logAiTrace("Discovering available Gemini models on account...", "info");
      let candidateModels = await getAllAvailableGeminiModels(apiKey);
      if (!candidateModels || candidateModels.length === 0) {
        candidateModels = ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-1.5-flash", "gemini-1.5-pro"];
      }
      logAiTrace(`Candidates to try: ${candidateModels.join(", ")}`, "info");

      for (const model of candidateModels) {
        if (model === lastWorkingGeminiModel) continue;
        aiResponse = await callGeminiApi(apiKey, model, aiPrompt, 1, imageObj);
        if (aiResponse) {
          successfulModel = model;
          break;
        }
      }
    }

    if (successfulModel) {
      chrome.storage.local.set({ lastWorkingGeminiModel: successfulModel });
      logAiTrace(`Model ${successfulModel} validated and cached.`, "info");
    }

    if (!aiResponse) {
      logAiTrace("All Gemini model requests failed or timed out.", "err");
      throw new Error("Gemini API is currently busy. Please retry in a moment.");
    }

    const aiData = JSON.parse(aiResponse);

    if (aiData.event_title) {
      let cleanTitle = aiData.event_title.trim();
      const isConcert = (aiData.event_type && aiData.event_type.toLowerCase().includes("concert")) || /^concert\b/i.test(cleanTitle);
      if (isConcert) {
        cleanTitle = cleanTitle.replace(/^concert\s*[:\-]?\s*/i, "").trim();
      }
      eventTitleInput.value = cleanTitle;
    }
    if (aiData.location) eventLocationInput.value = aiData.location;

    detectedEvents = [];
    let eventIdx = 0;

    if (Array.isArray(aiData.events) && aiData.events.length > 0) {
      aiData.events.forEach((evt) => {
        try {
          const resolved = resolveUpcomingEventDate(evt.start_iso, evt.end_iso);
          if (resolved) {
            const startDate = resolved.start;
            const endDate = resolved.end;
            const sessionName = (evt.session_name || "").trim();

            const formattedDate = startDate.toLocaleDateString("fr-FR", {
              weekday: "short",
              day: "numeric",
              month: "long",
              year: "numeric"
            });
            const startTimeStr = startDate.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
            const endTimeStr = endDate.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

            let label = evt.label || formattedDate;
            if (sessionName && !label.toLowerCase().includes(sessionName.toLowerCase())) {
              label = `${label} - ${sessionName}`;
            }

            detectedEvents.push({
              id: "evt_ai_" + eventIdx++,
              label: label,
              sessionName: sessionName,
              start: startDate,
              end: endDate,
              raw: evt.start_iso
            });
          }
        } catch (e) {}
      });
    }

    if (detectedEvents.length === 0) {
      detectedEvents = extractDatesFromMetadata(pageData);
    }

    renderDetectedDates();

    const totalDuration = Math.round(performance.now() - overallStartTime);
    logAiTrace(`Success in ${totalDuration}ms: Title="${aiData.event_title || ""}", Venue="${aiData.location || ""}", Dates=${detectedEvents.length}`, "info");
  } catch (err) {
    const totalDuration = Math.round(performance.now() - overallStartTime);
    logAiTrace(`Error after ${totalDuration}ms: ${err.message}`, "err");
    listContainer.innerHTML = `<div class="text-danger small text-center py-2">AI Scan Error: ${escapeHtml(err.message)}</div>`;
  }
}

async function getAllAvailableGeminiModels(apiKey) {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    if (!res.ok) return [];
    const data = await res.json();
    const models = data.models || [];
    
    // Filter for generateContent models and exclude TTS/audio/embeddings/robotics
    const contentModels = models.filter((m) => {
      const name = (m.name || "").toLowerCase();
      const isSupported = Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent");
      const isSpecialized = name.includes("tts") || name.includes("embedding") || name.includes("imagen") || name.includes("aqa") || name.includes("robotics");
      return isSupported && !isSpecialized;
    });

    // Sort: flash models first, then general models
    const flashList = contentModels
      .filter((m) => m.name.toLowerCase().includes("flash"))
      .map((m) => m.name.replace(/^models\//, ""));

    const otherList = contentModels
      .filter((m) => !m.name.toLowerCase().includes("flash"))
      .map((m) => m.name.replace(/^models\//, ""));

    return [...flashList, ...otherList];
  } catch (e) {
    return [];
  }
}

async function fetchAndResizeImage(imageUrl) {
  const res = await fetch(imageUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching image`);
  const blob = await res.blob();
  const mimeType = blob.type || "image/jpeg";

  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(blob);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      try {
        const maxDim = 1600;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        resolve({
          base64: dataUrl.split(",")[1],
          mimeType: "image/jpeg"
        });
      } catch (e) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const dataUrl = reader.result;
          resolve({
            base64: dataUrl.split(",")[1],
            mimeType: mimeType
          });
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result;
        resolve({
          base64: dataUrl.split(",")[1],
          mimeType: mimeType
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    };
    img.src = objectUrl;
  });
}

async function callGeminiApi(apiKey, modelName, promptText, maxRetries = 2, imageObj = null) {
  const cleanModel = modelName.replace(/^models\//, "");
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${apiKey}`;

  const parts = [];
  if (imageObj && imageObj.base64) {
    parts.push({
      inlineData: {
        mimeType: imageObj.mimeType || "image/jpeg",
        data: imageObj.base64
      }
    });
  }
  parts.push({ text: promptText });

  const requestBody = {
    contents: [
      {
        role: "user",
        parts: parts
      }
    ],
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.1
    }
  };

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const startTime = performance.now();
    try {
      logAiTrace(`POST /models/${cleanModel}:generateContent (attempt ${attempt + 1}/${maxRetries})${imageObj ? " [Vision]" : ""}...`, "req");

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(requestBody)
      });

      const elapsed = Math.round(performance.now() - startTime);

      if (response.ok) {
        const json = await response.json();
        const textContent = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (textContent) {
          logAiTrace(`HTTP 200 OK from ${cleanModel} in ${elapsed}ms (${textContent.length} chars).`, "res");
          return textContent.trim();
        }
      }

      const status = response.status;
      const errText = await response.text();
      logAiTrace(`HTTP ${status} from ${cleanModel} in ${elapsed}ms: ${errText.substring(0, 100)}...`, status === 503 || status === 429 ? "warn" : "err");

      // If 503 or 429, wait 1.2 second and retry
      if ((status === 503 || status === 429) && attempt < maxRetries - 1) {
        logAiTrace(`Retrying ${cleanModel} in 1200ms (high demand)...`, "warn");
        await new Promise((r) => setTimeout(r, 1200));
        continue;
      }

      // If 404 or other client error, don't retry this model
      break;
    } catch (e) {
      const elapsed = Math.round(performance.now() - startTime);
      logAiTrace(`Fetch error for ${cleanModel} in ${elapsed}ms: ${e.message}`, "err");
      if (attempt < maxRetries - 1) {
        await new Promise((r) => setTimeout(r, 1200));
      }
    }
  }

  return null;
}

async function scanCurrentPageForDates(forceFullPage = false) {
  const listContainer = document.getElementById("events-list-container");
  const eventTitleInput = document.getElementById("event-input-title");
  const eventLocationInput = document.getElementById("event-input-location");

  const scanLabel = forceFullPage ? "page" : "selection/page";
  listContainer.innerHTML = `<div class="text-center py-3"><div class="spinner-border spinner-border-sm text-primary"></div> Scanning ${scanLabel}...</div>`;

  try {
    const tab = await getTargetTab();
    if (!tab) throw new Error("No active browser webpage detected. Switch to a webpage tab.");

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: runSmartPageExtractor,
      args: [Boolean(forceFullPage)]
    });

    const pageData = results?.[0]?.result || {};
    updateSelectionBanner(pageData.selection, forceFullPage);

    // 1. Fill Event Title and Location
    if (pageData.formattedTitle) {
      eventTitleInput.value = pageData.formattedTitle;
    } else if (pageData.title && (!eventTitleInput.value || eventTitleInput.value.startsWith("www."))) {
      eventTitleInput.value = pageData.title;
    }

    if (pageData.location) {
      eventLocationInput.value = pageData.location;
    }

    // 2. Extract Dates with structured data and text regex
    detectedEvents = extractDatesFromMetadata(pageData);
    renderDetectedDates();
  } catch (err) {
    listContainer.innerHTML = `<div class="text-danger small text-center py-2">Could not scan page: ${escapeHtml(err.message)}</div>`;
  }
}

// Function injected into the active page DOM
function runSmartPageExtractor(forceIgnoreSelection = false) {
  const data = {
    title: "",
    artist: "",
    venue: "",
    city: "",
    location: "",
    formattedTitle: "",
    structuredDates: [],
    sample: "",
    selection: "",
    isImagePage: false,
    imageUrl: "",
    imageBase64: null,
    imageMimeType: "image/jpeg"
  };

  let sel = "";
  if (!forceIgnoreSelection) {
    if (window.getSelection()) {
      sel = window.getSelection().toString().trim();
    }
    if (!sel && document.activeElement && typeof document.activeElement.selectionStart === "number") {
      sel = document.activeElement.value.substring(document.activeElement.selectionStart, document.activeElement.selectionEnd).trim();
    }
  }
  data.selection = sel;

  const isGarbage = (text) => {
    if (!text || typeof text !== "string") return true;
    const t = text.toLowerCase();
    const forbidden = [
      "eur", "tarif", "billet", "categorie", "mixte", "assis", "debout",
      "tva", "frais", "panier", "choix des places", "chomeur", "aah", "senior",
      "etudiant", "jeune", "presente par", "producteur"
    ];
    return forbidden.some((f) => t.includes(f)) || text.length > 70 || text.includes("\n");
  };

  const cleanLeafText = (el) => {
    if (!el) return "";
    const txt = (el.innerText || el.textContent || "").trim();
    if (isGarbage(txt)) return "";
    return txt.replace(/\s+/g, " ");
  };

  // 1. Check Schema.org JSON-LD scripts for structured Event
  const ldScripts = document.querySelectorAll('script[type="application/ld+json"]');
  ldScripts.forEach((script) => {
    try {
      const parsed = JSON.parse(script.textContent);
      const items = Array.isArray(parsed) ? parsed : (parsed["@graph"] || [parsed]);
      items.forEach((item) => {
        if (item && (item["@type"] === "Event" || item["@type"] === "MusicEvent" || item["@type"] === "TheaterEvent" || (typeof item["@type"] === "string" && item["@type"].includes("Event")))) {
          if (item.name && !data.title) data.title = item.name.trim();
          if (item.startDate) {
            data.structuredDates.push({
              start: item.startDate,
              end: item.endDate,
              name: item.name
            });
          }
          if (item.performer) {
            const perf = Array.isArray(item.performer) ? item.performer[0] : item.performer;
            const perfName = typeof perf === "string" ? perf : perf?.name;
            if (perfName && !data.artist) data.artist = perfName.trim();
          }
          if (item.location) {
            const locName = item.location.name ? item.location.name.trim() : "";
            const addr = item.location.address || {};
            const locality = addr.addressLocality ? addr.addressLocality.trim() : "";
            if (locality && !isGarbage(locality)) data.city = locality;
            if (locName && !isGarbage(locName)) data.venue = locName;
            if (data.city && data.venue && !data.venue.toLowerCase().includes(data.city.toLowerCase())) {
              data.location = `${data.city} (${data.venue})`;
            } else {
              data.location = data.venue || data.city;
            }
          }
        }
      });
    } catch (e) {}
  });

  // Filter structured dates if there is an active selection
  if (sel.length > 0) {
    data.structuredDates = data.structuredDates.filter((sd) => {
      if (sd.name && sel.toLowerCase().includes(sd.name.toLowerCase())) return true;
      if (sd.start) {
        const datePart = sd.start.split("T")[0];
        const parts = datePart.split("-");
        const altDate = parts.length === 3 ? `${parts[2]}/${parts[1]}` : "";
        if (sel.includes(datePart) || (altDate && sel.includes(altDate))) return true;
      }
      return false;
    });
  }

  // 2. Open Graph & Meta tags
  const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute("content");
  const metaTitle = document.querySelector('meta[name="title"]')?.getAttribute("content");

  // 3. Headings & Leaf Selectors
  const h1El = document.querySelector("h1");
  const h1 = cleanLeafText(h1El);

  const eventTitleEl = document.querySelector('h1, [class*="event-title"], [class*="eventTitle"], [class*="eventName"], [class*="show-title"]');
  const cleanTitleFromDom = cleanLeafText(eventTitleEl);

  const artistEl = document.querySelector('[class*="artist-name"], [class*="artistName"], [class*="headliner"]');
  const cleanArtistFromDom = cleanLeafText(artistEl);

  const venueEl = document.querySelector('[class*="venue-name"], [class*="venueName"], [class*="hall-name"]');
  const cleanVenueFromDom = cleanLeafText(venueEl);

  const cityEl = document.querySelector('[class*="city-name"], [class*="cityName"], [class*="locality"]');
  const cleanCityFromDom = cleanLeafText(cityEl);

  if (!data.title) {
    data.title = cleanTitleFromDom || h1 || ogTitle || metaTitle || document.title || "";
  }
  if (!data.artist && cleanArtistFromDom) {
    data.artist = cleanArtistFromDom;
  }
  if (!data.city && cleanCityFromDom) {
    data.city = cleanCityFromDom;
  }
  if (!data.venue && cleanVenueFromDom) {
    data.venue = cleanVenueFromDom;
  }

  // 4. Clean Text Pattern Search for "FONTAINE | La Source - Grande Salle"
  const bodyText = (document.body.innerText || "").substring(0, 30000);
  if (!data.location || isGarbage(data.location)) {
    const locMatch = bodyText.match(/\b([A-Z\s\-]{3,25})\s*\|\s*([A-Za-z0-9\s\-\u2013\u2014\(\)]{3,45})/);
    if (locMatch) {
      const c = locMatch[1].trim();
      const v = locMatch[2].trim();
      if (!isGarbage(c) && !isGarbage(v)) {
        data.city = c;
        data.venue = v;
        data.location = `${c} (${v})`;
      }
    }
  }

  // Compose location if not set
  if (!data.location || isGarbage(data.location)) {
    if (data.city && data.venue && !data.venue.toLowerCase().includes(data.city.toLowerCase())) {
      data.location = `${data.city} (${data.venue})`;
    } else if (data.venue && !isGarbage(data.venue)) {
      data.location = data.venue;
    } else if (data.city && !isGarbage(data.city)) {
      data.location = data.city;
    } else {
      data.location = "";
    }
  }

  // If there is an active text selection, extract title/venue from it
  if (sel.length > 0) {
    const textWithoutDates = sel
      .replace(/(?:du\s+)?\d{1,2}\s+(?:au\s+\d{1,2}\s+)?[a-zA-Z\u00C0-\u017F]+(?:\s+\d{4})?/gi, "")
      .replace(/\b\d{1,2}[\/\.-]\d{1,2}(?:[\/\.-]\d{2,4})?\b/g, "")
      .replace(/\b\d{4}[-\/]\d{1,2}[-\/]\d{1,2}\b/g, "")
      .replace(/(?:[\|\-,\u2013\u2014/:]|at|vers)?\s*\d{1,2}[h:]\d{2}\b/gi, "")
      .replace(/\b(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|lun|mar|mer|jeu|ven|sam|dim)\b/gi, "")
      .replace(/\b(?:billetterie|billet|tickets|reserver|reservation|tarifs?|places?)\b/gi, "")
      .replace(/\s+/g, " ")
      .trim();

    const cleanRemainder = textWithoutDates
      .replace(/^[\s\-\u2013\u2014|/\u2022:,]+|[\s\-\u2013\u2014|/\u2022:,]+$/g, "")
      .trim();

    if (cleanRemainder.length >= 3 && cleanRemainder.length <= 120 && !isGarbage(cleanRemainder)) {
      const parts = cleanRemainder.split(/\s*[\-\u2013\u2014|/\u2022]\s*/).filter(Boolean);
      if (parts.length >= 2) {
        data.title = parts[0].trim().replace(/^concert\s*[:\-]?\s*/i, "");
        data.artist = data.title;
        data.location = parts.slice(1).join(" - ").trim();
      } else {
        data.title = cleanRemainder.replace(/^concert\s*[:\-]?\s*/i, "");
        data.artist = data.title;
      }
    }
  }

  // 5. Clean up title from platform boilerplates
  if (data.title) {
    data.title = data.title
      .replace(/\s*[\-\u2013|\u2022:]\s*(?:Billetterie|Tickets|Billeterie|Ticketmaster|Eventim|Fnac Spectacles|Shotgun|Dice|BilletReduc|Digitick|Seetickets|See Tickets|France Billet|Official Site|Site Officiel|Reservation|Achat de billets|Apercu|Tournee|Tour).*$/i, "")
      .replace(/^www\.[a-z0-9\-]+\.[a-z]{2,4}\s*[\-\u2013|:]\s*/i, "")
      .trim();
  }

  // URL fallback slug if title is bad
  if (!data.title || data.title.startsWith("www.") || data.title.includes("http") || isGarbage(data.title)) {
    const parts = window.location.pathname.split("/").filter(Boolean);
    const slug = parts.find((p) => p.includes("-") && !/^\d+$/.test(p));
    if (slug) {
      const words = slug.replace(/-\d+$/, "").replace(/[-_]/g, " ");
      data.title = words.split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    }
  }

  // 6. Detect event category dynamically
  const lowerContext = (data.title + " " + data.artist + " " + window.location.href + " " + (sel.length > 0 ? sel : bodyText.substring(0, 4000))).toLowerCase();
  let prefix = "";
  if (lowerContext.includes("theatre") || lowerContext.includes("piece de theatre") || lowerContext.includes("comedie-francaise")) {
    prefix = "Theatre : ";
  } else if (lowerContext.includes("opera")) {
    prefix = "Opera : ";
  } else if (lowerContext.includes("ballet") || lowerContext.includes("danse contemporaine") || lowerContext.includes("choregraphie")) {
    prefix = "Danse : ";
  } else if (lowerContext.includes("humour") || lowerContext.includes("stand up") || lowerContext.includes("stand-up") || lowerContext.includes("one man show") || lowerContext.includes("one woman show")) {
    prefix = "Spectacle ";
  } else if (lowerContext.includes("expo") || lowerContext.includes("exposition")) {
    prefix = "Expo ";
  } else if (lowerContext.includes("festival")) {
    prefix = "Festival ";
  } else if (lowerContext.includes("conference") || lowerContext.includes("debat")) {
    prefix = "Conference : ";
  } else if (lowerContext.includes("concert") || lowerContext.includes("musique") || lowerContext.includes("album") || lowerContext.includes("tournee") || lowerContext.includes("live") || lowerContext.includes("orchestre")) {
    // For concerts, do not prefix with "Concert", start directly with artist name
    prefix = "";
  }

  // 7. Build clean smart title
  let mainSubject = data.artist || data.title || "Spectacle";
  mainSubject = mainSubject.replace(/^(?:Concert|Spectacle|Festival|Theatre|Opera|Danse|Expo|Conference)\s*[:\-]?\s*/i, "").trim();
  const cleanCity = data.city && !isGarbage(data.city) ? data.city : "";

  if (cleanCity) {
    data.formattedTitle = `${prefix}${mainSubject} / ${cleanCity}`;
  } else if (data.location && !isGarbage(data.location) && data.location.length < 35) {
    data.formattedTitle = `${prefix}${mainSubject} / ${data.location}`;
  } else {
    data.formattedTitle = `${prefix}${mainSubject}`;
  }

  data.sample = sel.length > 0 ? sel : bodyText;

  // 8. Image Flyer / Poster Detection
  let isImagePage = false;
  let imageUrl = "";
  let imageBase64 = null;
  let imageMimeType = "image/jpeg";

  if (document.contentType && document.contentType.startsWith("image/")) {
    isImagePage = true;
    imageUrl = window.location.href;
  } else if (document.images && document.images.length === 1 && (!bodyText || bodyText.trim().length < 50)) {
    isImagePage = true;
    imageUrl = document.images[0].src || window.location.href;
  } else if ((!bodyText || bodyText.trim().length < 250) && document.images && document.images.length > 0) {
    let bestImg = null;
    let maxArea = 0;
    for (let i = 0; i < document.images.length; i++) {
      const im = document.images[i];
      const area = (im.naturalWidth || im.width || 0) * (im.naturalHeight || im.height || 0);
      if (area > maxArea && (im.naturalWidth >= 200 || im.width >= 200)) {
        maxArea = area;
        bestImg = im;
      }
    }
    if (bestImg) {
      isImagePage = true;
      imageUrl = bestImg.src;
    }
  }

  if (isImagePage && document.images && document.images.length > 0) {
    const targetImg = document.querySelector("img");
    if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) {
      try {
        const maxDim = 1600;
        let w = targetImg.naturalWidth || targetImg.width || 800;
        let h = targetImg.naturalHeight || targetImg.height || 600;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(targetImg, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        imageBase64 = dataUrl.split(",")[1];
        imageMimeType = "image/jpeg";
      } catch (e) {
        // Tainted canvas by CORS, popup fetch will be used as fallback
      }
    }
  }

  // 9. Scan DOM for date elements with typographic and hierarchy weights
  const domDateCandidates = [];
  const dateScanRegex = /(?:(?:du\s+)?\d{1,2}\s+(?:au\s+\d{1,2}\s+)?[a-zA-Z\u00C0-\u017F]+(?:\s+\d{4})?|\b\d{1,2}[\/\.-]\d{1,2}(?:[\/\.-]\d{2,4})?|\b\d{4}[-\/]\d{1,2}[-\/]\d{1,2})/i;
  const mainHeaderEl = document.querySelector("header, [class*='header'], [class*='hero'], [class*='banner'], [class*='cover']");

  try {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName.toLowerCase();
          if (tag === "script" || tag === "style" || tag === "noscript" || tag === "svg") {
            return NodeFilter.FILTER_REJECT;
          }
          const text = node.nodeValue;
          if (!text || text.length < 3 || !dateScanRegex.test(text)) {
            return NodeFilter.FILTER_SKIP;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    let n;
    let nodeCount = 0;
    while ((n = walker.nextNode()) && nodeCount < 250) {
      nodeCount++;
      const parent = n.parentElement;
      const rawVal = n.nodeValue.trim();
      const style = window.getComputedStyle(parent);
      const fontSize = parseFloat(style.fontSize) || 16;
      const fontWeight = style.fontWeight || "normal";
      const tag = parent.tagName.toLowerCase();

      let weight = 50;

      // Font size weight: larger font = higher importance
      if (fontSize >= 28) {
        weight += 60;
      } else if (fontSize >= 22) {
        weight += 45;
      } else if (fontSize >= 18) {
        weight += 30;
      } else if (fontSize >= 15) {
        weight += 10;
      } else if (fontSize < 13) {
        weight -= 30; // Small footer or fine print notes
      }

      // Boldness weight: bold / 700+ = higher importance
      const isBoldTag = tag === "strong" || tag === "b" || parent.closest("strong, b") !== null;
      const isBoldWeight = fontWeight === "bold" || fontWeight === "bolder" || parseInt(fontWeight, 10) >= 700;
      if (isBoldTag || isBoldWeight) {
        weight += 35;
      } else if (parseInt(fontWeight, 10) >= 600) {
        weight += 20;
      } else if (parseInt(fontWeight, 10) >= 500) {
        weight += 10;
      }

      // Heading proximity and hierarchy
      if (tag === "h1" || parent.closest("h1")) {
        weight += 70;
      } else if (tag === "h2" || parent.closest("h2")) {
        weight += 50;
      } else if (tag === "h3" || parent.closest("h3")) {
        weight += 35;
      } else if (tag === "h4" || parent.closest("h4")) {
        weight += 20;
      }

      // Close to main h1 or within top header/hero section
      if (h1El) {
        if (h1El.contains(parent)) {
          weight += 40;
        } else if (h1El.parentElement && h1El.parentElement.contains(parent)) {
          weight += 30;
        }
      }
      if (mainHeaderEl && mainHeaderEl.contains(parent)) {
        weight += 25;
      }

      // Semantic date tag or class
      if (tag === "time" || parent.closest("time") || parent.hasAttribute("datetime")) {
        weight += 35;
      }
      const classAndId = (parent.className + " " + parent.id + " " + (parent.parentElement ? parent.parentElement.className + " " + parent.parentElement.id : "")).toLowerCase();
      if (/(?:event-?date|date-?event|horaire|when|schedule|calendar|agenda|seance|representation)/i.test(classAndId)) {
        weight += 30;
      }

      // Penalties: footer, copyright, comments, sidebars
      if (parent.closest("footer, [class*='footer'], [id*='footer'], aside, [class*='sidebar'], nav, [class*='nav'], [class*='comment'], [class*='copyright']")) {
        weight -= 70;
      }

      const snippet = (parent.innerText || rawVal).substring(0, 150);
      if (/(?:publi[eé]|mis [aà] jour|r[eé]dig[eé]|paru|copyright|©|\(c\)|cr[eé][eé] le)/i.test(snippet)) {
        weight -= 60;
      }

      domDateCandidates.push({
        text: rawVal,
        snippet: snippet,
        weight: weight,
        fontSize: Math.round(fontSize),
        isBold: isBoldTag || isBoldWeight,
        tag: tag
      });
    }
  } catch (e) {}

  data.domDateCandidates = domDateCandidates;
  data.isImagePage = isImagePage;
  data.imageUrl = imageUrl || window.location.href;
  data.imageBase64 = imageBase64;
  data.imageMimeType = imageMimeType;

  return data;
}

const MONTH_MAP = {
  janvier: 1, janv: 1, jan: 1,
  fevrier: 2, fevr: 2, feb: 2,
  mars: 3, mar: 3,
  avril: 4, avr: 4, apr: 4,
  mai: 5, may: 5,
  juin: 6, jun: 6,
  juillet: 7, juil: 7, jul: 7,
  aout: 8, aou: 8, aug: 8,
  septembre: 9, sept: 9, sep: 9,
  octobre: 10, oct: 10,
  novembre: 11, nov: 11,
  decembre: 12, dec: 12
};

function resolveUpcomingEventDate(rawStartDate, rawEndDate) {
  const now = new Date();
  const currentYear = now.getFullYear();

  let start = new Date(rawStartDate);
  if (isNaN(start.getTime())) return null;

  let end = rawEndDate ? new Date(rawEndDate) : null;
  if (!end || isNaN(end.getTime())) {
    end = new Date(start.getTime() + 2 * 3600 * 1000);
  }

  // If parsed year is in the past (e.g. 2020), adjust to current or next upcoming year
  if (start.getFullYear() < currentYear) {
    let targetYear = currentYear;
    // Check if this date has already passed this year (with 7 days margin for ongoing events)
    const testDate = new Date(currentYear, start.getMonth(), start.getDate(), start.getHours(), start.getMinutes());
    if (testDate.getTime() < (now.getTime() - 7 * 86400 * 1000)) {
      targetYear = currentYear + 1;
    }
    const yearDiff = targetYear - start.getFullYear();
    start.setFullYear(targetYear);
    if (end) {
      end.setFullYear(end.getFullYear() + yearDiff);
    }
  }

  return { start, end };
}

function findBestDomCandidate(rawMatchText, day, rawMonth, domCandidates) {
  if (!domCandidates || domCandidates.length === 0) return null;
  const cleanMatch = (rawMatchText || "").trim().toLowerCase();
  const dayStr = String(day);

  let best = null;
  for (let i = 0; i < domCandidates.length; i++) {
    const cand = domCandidates[i];
    const cText = (cand.text || "").toLowerCase();
    const cSnippet = (cand.snippet || "").toLowerCase();

    let matches = false;
    if (cleanMatch && (cText.includes(cleanMatch) || cleanMatch.includes(cText) || cSnippet.includes(cleanMatch))) {
      matches = true;
    } else if (cText.includes(dayStr) && rawMonth && cText.includes(rawMonth.toLowerCase())) {
      matches = true;
    }

    if (matches) {
      if (!best || cand.weight > best.weight) {
        best = cand;
      }
    }
  }
  return best;
}

function calculateEventWeight(rawMatchText, day, rawMonth, domCandidates, hasSelection, hasExplicitHour) {
  const candidate = findBestDomCandidate(rawMatchText, day, rawMonth, domCandidates);
  let weight = 50;
  let typography = null;

  if (candidate) {
    weight = candidate.weight;
    typography = {
      fontSize: candidate.fontSize,
      isBold: candidate.isBold,
      tag: candidate.tag
    };
  }

  if (hasExplicitHour) {
    weight += 15;
  }

  if (hasSelection) {
    weight += 100;
  }

  return { weight, typography };
}

function extractDatesFromMetadata(pageData) {
  const currentYear = new Date().getFullYear();
  const events = [];
  let eventIdx = 0;

  const hasSelection = Boolean(pageData.selection && pageData.selection.trim().length > 0);
  const selectionText = hasSelection ? pageData.selection.trim() : "";

  // 1. Structured JSON-LD Dates (100% precise)
  if (pageData.structuredDates && pageData.structuredDates.length > 0) {
    const datesToProcess = hasSelection
      ? pageData.structuredDates.filter((sd) => {
          if (!sd.start) return false;
          const datePart = sd.start.split("T")[0];
          const parts = datePart.split("-");
          const altDate = parts.length === 3 ? `${parts[2]}/${parts[1]}` : "";
          const nameMatch = sd.name && selectionText.toLowerCase().includes(sd.name.toLowerCase());
          const dateMatch = selectionText.includes(datePart) || (altDate && selectionText.includes(altDate));
          return nameMatch || dateMatch;
        })
      : pageData.structuredDates;

    datesToProcess.forEach((sd) => {
      try {
        const resolved = resolveUpcomingEventDate(sd.start, sd.end);
        if (resolved) {
          const start = resolved.start;
          const end = resolved.end;
          const label = start.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
          events.push({
            id: "evt_" + eventIdx++,
            label: label,
            start: start,
            end: end,
            raw: sd.start,
            weight: hasSelection ? 250 : 220,
            typography: { tag: "schema.org", isBold: true, fontSize: 16 }
          });
        }
      } catch (e) {}
    });
  }

  // 2. Text Regex Extraction
  // When a selection is present, we focus STRICTLY on the selected text
  const rawText = hasSelection ? selectionText : (pageData.sample || "");
  const text = rawText.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const rangePattern = /(?:du\s+)?(\d{1,2})\s+(?:au\s+(\d{1,2})\s+)?([a-zA-Z]+)(?:\s+(\d{4}))?(?:(?:\s*[\|\-,\u2013\u2014/:]\s*|\s+(?:a|at|vers|des)\s*|\s+)(\d{1,2})[h:](\d{2})?)?/gi;
  const numericPattern = /\b(\d{1,2})[\/\.-](\d{1,2})(?:[\/\.-](\d{2,4}))?(?:(?:\s*[\|\-,\u2013\u2014/:]\s*|\s+(?:a|at|vers|des)\s*|\s+)(\d{1,2})[h:](\d{2})?)?\b/g;
  const isoPattern = /\b(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})(?:[T\s](\d{1,2})[h:](\d{2}))?\b/g;

  let match;

  while ((match = rangePattern.exec(text)) !== null) {
    const startDay = parseInt(match[1], 10);
    const endDay = match[2] ? parseInt(match[2], 10) : null;
    const rawMonth = match[3].toLowerCase();
    const monthNum = MONTH_MAP[rawMonth];

    if (monthNum && startDay >= 1 && startDay <= 31) {
      let rawYear = match[4] ? parseInt(match[4], 10) : currentYear;
      if (!match[4] && monthNum < (new Date().getMonth() + 1)) {
        rawYear = currentYear + 1;
      }

      let hour = match[5] ? parseInt(match[5], 10) : null;
      let minute = match[6] ? parseInt(match[6], 10) : 0;
      const hasExplicitHour = (match[5] !== undefined);

      if (hour === null) {
        const lookahead = text.substring(match.index + match[0].length, match.index + match[0].length + 30);
        const timeMatch = lookahead.match(/^\s*(?:[\|\-,\u2013\u2014/:]|a|at|vers|des)?\s*(\d{1,2})[h:](\d{2})\b/i);
        if (timeMatch) {
          hour = parseInt(timeMatch[1], 10);
          minute = parseInt(timeMatch[2], 10);
        } else {
          hour = 20;
        }
      }

      const startDate = new Date(rawYear, monthNum - 1, startDay, hour, minute);
      let endDate;
      if (endDay && endDay >= 1 && endDay <= 31) {
        endDate = new Date(rawYear, monthNum - 1, endDay, hour + 2, minute);
      } else {
        endDate = new Date(rawYear, monthNum - 1, startDay, hour + 2, minute);
      }

      const scoreData = calculateEventWeight(match[0], startDay, rawMonth, pageData.domDateCandidates, hasSelection, hasExplicitHour);
      const label = match[0].trim();
      const existing = events.find((e) => e.start.getTime() === startDate.getTime());
      if (!existing) {
        events.push({
          id: "evt_" + eventIdx++,
          label: label,
          start: startDate,
          end: endDate,
          raw: match[0],
          weight: scoreData.weight,
          typography: scoreData.typography
        });
      } else if (scoreData.weight > (existing.weight || 0)) {
        existing.weight = scoreData.weight;
        existing.typography = scoreData.typography;
        existing.label = label;
      }
    }
  }

  while ((match = numericPattern.exec(text)) !== null) {
    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    if (day >= 1 && day <= 31 && month >= 1 && month <= 12) {
      let year = match[3] ? parseInt(match[3], 10) : currentYear;
      if (year < 100) year += 2000;
      if (!match[3] && month < (new Date().getMonth() + 1)) {
        year = currentYear + 1;
      }

      let hour = match[4] ? parseInt(match[4], 10) : null;
      let minute = match[5] ? parseInt(match[5], 10) : 0;
      const hasExplicitHour = (match[4] !== undefined);

      if (hour === null) {
        const lookahead = text.substring(match.index + match[0].length, match.index + match[0].length + 30);
        const timeMatch = lookahead.match(/^\s*(?:[\|\-,\u2013\u2014/:]|a|at|vers|des)?\s*(\d{1,2})[h:](\d{2})\b/i);
        if (timeMatch) {
          hour = parseInt(timeMatch[1], 10);
          minute = parseInt(timeMatch[2], 10);
        } else {
          hour = 20;
        }
      }

      const startDate = new Date(year, month - 1, day, hour, minute);
      const endDate = new Date(year, month - 1, day, hour + 2, minute);
      const scoreData = calculateEventWeight(match[0], day, null, pageData.domDateCandidates, hasSelection, hasExplicitHour);
      const label = match[0].trim();
      const existing = events.find((e) => e.start.getTime() === startDate.getTime());
      if (!existing) {
        events.push({
          id: "evt_" + eventIdx++,
          label: label,
          start: startDate,
          end: endDate,
          raw: match[0],
          weight: scoreData.weight,
          typography: scoreData.typography
        });
      } else if (scoreData.weight > (existing.weight || 0)) {
        existing.weight = scoreData.weight;
        existing.typography = scoreData.typography;
        existing.label = label;
      }
    }
  }

  while ((match = isoPattern.exec(text)) !== null) {
    const year = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const day = parseInt(match[3], 10);
    let hour = match[4] ? parseInt(match[4], 10) : 20;
    let minute = match[5] ? parseInt(match[5], 10) : 0;
    const hasExplicitHour = (match[4] !== undefined);

    if (day >= 1 && day <= 31 && month >= 1 && month <= 12) {
      const startDate = new Date(year, month - 1, day, hour, minute);
      const endDate = new Date(year, month - 1, day, hour + 2, minute);
      const scoreData = calculateEventWeight(match[0], day, null, pageData.domDateCandidates, hasSelection, hasExplicitHour);
      const label = match[0].trim();
      const existing = events.find((e) => e.start.getTime() === startDate.getTime());
      if (!existing) {
        events.push({
          id: "evt_" + eventIdx++,
          label: label,
          start: startDate,
          end: endDate,
          raw: match[0],
          weight: scoreData.weight,
          typography: scoreData.typography
        });
      } else if (scoreData.weight > (existing.weight || 0)) {
        existing.weight = scoreData.weight;
        existing.typography = scoreData.typography;
        existing.label = label;
      }
    }
  }

  // Sort primarily by weight (highest probability first), and secondarily by start time
  events.sort((a, b) => {
    const diff = (b.weight || 0) - (a.weight || 0);
    if (diff !== 0) return diff;
    return a.start.getTime() - b.start.getTime();
  });

  return events.slice(0, 15);
}

function renderDetectedDates() {
  const container = document.getElementById("events-list-container");
  const openSelectedBtn = document.getElementById("events-open-selected-btn");
  const manualContainer = document.getElementById("manual-date-container");

  if (detectedEvents.length === 0) {
    if (manualContainer) {
      manualContainer.classList.remove("d-none");
    }

    const banner = document.getElementById("selection-focus-banner");
    const hasActiveSelection = banner && !banner.classList.contains("d-none");
    if (hasActiveSelection) {
      container.innerHTML = `<div class="text-muted small text-center py-3">No dates detected in selection. You can enter a date manually above, or click <a href="#" id="events-empty-scan-all" class="text-primary text-decoration-none fw-semibold">Scan full page</a>.</div>`;
      const scanAllLink = document.getElementById("events-empty-scan-all");
      if (scanAllLink) {
        scanAllLink.addEventListener("click", (e) => {
          e.preventDefault();
          scanCurrentPageForDates(true);
        });
      }
    } else {
      container.innerHTML = `<div class="text-muted small text-center py-3">No dates detected automatically. You can enter a date manually above or select text on the page.</div>`;
    }
    openSelectedBtn.disabled = true;
    return;
  }

  openSelectedBtn.disabled = false;
  container.innerHTML = "";

  detectedEvents.forEach((evt, idx) => {
    const item = document.createElement("div");
    item.className = "d-flex align-items-center justify-content-between p-2 border-bottom";

    const formattedDate = evt.start.toLocaleDateString("fr-FR", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    const startTimeStr = evt.start.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const endTimeStr = evt.end ? evt.end.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "";
    const timeDisplay = endTimeStr && endTimeStr !== startTimeStr ? `${startTimeStr} - ${endTimeStr}` : startTimeStr;

    const sessionBadge = evt.sessionName ? `<span class="badge bg-light text-primary border ms-1">${escapeHtml(evt.sessionName)}</span>` : "";

    let topBadge = "";
    if (idx === 0 && (evt.weight === undefined || evt.weight >= 60)) {
      topBadge = `<span class="badge bg-primary-subtle text-primary border border-primary-subtle ms-1" style="font-size: 0.65rem;" title="Top probability match">Top match</span>`;
    }

    let typoTooltip = "";
    if (evt.typography) {
      const parts = [];
      if (evt.typography.tag) parts.push(`tag: <${evt.typography.tag}>`);
      if (evt.typography.fontSize) parts.push(`size: ${evt.typography.fontSize}px`);
      if (evt.typography.isBold) parts.push("bold");
      if (evt.weight !== undefined) parts.push(`score: ${evt.weight}`);
      typoTooltip = parts.join(", ");
    } else if (evt.weight !== undefined) {
      typoTooltip = `score: ${evt.weight}`;
    }

    const isChecked = (evt.weight === undefined || evt.weight >= 20);

    item.innerHTML = `
      <div class="form-check d-flex align-items-center gap-2 mb-0" title="${escapeHtml(typoTooltip)}">
        <input class="form-check-input evt-checkbox" type="checkbox" value="${evt.id}" id="chk-${evt.id}" ${isChecked ? "checked" : ""}>
        <label class="form-check-label small cursor-pointer" for="chk-${evt.id}">
          <span class="fw-semibold">${formattedDate}</span> <span class="text-muted">(${timeDisplay})</span>${sessionBadge}${topBadge}
        </label>
      </div>
      <button class="btn btn-sm btn-outline-primary py-0 px-2 btn-single-gcal" style="font-size: 0.75rem;">
        Open
      </button>
    `;

    item.querySelector(".btn-single-gcal").addEventListener("click", () => {
      openGoogleCalendarForEvents([evt]);
    });

    container.appendChild(item);
  });
}

function openSelectedDatesInCalendar() {
  const checkboxes = document.querySelectorAll(".evt-checkbox:checked");
  const selectedIds = Array.from(checkboxes).map((c) => c.value);
  const selectedEvents = detectedEvents.filter((e) => selectedIds.includes(e.id));

  if (selectedEvents.length === 0) {
    alert("Please check at least one date.");
    return;
  }

  openGoogleCalendarForEvents(selectedEvents);
}

function openGoogleCalendarForEvents(eventList) {
  const baseTitle = document.getElementById("event-input-title").value.trim() || "Spectacle / Event";
  const location = document.getElementById("event-input-location").value.trim();
  const calendarTarget = document.getElementById("event-input-calendar").value.trim();
  const sourceUrl = activeTabInfo ? activeTabInfo.url : "";

  // Title is clean without any prefix
  const details = `Extracted via My Extras Extension.\nSource: ${sourceUrl}`;

  eventList.forEach((evt) => {
    const startIso = formatGoogleCalendarDate(evt.start);
    const endIso = formatGoogleCalendarDate(evt.end);

    let eventTitle = baseTitle;
    if (evt.sessionName && !eventTitle.toLowerCase().includes(evt.sessionName.toLowerCase())) {
      eventTitle = `${eventTitle} - ${evt.sessionName}`;
    }

    let gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      eventTitle
    )}&dates=${startIso}/${endIso}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;

    // If a target calendar ID is set, target that calendar without adding it as a guest
    if (calendarTarget) {
      gcalUrl += `&src=${encodeURIComponent(calendarTarget)}`;
    }

    chrome.tabs.create({ url: gcalUrl });
  });
}

function formatGoogleCalendarDate(dateObj) {
  const pad = (n) => (n < 10 ? "0" + n : n);
  const year = dateObj.getFullYear();
  const month = pad(dateObj.getMonth() + 1);
  const day = pad(dateObj.getDate());
  const hours = pad(dateObj.getHours());
  const minutes = pad(dateObj.getMinutes());
  const seconds = "00";
  return `${year}${month}${day}T${hours}${minutes}${seconds}`;
}

// 4. BNF PROXY MODULE
function setupBnfModule() {
  const openBtn = document.getElementById("bnf-open-tab-btn");
  const proxyInput = document.getElementById("bnf-proxy-input");
  const saveSettingsBtn = document.getElementById("bnf-save-settings-btn");
  const savedMsg = document.getElementById("bnf-settings-saved");

  // Press Favorites buttons
  const pressButtons = document.querySelectorAll(".bnf-press-btn");
  pressButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetUrl = btn.getAttribute("data-url");
      if (targetUrl) {
        openUrlThroughBnfProxy(targetUrl);
      }
    });
  });

  // Custom bookmarks UI elements
  const addBookmarkToggle = document.getElementById("bnf-add-bookmark-toggle");
  const addBookmarkForm = document.getElementById("bnf-add-bookmark-form");
  const bmTitleInput = document.getElementById("bnf-bm-title-input");
  const bmUrlInput = document.getElementById("bnf-bm-url-input");
  const bmSaveBtn = document.getElementById("bnf-bm-save-btn");
  const bmCancelBtn = document.getElementById("bnf-bm-cancel-btn");

  if (addBookmarkToggle) {
    addBookmarkToggle.addEventListener("click", () => {
      addBookmarkForm.classList.toggle("d-none");
      if (!addBookmarkForm.classList.contains("d-none")) {
        if (activeTabInfo) {
          if (!bmUrlInput.value) bmUrlInput.value = activeTabInfo.url || "";
          if (!bmTitleInput.value) bmTitleInput.value = activeTabInfo.title || "";
        }
        scrollExpandedIntoView(addBookmarkForm);
      }
    });
  }

  if (bmCancelBtn) {
    bmCancelBtn.addEventListener("click", () => {
      addBookmarkForm.classList.add("d-none");
    });
  }

  if (bmSaveBtn) {
    bmSaveBtn.addEventListener("click", async () => {
      const title = bmTitleInput.value.trim();
      const url = bmUrlInput.value.trim();
      if (!title || !url) {
        alert("Title and URL are required.");
        return;
      }

      const newBm = {
        id: "bm_" + Date.now(),
        title,
        url,
        createdAt: Date.now()
      };

      const res = await chrome.storage.local.get({ bnfBookmarks: [] });
      const list = res.bnfBookmarks || [];
      list.push(newBm);
      await chrome.storage.local.set({ bnfBookmarks: list });

      bmTitleInput.value = "";
      bmUrlInput.value = "";
      addBookmarkForm.classList.add("d-none");
      loadAndRenderBnfBookmarks();
    });
  }

  // Load saved proxy setting & bookmarks
  chrome.storage.local.get({ bnfProxyTemplate: "" }, (res) => {
    let currentProxy = res.bnfProxyTemplate || "";
    // Clean legacy obsolete prefixes
    if (currentProxy.includes("acces-distant.bnf.fr") || currentProxy.includes("bnf.idm.oclc.org/login?url=")) {
      currentProxy = "";
      chrome.storage.local.set({ bnfProxyTemplate: "" });
    }
    proxyInput.value = currentProxy;
  });

  loadAndRenderBnfBookmarks();

  saveSettingsBtn.addEventListener("click", () => {
    const val = proxyInput.value.trim();
    chrome.storage.local.set({ bnfProxyTemplate: val }, () => {
      savedMsg.classList.remove("d-none");
      setTimeout(() => savedMsg.classList.add("d-none"), 2000);
    });
  });

  openBtn.addEventListener("click", () => {
    if (!activeTabInfo || !activeTabInfo.url) {
      alert("No active web page detected.");
      return;
    }
    openUrlThroughBnfProxy(activeTabInfo.url);
  });
}

async function openUrlThroughBnfProxy(targetUrl) {
  const proxyInput = document.getElementById("bnf-proxy-input");
  const customTemplate = (proxyInput ? proxyInput.value.trim() : "");
  const finalUrl = rewriteUrlToBnfProxy(targetUrl, customTemplate);
  chrome.tabs.create({ url: finalUrl });
}

function rewriteUrlToBnfProxy(rawUrl, customTemplate = "") {
  if (!rawUrl) return "";

  // If user configured a custom template with %s
  if (customTemplate && customTemplate.includes("%s")) {
    return customTemplate.replace("%s", encodeURIComponent(rawUrl));
  }
  // If user explicitly configured a prefix ending in '='
  if (customTemplate && customTemplate.endsWith("=")) {
    return customTemplate + encodeURIComponent(rawUrl);
  }

  // If already proxied by BnF EZProxy, keep it
  if (rawUrl.includes(".bnf.idm.oclc.org") || rawUrl.includes("bnf.fr")) {
    return rawUrl;
  }

  try {
    const parsed = new URL(rawUrl);
    // OCLC EZproxy subdomain rewrite: replace all dots in hostname with hyphens
    // e.g. www.mediapart.fr -> www-mediapart-fr.bnf.idm.oclc.org
    const hostWithDashes = parsed.hostname.replace(/\./g, "-");
    const proxiedHost = `${hostWithDashes}.bnf.idm.oclc.org`;
    const portPart = (parsed.port && parsed.port !== "80" && parsed.port !== "443") ? `:${parsed.port}` : "";
    return `https://${proxiedHost}${portPart}${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch (e) {
    return `https://login.bnf.idm.oclc.org/login?qurl=${encodeURIComponent(rawUrl)}`;
  }
}

let draggedBookmarkIndex = null;

const DEFAULT_BNF_BOOKMARKS = [
  {
    id: "bnf_bm_1",
    title: "Alternatives \u00e9conomiques",
    url: "https://www-alternatives-economiques-fr.bnf.idm.oclc.org/"
  },
  {
    id: "bnf_bm_2",
    title: "Arr\u00eat sur images",
    url: "https://www-arretsurimages-net.bnf.idm.oclc.org/"
  },
  {
    id: "bnf_bm_3",
    title: "Mediapart",
    url: "https://www-mediapart-fr.bnf.idm.oclc.org/"
  },
  {
    id: "bnf_bm_4",
    title: "Nature",
    url: "https://www-nature-com.bnf.idm.oclc.org/"
  }
];

async function loadAndRenderBnfBookmarks() {
  const container = document.getElementById("bnf-custom-bookmarks-list");
  const emptyMsg = document.getElementById("bnf-custom-bookmarks-empty");
  if (!container) return;

  const res = await chrome.storage.local.get({ bnfBookmarksInitialized: false, bnfBookmarks: [] });
  let bookmarks = res.bnfBookmarks || [];

  if (!res.bnfBookmarksInitialized && bookmarks.length === 0) {
    bookmarks = [...DEFAULT_BNF_BOOKMARKS];
    await chrome.storage.local.set({
      bnfBookmarks: bookmarks,
      bnfBookmarksInitialized: true
    });
  }

  if (bookmarks.length === 0) {
    container.innerHTML = "";
    if (emptyMsg) emptyMsg.classList.remove("d-none");
    return;
  }

  if (emptyMsg) emptyMsg.classList.add("d-none");
  container.innerHTML = "";

  bookmarks.forEach((bm, index) => {
    let isEditing = false;
    let isHandlePressed = false;

    const item = document.createElement("div");
    item.className = "list-group-item d-flex justify-content-between align-items-center py-1 px-2 bnf-bm-item";
    item.draggable = false;
    item.dataset.index = index;

    item.innerHTML = `
      <div class="d-flex align-items-center flex-grow-1 min-w-0 me-2">
        <span class="bm-drag-handle me-2" title="Drag to reorder">&#9776;</span>
        <div class="min-w-0 flex-grow-1 bm-title-container">
          <div class="fw-semibold text-dark text-truncate cursor-pointer bm-open-link" title="Open ${escapeHtml(bm.url)} via BnF" style="line-height: 1.25;">${escapeHtml(bm.title)}</div>
          <div class="text-muted text-truncate font-monospace" style="font-size:0.65rem; line-height: 1.1;">${escapeHtml(bm.url)}</div>
        </div>
      </div>
      <div class="d-flex gap-1 align-items-center flex-shrink-0">
        <button class="btn btn-sm btn-outline-primary py-0 px-2 bm-open-btn" title="Open via BnF" style="font-size:0.72rem; line-height: 1.3;">
          Open
        </button>
        <button class="btn btn-sm btn-outline-secondary py-0 px-2 bm-edit-btn" title="Edit title" style="font-size:0.72rem; line-height: 1.3;">
          Edit
        </button>
        <button class="btn btn-sm btn-outline-danger py-0 px-2 bm-del-btn" title="Delete bookmark" style="font-size:0.72rem; line-height: 1.3;">
          Del
        </button>
      </div>
    `;

    const dragHandle = item.querySelector(".bm-drag-handle");

    dragHandle.addEventListener("mousedown", () => {
      if (!isEditing) {
        isHandlePressed = true;
        item.draggable = true;
      }
    });

    dragHandle.addEventListener("mouseup", () => {
      isHandlePressed = false;
    });

    dragHandle.addEventListener("mouseleave", () => {
      if (draggedBookmarkIndex === null) {
        isHandlePressed = false;
        item.draggable = false;
      }
    });

    // Click to open URL
    item.querySelector(".bm-open-link").addEventListener("click", () => openUrlThroughBnfProxy(bm.url));
    item.querySelector(".bm-open-btn").addEventListener("click", () => openUrlThroughBnfProxy(bm.url));

    // Inline edit bookmark title
    item.querySelector(".bm-edit-btn").addEventListener("click", () => {
      const titleContainer = item.querySelector(".bm-title-container");
      if (!titleContainer) return;

      isEditing = true;
      item.draggable = false;

      titleContainer.innerHTML = `
        <div class="input-group input-group-sm">
          <input type="text" class="form-control form-control-sm bm-inline-title-input py-0" style="font-size:0.78rem; height: 24px;" value="${escapeHtml(bm.title)}" draggable="false">
          <button class="btn btn-sm btn-success py-0 px-2 bm-inline-save-btn" style="font-size:0.72rem; height: 24px;" title="Save">OK</button>
          <button class="btn btn-sm btn-outline-secondary py-0 px-2 bm-inline-cancel-btn" style="font-size:0.72rem; height: 24px;" title="Cancel">X</button>
        </div>
      `;

      const input = titleContainer.querySelector(".bm-inline-title-input");
      const saveBtn = titleContainer.querySelector(".bm-inline-save-btn");
      const cancelBtn = titleContainer.querySelector(".bm-inline-cancel-btn");

      // Prevent dragging when selecting text inside the input
      input.addEventListener("mousedown", (e) => {
        item.draggable = false;
        e.stopPropagation();
      });
      input.addEventListener("dragstart", (e) => {
        e.preventDefault();
        e.stopPropagation();
      });

      input.focus();
      input.select();

      const saveEdit = async () => {
        isEditing = false;
        const newTitle = input.value.trim();
        if (newTitle && newTitle !== bm.title) {
          bm.title = newTitle;
          await chrome.storage.local.set({ bnfBookmarks: bookmarks });
        }
        loadAndRenderBnfBookmarks();
      };

      saveBtn.addEventListener("click", saveEdit);
      cancelBtn.addEventListener("click", () => {
        isEditing = false;
        loadAndRenderBnfBookmarks();
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          saveEdit();
        } else if (e.key === "Escape") {
          e.preventDefault();
          isEditing = false;
          loadAndRenderBnfBookmarks();
        }
      });
    });

    // Delete bookmark
    item.querySelector(".bm-del-btn").addEventListener("click", async () => {
      if (confirm(`Remove bookmark "${bm.title}"?`)) {
        const current = await chrome.storage.local.get({ bnfBookmarks: [] });
        const updated = (current.bnfBookmarks || []).filter((b) => b.id !== bm.id);
        await chrome.storage.local.set({ bnfBookmarks: updated });
        loadAndRenderBnfBookmarks();
      }
    });

    // HTML5 Drag and Drop events for reordering
    item.addEventListener("dragstart", (e) => {
      if (!isHandlePressed || isEditing) {
        e.preventDefault();
        return;
      }
      draggedBookmarkIndex = index;
      item.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", index.toString());
    });

    item.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      item.classList.add("drag-over");
    });

    item.addEventListener("dragleave", () => {
      item.classList.remove("drag-over");
    });

    item.addEventListener("drop", async (e) => {
      e.preventDefault();
      item.classList.remove("drag-over");
      const targetIndex = index;
      if (draggedBookmarkIndex !== null && draggedBookmarkIndex !== targetIndex) {
        const [movedItem] = bookmarks.splice(draggedBookmarkIndex, 1);
        bookmarks.splice(targetIndex, 0, movedItem);
        await chrome.storage.local.set({ bnfBookmarks: bookmarks });
        loadAndRenderBnfBookmarks();
      }
    });

    item.addEventListener("dragend", () => {
      item.classList.remove("dragging");
      item.classList.remove("drag-over");
      item.draggable = false;
      isHandlePressed = false;
      draggedBookmarkIndex = null;
    });

    container.appendChild(item);
  });
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
