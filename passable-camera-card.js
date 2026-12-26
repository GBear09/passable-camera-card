const CARD_VERSION = "1.6.0";

const LitElement = Object.getPrototypeOf(
  customElements.get("ha-panel-lovelace") ||
    customElements.get("hui-entities-card") ||
    customElements.get("hui-masonry-view") ||
    customElements.get("hc-main")
);
const html = LitElement.prototype.html;
const css = LitElement.prototype.css;
const svg = LitElement.prototype.svg || ((strings, ...values) => {
  const result = html(strings, ...values);
  if (result && typeof result === "object") {
    return Object.assign({}, result, { _$litType$: 2, type: "svg" });
  }
  return result;
});

console.info(
  `%c PASSABLE-CAMERA-CARD %c v${CARD_VERSION} IS LOADED `,
  "color: white; background: #0284c7; font-weight: bold; padding: 2px 6px; border-radius: 4px 0 0 4px;",
  "color: #0284c7; background: #e0f2fe; font-weight: bold; padding: 2px 6px; border-radius: 0 4px 4px 0;"
);


// --- MDI ICONS ---
const Icons = {
  History: html`<ha-icon icon="mdi:history" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Calendar: html`<ha-icon icon="mdi:calendar" style="--mdc-icon-size: 16px;"></ha-icon>`,
  Video: html`<ha-icon icon="mdi:video" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Sliders: html`<ha-icon icon="mdi:tune" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Settings: html`<ha-icon icon="mdi:cog" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Target: html`<ha-icon icon="mdi:target" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Activity: html`<ha-icon icon="mdi:motion-sensor" style="--mdc-icon-size: 20px;"></ha-icon>`,
  ChevronUp: html`<ha-icon icon="mdi:chevron-up" style="--mdc-icon-size: 24px;"></ha-icon>`,
  ChevronDown: html`<ha-icon icon="mdi:chevron-down" style="--mdc-icon-size: 24px;"></ha-icon>`,
  ChevronLeft: html`<ha-icon icon="mdi:chevron-left" style="--mdc-icon-size: 24px;"></ha-icon>`,
  ChevronRight: html`<ha-icon icon="mdi:chevron-right" style="--mdc-icon-size: 24px;"></ha-icon>`,
  User: html`<ha-icon icon="mdi:account" style="--mdc-icon-size: 18px;"></ha-icon>`,
  Car: html`<ha-icon icon="mdi:car" style="--mdc-icon-size: 18px;"></ha-icon>`,
  Dog: html`<ha-icon icon="mdi:dog" style="--mdc-icon-size: 18px;"></ha-icon>`,
  ZoomIn: html`<ha-icon icon="mdi:magnify-plus-outline" style="--mdc-icon-size: 18px;"></ha-icon>`,
  X_Lg: html`<ha-icon icon="mdi:close" style="--mdc-icon-size: 24px;"></ha-icon>`,
  Check: html`<ha-icon icon="mdi:check" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Lightbulb: html`<ha-icon icon="mdi:lightbulb-outline" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Siren: html`<ha-icon icon="mdi:alarm-light-outline" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Play: html`<ha-icon icon="mdi:play" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Pause: html`<ha-icon icon="mdi:pause" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Mic: html`<ha-icon icon="mdi:microphone" style="--mdc-icon-size: 20px;"></ha-icon>`,
  MicOff: html`<ha-icon icon="mdi:microphone-off" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Volume2: html`<ha-icon icon="mdi:volume-high" style="--mdc-icon-size: 20px;"></ha-icon>`,
  VolumeX: html`<ha-icon icon="mdi:volume-off" style="--mdc-icon-size: 20px;"></ha-icon>`,
  Maximize: html`<ha-icon icon="mdi:fullscreen" style="--mdc-icon-size: 18px;"></ha-icon>`,
  Minimize: html`<ha-icon icon="mdi:fullscreen-exit" style="--mdc-icon-size: 18px;"></ha-icon>`,
  RefreshCw: html`<ha-icon icon="mdi:refresh" style="--mdc-icon-size: 16px;"></ha-icon>`,
  Download: html`<ha-icon icon="mdi:download" style="--mdc-icon-size: 16px;"></ha-icon>`,
  ExternalLink: html`<ha-icon icon="mdi:open-in-new" style="--mdc-icon-size: 16px;"></ha-icon>`,
  Bookmark: html`<ha-icon icon="mdi:bookmark" style="--mdc-icon-size: 16px;"></ha-icon>`,
  BookmarkOutline: html`<ha-icon icon="mdi:bookmark-outline" style="--mdc-icon-size: 16px;"></ha-icon>`,
  CheckCircle: html`<ha-icon icon="mdi:check-circle" style="--mdc-icon-size: 16px;"></ha-icon>`,
  CheckCircleOutline: html`<ha-icon icon="mdi:check-circle-outline" style="--mdc-icon-size: 16px;"></ha-icon>`,
  SkipPrevious: html`<ha-icon icon="mdi:skip-previous" style="--mdc-icon-size: 18px;"></ha-icon>`,
  SkipNext: html`<ha-icon icon="mdi:skip-next" style="--mdc-icon-size: 18px;"></ha-icon>`,
  AlertCircle: html`<ha-icon icon="mdi:alert-circle-outline" style="--mdc-icon-size: 14px;"></ha-icon>`,
  PlaySpeed: html`<ha-icon icon="mdi:play-speed" style="--mdc-icon-size: 16px;"></ha-icon>`,
  SidebarRight: html`<ha-icon icon="mdi:page-layout-sidebar-right" style="--mdc-icon-size: 18px;"></ha-icon>`,
};

function formatSettingName(val) {
  if (typeof val !== "string") return val;
  return val
    .replace(/_/g, " ")
    .replace(/\bplus\b/gi, "+")
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

class CameraDashboardCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { state: true },
    _activeTab: { state: true },
    _activePopup: { state: true },
    _sliderVals: { state: true },
    _entities: { state: true },
    _activeLens: { state: true },
    _switchingLens: { state: true },
    _streamQuality: { state: true },
    _toastMsg: { state: true },
    _events: { state: true },
    _selectedEvent: { state: true },
    _reviews: { state: true },
    _selectedReview: { state: true },
    _selectedDate: { state: true },
    _btnStates: { state: true },
    _micEnabled: { state: true },
    _isMuted: { state: true },
    _fsControlsVisible: { state: true },
    _isFullscreen: { state: true },
    _pseudoFullscreen: { state: true },
    _fsHistoryRailCollapsed: { state: true },
    _ptzActive: { state: true },

    _historyMode: { state: true },
    _eventFilter: { state: true },
    _zoneOnlyFilter: { state: true },
    _retainedOnlyFilter: { state: true },
    _reviewSeverityFilter: { state: true },
    _reviewsSupported: { state: true },
    _dayRecordings: { state: true },
    _recordingsSummary: { state: true },
    _playbackRate: { state: true },
    _hoveredTileId: { state: true },
    _loadingVod: { state: true },
    _eventDownloadUrl: { state: true },
    _videoDuration: { state: true },
    _videoCurrentTime: { state: true },
    _isPlaying: { state: true },
    _timelineCursorTime: { state: true },
    _pendingSeek: { state: true },
    _loadedVodStart: { state: true },
    _loadedVodEnd: { state: true },
  };

  static getConfigElement() {
    return document.createElement("passable-camera-card-editor");
  }

  constructor() {
    super();
    this._activeTab = "live";
    this._activePopup = null;
    this._sliderVals = {};
    this._entities = null;
    this._activeLens = "wide";
    this._switchingLens = false;
    this._streamQuality = "sub";
    this._toastMsg = null;
    this._events = null;
    this._selectedEvent = null;
    this._reviews = null;
    this._selectedReview = null;
    this._micEnabled = false;
    this._isMuted = false;
    this._fsControlsVisible = true;
    this._isFullscreen = false;
    this._pseudoFullscreen = false;
    this._fsHistoryRailCollapsed = false;
    this._ptzActive = false;

    this._webrtcSlots = {};
    this._activeWebrtcSlot = null;
    this._desiredWebrtcSlot = null;
    this._prewarmTimer = null;
    this._webrtcDefinedListener = false;
    this._cachedVideo = null;
    this._capturedPointerId = undefined;
    this._capturedTarget = null;

    const now = new Date();
    this._selectedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    this._btnStates = {};
    this._fetchingEvents = false;
    this._lastEventsFetch = 0;

    this._historyMode = "reviews";
    this._eventFilter = "all";
    this._zoneOnlyFilter = false;
    this._retainedOnlyFilter = false;
    this._reviewSeverityFilter = "all";
    this._reviewsSupported = true;
    this._dayRecordings = [];
    this._recordingsSummary = null;
    this._playbackRate = 1;
    this._hoveredTileId = null;
    this._loadingVod = false;
    this._eventDownloadUrl = null;
    this._videoDuration = 0;
    this._videoCurrentTime = 0;
    this._isPlaying = false;
    this._timelineCursorTime = null;
    this._pendingSeek = null;

    this._hls = null;
    this._eventHls = null;
    this._hlsPromise = null;
    this._vodAbortController = null;
    this._eventAbortController = null;
    this._currentEventVideoId = null;
    this._eventVideoAbort = 0;
    this._timelineVideoAbort = 0;
    this._loadedVodStart = null;
    this._loadedVodEnd = null;

    this._toastTimer = null;
    this._safeActionTimers = {};
    this._sliderClearTimers = {};
    this._fetchTimeout = null;
    this._seekClearTimeout = null;
    this._fsTimer = null;
    this._switchLensTimer = null;
    this._scrollTimeout = null;
    this._progScrollTimeout = null;
    this._wheelTimeout = null;
    this._unmuteTimer = null;

    this._programmaticScroll = false;
    this._isPointerDown = false;
    this._isUserScrolling = false;
    this._isSeeking = false;

    this._mql = window.matchMedia("(orientation: landscape)");
    this._handleOrientationChange = this._handleOrientationChange.bind(this);
    this._handleFullscreenChange = this._handleFullscreenChange.bind(this);
    this._wakeFullscreenControls = this._wakeFullscreenControls.bind(this);
    this._onKeyDown = (ev) => {
      if (ev.key === "Escape" && this._activePopup) {
        this._activePopup = null;
      }
    };
  }

  connectedCallback() {
    super.connectedCallback();
    if (this._mql) {
      this._mql.addEventListener("change", this._handleOrientationChange);
    }
    document.addEventListener("fullscreenchange", this._handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", this._handleFullscreenChange);
    window.addEventListener("keydown", this._onKeyDown);
    if (!customElements.get("webrtc-camera") && !this._webrtcDefinedListener) {
      this._webrtcDefinedListener = true;
      customElements.whenDefined("webrtc-camera").then(() => {
        if (this.isConnected) this.requestUpdate();
      });
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._disconnectWebrtc();
    this._destroyTimelineHls();
    this._destroyEventHls();

    if (this._toastTimer) clearTimeout(this._toastTimer);
    Object.values(this._safeActionTimers).forEach((t) => clearTimeout(t));
    this._safeActionTimers = {};
    Object.values(this._sliderClearTimers).forEach((t) => clearTimeout(t));
    this._sliderClearTimers = {};

    if (this._fetchTimeout) clearTimeout(this._fetchTimeout);
    if (this._seekClearTimeout) clearTimeout(this._seekClearTimeout);
    if (this._fsTimer) clearTimeout(this._fsTimer);
    if (this._switchLensTimer) clearTimeout(this._switchLensTimer);
    if (this._prewarmTimer) clearTimeout(this._prewarmTimer);
    if (this._scrollTimeout) clearTimeout(this._scrollTimeout);
    if (this._progScrollTimeout) clearTimeout(this._progScrollTimeout);
    if (this._wheelTimeout) clearTimeout(this._wheelTimeout);
    if (this._unmuteTimer) clearTimeout(this._unmuteTimer);

    if (this._mql) {
      this._mql.removeEventListener("change", this._handleOrientationChange);
    }
    document.removeEventListener("fullscreenchange", this._handleFullscreenChange);
    document.removeEventListener("webkitfullscreenchange", this._handleFullscreenChange);
    window.removeEventListener("keydown", this._onKeyDown);
  }

  _destroyWebrtcSlot(slotKey) {
    const slot = this._webrtcSlots[slotKey];
    if (!slot) return;
    if (slot.observer) {
      try {
        slot.observer.disconnect();
      } catch (e) {}
      slot.observer = null;
    }
    if (slot.pollTimer) {
      clearInterval(slot.pollTimer);
      slot.pollTimer = null;
    }
    if (slot.video) {
      if (slot.onPlaying) {
        slot.video.removeEventListener("playing", slot.onPlaying);
        slot.video.removeEventListener("loadeddata", slot.onPlaying);
      }
      if (slot.onVolume) {
        slot.video.removeEventListener("volumechange", slot.onVolume);
      }
      slot.video = null;
    }
    if (slot.elem) {
      try {
        if (typeof slot.elem.ondisconnect === "function") {
          slot.elem.ondisconnect();
        }
      } catch (e) {
        console.warn("[Camera Card] Error disconnecting WebRTC stream:", e);
      }
      try {
        slot.elem.remove();
      } catch (e) {}
      slot.elem = null;
    }
    delete this._webrtcSlots[slotKey];
    if (this._activeWebrtcSlot === slotKey) {
      this._activeWebrtcSlot = null;
      this._cachedVideo = null;
    }
  }

  _disconnectWebrtc() {
    if (this._prewarmTimer) {
      clearTimeout(this._prewarmTimer);
      this._prewarmTimer = null;
    }
    if (this._unmuteTimer) {
      clearTimeout(this._unmuteTimer);
      this._unmuteTimer = null;
    }
    if (this._switchLensTimer) {
      clearTimeout(this._switchLensTimer);
      this._switchLensTimer = null;
    }
    this._switchingLens = false;
    Object.keys(this._webrtcSlots).forEach((k) => this._destroyWebrtcSlot(k));
    this._activeWebrtcSlot = null;
    this._desiredWebrtcSlot = null;
    this._cachedVideo = null;
  }

  _destroyTimelineHls() {
    if (this._vodAbortController) {
      this._vodAbortController.abort();
      this._vodAbortController = null;
    }
    if (this._hls) {
      this._hls.destroy();
      this._hls = null;
    }
  }

  _destroyEventHls() {
    if (this._eventAbortController) {
      this._eventAbortController.abort();
      this._eventAbortController = null;
    }
    if (this._eventHls) {
      this._eventHls.destroy();
      this._eventHls = null;
    }
    this._currentEventVideoId = null;
  }

  _handleFullscreenChange() {
    this._isFullscreen = !!(this.shadowRoot?.fullscreenElement || document.fullscreenElement || document.webkitFullscreenElement);
    if (this._isFullscreen) {
      this._wakeFullscreenControls();
    } else if (!this._pseudoFullscreen) {
      this._fsHistoryRailCollapsed = false;
    }
    this.requestUpdate();
  }

  _wakeFullscreenControls() {
    if (!this._fsControlsVisible) {
      this._fsControlsVisible = true;
    }

    if (this._fsTimer) clearTimeout(this._fsTimer);

    if (!this._ptzActive) {
      this._fsTimer = setTimeout(() => {
        this._fsControlsVisible = false;
      }, 3000);
    }
  }

  _findVideoInElement(root) {
    if (!root) return null;
    if (root.tagName === "VIDEO") return root;
    if (root.video && root.video.tagName === "VIDEO") return root.video;
    if (root.shadowRoot) {
      const res = this._findVideoInElement(root.shadowRoot);
      if (res) return res;
    }
    if (root.children) {
      for (let i = 0; i < root.children.length; i++) {
        const res = this._findVideoInElement(root.children[i]);
        if (res) return res;
      }
    }
    return null;
  }

  _findVideoElement() {
    const slotKey = this._activeWebrtcSlot || this._desiredWebrtcSlot;
    const slot = slotKey ? this._webrtcSlots[slotKey] : null;
    if (!slot || !slot.elem) return null;
    if (!this._cachedVideo || !this._cachedVideo.isConnected || !slot.elem.contains(this._cachedVideo) && slot.video !== this._cachedVideo) {
      this._cachedVideo = slot.video || this._findVideoInElement(slot.elem);
    }
    return this._cachedVideo;
  }

  _forceUnmute() {
    const video = this._findVideoElement();
    if (!video) return;
    if (this._micEnabled || this._isMuted) {
      video.muted = true;
      return;
    }
    if (video.muted) {
      video.muted = false;
      if (video.paused) {
        video.play().catch((e) => {
          console.warn("[Camera Card] Browser blocked unmuted autoplay, falling back to muted", e);
          this._isMuted = true;
          video.muted = true;
          video.play().catch(() => {});
        });
      }
    }
  }

  _toggleMute(e) {
    if (e) e.stopPropagation();
    if (this._micEnabled) {
      this._showToast("Speaker stays muted while microphone is active");
      return;
    }
    this._isMuted = !this._isMuted;
    const video = this._findVideoElement();
    if (video) {
      video.muted = this._isMuted;
      if (!this._isMuted && video.paused) {
        video.play().catch(() => {
          this._isMuted = true;
          video.muted = true;
        });
      }
    }
  }

  _toggleMic(e) {
    if (e) e.stopPropagation();
    if (!this._micEnabled) {
      if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        this._showToast("Two-way audio requires HTTPS (use Nabu Casa or HTTPS URL)");
        return;
      }
      let switchedStream = false;
      if (this._activeLens === "zoom" || this._streamQuality === "main") {
        this._activeLens = "wide";
        this._streamQuality = "sub";
        switchedStream = true;
      }
      this._micEnabled = true;
      this._showToast(
        switchedStream
          ? "Switched to Wide stream for Two-Way Audio"
          : "Two-Way Audio Active (Speaker Muted)"
      );
    } else {
      this._micEnabled = false;
      this._showToast("Two-Way Audio Stopped");
    }
  }

  async _toggleFullscreen(e) {
    if (e) e.stopPropagation();
    const target =
      this._activeTab === "live"
        ? this.shadowRoot?.querySelector(".camera-box")
        : this.shadowRoot?.querySelector(".history-player");
    if (!target) return;

    const fsEl = this.shadowRoot?.fullscreenElement || document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl || this._pseudoFullscreen) {
      this._pseudoFullscreen = false;
      this._fsHistoryRailCollapsed = false;
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      } catch (err) {
        console.warn("Could not exit fullscreen:", err);
      }
    } else {
      try {
        if (target.requestFullscreen) await target.requestFullscreen();
        else if (target.webkitRequestFullscreen) await target.webkitRequestFullscreen();
        else if (target.webkitEnterFullscreen) target.webkitEnterFullscreen();
        else this._pseudoFullscreen = true;
      } catch (err) {
        this._pseudoFullscreen = true;
      }
      this._wakeFullscreenControls();
    }
  }

  async _handleOrientationChange(e) {
    if (!this.config.is_popup) return;

    const target =
      this._activeTab === "live"
        ? this.shadowRoot?.querySelector(".camera-box")
        : this.shadowRoot?.querySelector(".history-player");

    if (e.matches) {
      if (target && !this._isFullscreen && !this._pseudoFullscreen) {
        try {
          if (target.requestFullscreen) await target.requestFullscreen();
          else if (target.webkitRequestFullscreen) await target.webkitRequestFullscreen();
          else if (target.webkitEnterFullscreen) target.webkitEnterFullscreen();
          else this._pseudoFullscreen = true;
        } catch (err) {
          console.warn("Native fullscreen blocked by browser rules, applying CSS fallback", err);
          this._pseudoFullscreen = true;
        }
        this._wakeFullscreenControls();
      }
    } else {
      this._pseudoFullscreen = false;
      this._fsHistoryRailCollapsed = false;
      try {
        if (document.fullscreenElement || document.webkitFullscreenElement) {
          if (document.exitFullscreen) await document.exitFullscreen();
          else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
        } else if (target && target.webkitExitFullscreen) {
          target.webkitExitFullscreen();
        }
      } catch (err) {
        console.warn("Could not exit fullscreen:", err);
      }
    }
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this.config = config;
    if (this.hass && this.config.camera_entity) {
      this._discoverEntities();
    } else {
      this._entities = null;
    }
  }

  updated(changedProps) {
    super.updated(changedProps);
    if ((changedProps.has("config") || (!this._entities && changedProps.has("hass"))) && this.hass && this.config && this.config.camera_entity) {
      this._discoverEntities();
    }

    const camState = this._getActiveCameraState();
    const enteringLive = changedProps.has("_activeTab") && this._activeTab === "live";
    const isCompactWebrtc = !this.config.is_popup && this._shouldUseCompactWebrtc();

    if (camState && camState.state !== "unavailable" && this.config.is_popup && this._activeTab === "live") {
      const wrapper = this.shadowRoot?.getElementById("webrtc-wrapper-live");
      const activeSlot = this._activeWebrtcSlot ? this._webrtcSlots[this._activeWebrtcSlot] : null;
      const needsWebrtcSync =
        !Object.keys(this._webrtcSlots).length ||
        enteringLive ||
        changedProps.has("_activeLens") ||
        changedProps.has("_streamQuality") ||
        changedProps.has("_micEnabled") ||
        changedProps.has("config") ||
        (wrapper && activeSlot?.elem && !wrapper.contains(activeSlot.elem));

      if (needsWebrtcSync && wrapper) {
        this._syncWebrtc(camState, wrapper, {
          forceRemount: changedProps.has("_micEnabled"),
          isCompact: false,
        });
      } else if (wrapper) {
        Object.values(this._webrtcSlots).forEach((slot) => {
          if (slot.elem) {
            if (!wrapper.contains(slot.elem)) wrapper.appendChild(slot.elem);
            slot.elem.hass = this.hass;
          }
        });
      }
    } else if (camState && camState.state !== "unavailable" && isCompactWebrtc) {
      const wrapper = this.shadowRoot?.getElementById("webrtc-wrapper-compact");
      const activeSlot = this._activeWebrtcSlot ? this._webrtcSlots[this._activeWebrtcSlot] : null;
      const needsWebrtcSync =
        !Object.keys(this._webrtcSlots).length ||
        changedProps.has("_activeLens") ||
        changedProps.has("config") ||
        (wrapper && activeSlot?.elem && !wrapper.contains(activeSlot.elem));

      if (needsWebrtcSync && wrapper) {
        this._syncWebrtc(camState, wrapper, {
          forceRemount: false,
          isCompact: true,
        });
      } else if (wrapper) {
        Object.values(this._webrtcSlots).forEach((slot) => {
          if (slot.elem) {
            if (!wrapper.contains(slot.elem)) wrapper.appendChild(slot.elem);
            slot.elem.hass = this.hass;
          }
        });
      }
    } else {
      if (this.config.is_popup && this._activeTab !== "live" && this._micEnabled) {
        this._micEnabled = false;
      }
      if (Object.keys(this._webrtcSlots).length) {
        this._disconnectWebrtc();
      }
    }

    const enteringHistory = changedProps.has("_activeTab") && this._activeTab === "history";
    const leavingHistory = changedProps.has("_activeTab") && this._activeTab !== "history";

    if (leavingHistory) {
      this._destroyTimelineHls();
      this._destroyEventHls();
      this._loadingVod = false;
    }

    if (this.config.is_popup && this._activeTab === "history") {
      const stale = Date.now() - this._lastEventsFetch > 30000;
      if ((enteringHistory && (!this._events || stale)) || changedProps.has("_selectedDate")) {
        this._fetchEvents();
      }

      if (this._historyMode === "timeline") {
        this._destroyEventHls();
        if (this._events && (changedProps.has("_historyMode") || enteringHistory)) {
          const pre = Math.max(0, Number(this.config.clip_pre_capture ?? 5));
          const activeItem = this._selectedReview || this._selectedEvent;
          const initialTime =
            this._timelineCursorTime ||
            (activeItem ? Math.max(0, activeItem.start_time - pre) : null);
          this._setupTimelineVideo(initialTime);
        }
        if (!this._programmaticScroll && !this._isPointerDown && !this._isUserScrolling && !this._isSeeking) {
          this._syncTimelineScroll();
        }
        if (
          changedProps.has("_isFullscreen") ||
          changedProps.has("_pseudoFullscreen") ||
          changedProps.has("_fsHistoryRailCollapsed") ||
          changedProps.has("_historyMode") ||
          enteringHistory
        ) {
          this._syncTimelineScroll();
          requestAnimationFrame(() => this._syncTimelineScroll());
        }
      } else if (this._historyMode === "reviews") {
        this._destroyTimelineHls();
        if (this._selectedReview) {
          if (
            changedProps.has("_selectedReview") ||
            changedProps.has("_historyMode") ||
            enteringHistory ||
            this._currentEventVideoId !== this._selectedReview.id
          ) {
            this._setupReviewVideo(this._selectedReview);
          }
        } else {
          this._destroyEventHls();
          this._loadingVod = false;
        }
      } else {
        this._destroyTimelineHls();
        if (this._selectedEvent && this._selectedEvent.has_clip) {
          if (
            changedProps.has("_selectedEvent") ||
            changedProps.has("_historyMode") ||
            enteringHistory ||
            this._currentEventVideoId !== this._selectedEvent.id
          ) {
            this._setupEventVideo(this._selectedEvent);
          }
        } else {
          this._destroyEventHls();
          this._loadingVod = false;
        }
      }
    }
  }

  getCardSize() {
    return 4;
  }

  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto",
      min_rows: 2,
    };
  }

  _discoverEntities() {
    if (!this.hass || !this.config) return;
    const cameraEntity = this.config.camera_entity;

    let baseName = cameraEntity.split(".")[1] || "";
    let isFluent = baseName.includes("_fluent");
    let streamSuffix = isFluent ? "_fluent" : "_clear";

    let cleanBase = baseName
      .replace("_fluent_2", "")
      .replace("_fluent", "")
      .replace("_clear_2", "")
      .replace("_clear", "");

    const findEntity = (domain, suffixes) => {
      if (!Array.isArray(suffixes)) suffixes = [suffixes];
      for (const s of suffixes) {
        const id1 = s ? `${domain}.${cleanBase}_${s}` : `${domain}.${cleanBase}`;
        if (this.hass.states[id1]) return id1;

        const shortPrefix = cleanBase.split("_")[0];
        const id2 = s ? `${domain}.${shortPrefix}_${s}` : `${domain}.${shortPrefix}`;
        if (this.hass.states[id2]) return id2;
      }
      return null;
    };

    const getE = (domain, suffix) => findEntity(domain, suffix);
    const getButton = (suffix) => findEntity("button", suffix);

    let frigateBase = "";
    if (this.config.frigate_camera_entity) {
      frigateBase = this.config.frigate_camera_entity.split(".")[1];
    }

    const getFrigate = (domain, suffix) => {
      if (!frigateBase) return null;
      const id = `${domain}.${frigateBase}_${suffix}`;
      return this.hass.states[id] ? id : null;
    };

    this._entities = {
      camera_wide: `camera.${cleanBase}${streamSuffix}`,
      camera_zoom: `camera.${cleanBase}${streamSuffix}_2`,
      title: this.config.title || this.hass.states[cameraEntity]?.attributes?.friendly_name?.split(" ")[0] || "Camera",

      // Frigate Entities
      frigate_detect: getFrigate("switch", "detect"),
      frigate_motion: getFrigate("switch", "motion"),
      frigate_recordings: getFrigate("switch", "recordings"),
      frigate_snapshots: getFrigate("switch", "snapshots"),
      frigate_review_alerts: getFrigate("switch", "review_alerts"),
      frigate_review_detections: getFrigate("switch", "review_detections"),
      frigate_person: getFrigate("binary_sensor", "person_occupancy"),
      frigate_vehicle: getFrigate("binary_sensor", "car_occupancy"),
      frigate_animal: getFrigate("binary_sensor", "dog_occupancy") || getFrigate("binary_sensor", "cat_occupancy"),
      frigate_motion_sensor: getFrigate("binary_sensor", "motion"),
      frigate_last_face: getFrigate("sensor", "last_recognized_face"),

      motion: getE("binary_sensor", ["motion", "cell_motion"]),
      person: getE("binary_sensor", ["person", "person_detection"]),
      vehicle: getE("binary_sensor", ["vehicle", "vehicle_detection"]),
      animal: getE("binary_sensor", ["animal", "pet", "dog", "cat"]),
      sens_motion: getE("number", ["motion_sensitivity", "sensitivity"]),
      sens_person: getE("number", ["ai_person_sensitivity", "person_sensitivity"]),
      sens_vehicle: getE("number", ["ai_vehicle_sensitivity", "vehicle_sensitivity"]),
      sens_animal: getE("number", ["ai_animal_sensitivity", "animal_sensitivity", "pet_sensitivity"]),
      ptz_up: getButton(["ptz_up", "up"]),
      ptz_down: getButton(["ptz_down", "down"]),
      ptz_left: getButton(["ptz_left", "left"]),
      ptz_right: getButton(["ptz_right", "right"]),
      ptz_stop: getButton(["ptz_stop", "stop"]),
      ptz_calibrate: getButton(["ptz_calibrate", "calibrate_ptz", "calibrate"]),
      restart: getButton(["restart", "reboot"]),
      ptz_zoom: getE("number", ["zoom", "ptz_zoom"]),
      ptz_pan_pos: getE("sensor", "ptz_pan_position"),
      ptz_tilt_pos: getE("sensor", "ptz_tilt_position"),
      guard_go_to: getButton(["guard_go_to", "ptz_guard_go_to"]),
      guard_set: getButton(["guard_set_current_position", "ptz_guard_set"]),
      guard_return: getE("switch", ["guard_return", "ptz_guard_return"]),
      guard_time: getE("number", ["guard_return_time", "ptz_guard_return_time"]),
      auto_track: getE("switch", ["auto_tracking", "auto_track"]),
      auto_track_method: getE("select", ["auto_track_method", "auto_tracking_method"]),
      floodlight: findEntity("light", ["floodlight"]) || findEntity("switch", ["floodlight"]),
      floodlight_mode: getE("select", "floodlight_mode"),
      floodlight_event_mode: getE("select", "floodlight_event_mode"),
      siren: getE("siren", "siren"),
      siren_event: getE("switch", ["siren_on_event", "siren_mode"]),
      day_night_mode: getE("select", "day_night_mode"),
      day_night_state: getE("sensor", "day_night_state"),
      ir_lights: getE("switch", ["infrared_lights_in_night_mode", "ir_lights"]),
      record: getE("switch", ["record", "continuous_recording"]),
      record_audio: getE("switch", "record_audio"),
      push_notif: getE("switch", ["push_notifications", "push_notification"]),
      email_event: getE("switch", "email_on_event"),
      ftp_upload: getE("switch", ["ftp_upload", "ftp"]),
      volume: getE("number", "volume"),
      status_led: findEntity("light", "status_led") || findEntity("switch", "status_led"),
      firmware: findEntity("update", ["firmware", "firmware_update"]),
    };
  }

  _getFrigateCameraInfo(camState = null) {
    const frigateCamEntity = this.config?.frigate_camera_entity;
    let camName = "";
    if (frigateCamEntity) {
      camName = frigateCamEntity.split(".")[1] || "";
    } else if (camState?.entity_id) {
      camName = (camState.entity_id.split(".")[1] || "")
        .replace("_fluent_2", "")
        .replace("_fluent", "")
        .replace("_clear_2", "")
        .replace("_clear", "");
    } else if (this.config?.camera_entity) {
      camName = (this.config.camera_entity.split(".")[1] || "").split("_")[0];
    }
    return {
      camName,
      clientId: this.config?.frigate_client_id || "frigate",
    };
  }

  _getDateRange(dateStr = this._selectedDate) {
    const [year, month, day] = dateStr.split("-").map(Number);
    const startOfDay = Math.floor(new Date(year, month - 1, day, 0, 0, 0).getTime() / 1000);
    const endOfDay = Math.floor(new Date(year, month - 1, day, 23, 59, 59).getTime() / 1000);
    return { startOfDay, endOfDay };
  }

  _getDefaultTimelineTime(startOfDay) {
    const now = Math.floor(Date.now() / 1000);
    const d = new Date();
    const todayStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (this._selectedDate === todayStr) {
      return Math.max(startOfDay, now - 60);
    }
    return startOfDay + 43200;
  }

  _formatDuration(seconds) {
    const s = Math.max(0, Math.round(seconds || 0));
    if (s < 60) return `${s}s`;
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return rem > 0 ? `${mins}m ${rem}s` : `${mins}m`;
  }

  _getActiveCameraState() {
    if (!this.hass || !this.hass.states || !this._entities) return null;
    const activeEntity =
      this._activeLens === "zoom" &&
      this._entities.camera_zoom &&
      this.hass.states[this._entities.camera_zoom]
        ? this._entities.camera_zoom
        : this._entities.camera_wide;
    return activeEntity && this.hass.states[activeEntity] ? this.hass.states[activeEntity] : null;
  }

  _startStreamSwitchTimer() {
    if (this._switchLensTimer) clearTimeout(this._switchLensTimer);
    const timeout = this.config?.is_popup || this._shouldUseCompactWebrtc() ? 6000 : 1500;
    this._switchLensTimer = setTimeout(() => {
      this._switchingLens = false;
      if (
        this._desiredWebrtcSlot &&
        this._activeWebrtcSlot !== this._desiredWebrtcSlot &&
        this._webrtcSlots[this._desiredWebrtcSlot]
      ) {
        this._activateWebrtcSlot(this._desiredWebrtcSlot);
      }
    }, timeout);
  }

  _toggleLens() {
    if (this._micEnabled) {
      this._showToast("Stop microphone before switching lens");
      return;
    }
    if (this._switchingLens) return;
    const nextLens = this._activeLens === "wide" ? "zoom" : "wide";
    const instantReady = !!(
      this.config?.is_popup &&
      this._streamQuality === "sub" &&
      this._webrtcSlots[nextLens]?.ready
    );
    this._activeLens = nextLens;
    if (nextLens === "zoom") {
      this._streamQuality = "sub";
    }
    if (!instantReady) {
      this._switchingLens = true;
      this._startStreamSwitchTimer();
    }
  }

  _toggleStreamQuality(e) {
    if (e) e.stopPropagation();
    if (this._switchingLens || this._micEnabled) return;
    this._switchingLens = true;
    this._streamQuality = this._streamQuality === "main" ? "sub" : "main";
    if (this._streamQuality === "main") {
      this._activeLens = "wide";
    }
    this._startStreamSwitchTimer();
  }

  // --- PROGRAMMATIC WEBRTC STREAM POOL ---
  _shouldUseCompactWebrtc() {
    return !!(
      !this.config?.is_popup &&
      this.config?.frigate_camera_entity &&
      customElements.get("webrtc-camera")
    );
  }

  _getTargetWebrtcSlotKey(isCompact) {
    if (!isCompact && this._micEnabled) return "talk";
    if (!isCompact && this._streamQuality === "main") return "main";
    return this._activeLens === "zoom" ? "zoom" : "wide";
  }

  _buildWebrtcConfig(camState, slotKey, isCompact) {
    const { camName: frigateBase } = this._getFrigateCameraInfo(camState);
    let url;
    let mode = "webrtc";
    let media = isCompact ? "video" : "video,audio";
    let background = !isCompact;

    if (slotKey === "talk") {
      const talkSuffix = this.config.talk_stream_suffix ?? "_sub";
      url = `${frigateBase}${talkSuffix}`;
      media = "video,audio,microphone";
      background = true;
    } else if (slotKey === "main") {
      url = `${frigateBase}_main`;
      mode = "webrtc,mse";
    } else if (slotKey === "zoom") {
      url = `${frigateBase}_sub_2`;
    } else {
      url = `${frigateBase}_sub`;
    }

    return {
      type: "custom:webrtc-camera",
      url,
      mode,
      media,
      ui: false,
      background,
      muted: true,
    };
  }

  _syncWebrtc(camState, wrapper, { forceRemount = false, isCompact = false } = {}) {
    if (!camState || !wrapper) return;
    const targetKey = this._getTargetWebrtcSlotKey(isCompact);
    const hadTalk = !!this._webrtcSlots.talk;
    this._desiredWebrtcSlot = targetKey;

    // Two-way audio priority: isolate *_talk exclusively so Reolink's single ONVIF backchannel
    // slot is never contested by Wide/Zoom/Main, and tear down *_talk immediately when mic stops.
    if (targetKey === "talk" || (forceRemount && hadTalk)) {
      if (this._prewarmTimer) {
        clearTimeout(this._prewarmTimer);
        this._prewarmTimer = null;
      }
      Object.keys(this._webrtcSlots).forEach((k) => this._destroyWebrtcSlot(k));
    }

    // Keep existing slots mounted in the current wrapper and update hass.
    Object.values(this._webrtcSlots).forEach((slot) => {
      if (slot.elem) {
        if (!wrapper.contains(slot.elem)) wrapper.appendChild(slot.elem);
        if (customElements.get("webrtc-camera")) {
          slot.elem.hass = this.hass;
        }
      }
    });

    const targetConfig = this._buildWebrtcConfig(camState, targetKey, isCompact);
    const slot = this._ensureWebrtcSlot(targetKey, targetConfig, wrapper, forceRemount);

    if (slot.ready) {
      this._activateWebrtcSlot(targetKey, camState, wrapper, isCompact);
    } else if (!this._activeWebrtcSlot) {
      // Initial mount with no visible stream yet: display target slot immediately so first frame renders.
      slot.elem.classList.add("is-active");
      slot.elem.classList.remove("is-standby");
    } else if (this._activeWebrtcSlot !== targetKey) {
      // Seamless handoff: keep current active slot visible while standby negotiates underneath.
      slot.elem.classList.add("is-standby");
      slot.elem.classList.remove("is-active");
    }
  }

  _ensureWebrtcSlot(slotKey, newConfig, wrapper, forceRemount = false) {
    const configKey = JSON.stringify(newConfig);
    const existing = this._webrtcSlots[slotKey];
    if (existing && !forceRemount && existing.configKey === configKey) {
      if (wrapper && existing.elem && !wrapper.contains(existing.elem)) {
        wrapper.appendChild(existing.elem);
      }
      if (customElements.get("webrtc-camera") && existing.elem) {
        existing.elem.hass = this.hass;
      }
      return existing;
    }

    if (existing) {
      this._destroyWebrtcSlot(slotKey);
    }

    const elem = document.createElement("webrtc-camera");
    elem.className = "full-stream webrtc-stream compact-stream webrtc-slot is-standby";
    elem.style.width = "100%";
    elem.style.height = "100%";

    const slot = {
      key: slotKey,
      elem,
      config: newConfig,
      configKey,
      ready: false,
      video: null,
      observer: null,
      pollTimer: null,
      onPlaying: null,
      onVolume: null,
    };
    this._webrtcSlots[slotKey] = slot;

    const mount = () => {
      if (this._webrtcSlots[slotKey] !== slot) return;
      elem.setConfig(newConfig);
      elem.hass = this.hass;
      if (wrapper && !wrapper.contains(elem)) {
        wrapper.appendChild(elem);
      }
      this._watchSlotVideo(slotKey);
    };

    if (customElements.get("webrtc-camera")) {
      mount();
    } else {
      customElements.whenDefined("webrtc-camera").then(mount);
    }

    return slot;
  }

  _watchSlotVideo(slotKey) {
    const slot = this._webrtcSlots[slotKey];
    if (!slot || !slot.elem) return;

    const bindVideo = (video) => {
      if (this._webrtcSlots[slotKey] !== slot || !video) return;
      if (slot.observer) {
        try {
          slot.observer.disconnect();
        } catch (e) {}
        slot.observer = null;
      }
      if (slot.pollTimer) {
        clearInterval(slot.pollTimer);
        slot.pollTimer = null;
      }
      slot.video = video;

      const enforceMute = () => {
        if (
          this._activeWebrtcSlot !== slotKey ||
          this._micEnabled ||
          this._isMuted ||
          !this.config?.is_popup
        ) {
          if (!video.muted) video.muted = true;
        }
      };

      slot.onPlaying = () => this._onSlotReady(slotKey);
      slot.onVolume = enforceMute;

      enforceMute();
      video.addEventListener("playing", slot.onPlaying);
      video.addEventListener("loadeddata", slot.onPlaying);
      video.addEventListener("volumechange", slot.onVolume);

      if (video.currentTime > 0 && !video.paused && !video.ended && video.readyState >= 2) {
        this._onSlotReady(slotKey);
      }
    };

    const existingVideo = this._findVideoInElement(slot.elem);
    if (existingVideo) {
      bindVideo(existingVideo);
      return;
    }

    const checkForVideo = () => {
      if (this._webrtcSlots[slotKey] !== slot) return false;
      const found = this._findVideoInElement(slot.elem);
      if (found) {
        bindVideo(found);
        return true;
      }
      return false;
    };

    if (typeof MutationObserver !== "undefined") {
      const obs = new MutationObserver(() => checkForVideo());
      try {
        obs.observe(slot.elem, { childList: true, subtree: true });
        if (slot.elem.shadowRoot) {
          obs.observe(slot.elem.shadowRoot, { childList: true, subtree: true });
        }
      } catch (e) {}
      slot.observer = obs;
    }

    let tries = 0;
    slot.pollTimer = setInterval(() => {
      tries++;
      if (checkForVideo() || tries >= 40) {
        if (slot.pollTimer) {
          clearInterval(slot.pollTimer);
          slot.pollTimer = null;
        }
        if (slot.observer) {
          try {
            slot.observer.disconnect();
          } catch (e) {}
          slot.observer = null;
        }
      }
    }, 150);
  }

  _onSlotReady(slotKey) {
    const slot = this._webrtcSlots[slotKey];
    if (!slot) return;
    slot.ready = true;

    const video = slot.video || this._findVideoInElement(slot.elem);
    if (video && (this._activeWebrtcSlot !== slotKey || this._micEnabled || this._isMuted || !this.config?.is_popup)) {
      video.muted = true;
    }

    if (this._desiredWebrtcSlot === slotKey && this._activeWebrtcSlot !== slotKey) {
      this._activateWebrtcSlot(slotKey);
    } else if (this._desiredWebrtcSlot === slotKey && this._switchingLens) {
      if (this._switchLensTimer) {
        clearTimeout(this._switchLensTimer);
        this._switchLensTimer = null;
      }
      this._switchingLens = false;
    }
  }

  _activateWebrtcSlot(slotKey, camState = null, wrapper = null, isCompact = !this.config?.is_popup) {
    const targetSlot = this._webrtcSlots[slotKey];
    if (!targetSlot) return;

    this._activeWebrtcSlot = slotKey;

    Object.entries(this._webrtcSlots).forEach(([k, slot]) => {
      if (!slot.elem) return;
      if (k === slotKey) {
        slot.elem.classList.add("is-active");
        slot.elem.classList.remove("is-standby");
      } else {
        slot.elem.classList.add("is-standby");
        slot.elem.classList.remove("is-active");
        const v = slot.video || this._findVideoInElement(slot.elem);
        if (v && !v.muted) v.muted = true;
      }
    });

    this._cachedVideo = targetSlot.video || this._findVideoInElement(targetSlot.elem);

    if (this._switchLensTimer) {
      clearTimeout(this._switchLensTimer);
      this._switchLensTimer = null;
    }
    this._switchingLens = false;

    if (!isCompact) {
      if (this._unmuteTimer) {
        clearTimeout(this._unmuteTimer);
        this._unmuteTimer = null;
      }
      if (this._micEnabled || this._isMuted) {
        if (this._cachedVideo) this._cachedVideo.muted = true;
      } else {
        this._forceUnmute();
        this._unmuteTimer = setTimeout(() => this._forceUnmute(), 300);
      }
    } else if (this._cachedVideo) {
      this._cachedVideo.muted = true;
    }

    if (isCompact) {
      Object.keys(this._webrtcSlots).forEach((k) => {
        if (k !== slotKey) this._destroyWebrtcSlot(k);
      });
    } else if (slotKey === "talk" || slotKey === "main") {
      Object.keys(this._webrtcSlots).forEach((k) => {
        if (k !== slotKey) this._destroyWebrtcSlot(k);
      });
    } else {
      if (this._webrtcSlots.main) this._destroyWebrtcSlot("main");
      if (this._webrtcSlots.talk) this._destroyWebrtcSlot("talk");
      this._scheduleStandbyPrewarm(
        camState || this._getActiveCameraState(),
        wrapper || this.shadowRoot?.getElementById("webrtc-wrapper-live")
      );
    }
  }

  _scheduleStandbyPrewarm(camState, wrapper) {
    if (this._prewarmTimer) {
      clearTimeout(this._prewarmTimer);
      this._prewarmTimer = null;
    }
    if (
      !this.config?.is_popup ||
      this._activeTab !== "live" ||
      this._micEnabled ||
      this._streamQuality !== "sub" ||
      !camState ||
      !wrapper ||
      !this.hass?.states?.[this._entities?.camera_zoom]
    ) {
      return;
    }

    const standbyKey = this._activeLens === "wide" ? "zoom" : "wide";
    const standbyConfig = this._buildWebrtcConfig(camState, standbyKey, false);
    const existing = this._webrtcSlots[standbyKey];
    if (existing && existing.configKey === JSON.stringify(standbyConfig)) {
      return;
    }

    this._prewarmTimer = setTimeout(() => {
      this._prewarmTimer = null;
      if (
        !this.isConnected ||
        !this.config?.is_popup ||
        this._activeTab !== "live" ||
        this._micEnabled ||
        this._streamQuality !== "sub"
      ) {
        return;
      }
      const liveWrapper = this.shadowRoot?.getElementById("webrtc-wrapper-live");
      const liveCam = this._getActiveCameraState();
      if (!liveWrapper || !liveCam) return;
      const cfg = this._buildWebrtcConfig(liveCam, standbyKey, false);
      this._ensureWebrtcSlot(standbyKey, cfg, liveWrapper, false);
    }, 350);
  }

  // --- ACTIONS ---
  _call(domain, service, data) {
    this.hass.callService(domain, service, data);
  }
  _toggleSwitch(entity_id, currentState) {
    if (!entity_id) return;
    const domain = entity_id.split(".")[0];
    this._call(domain, currentState === "on" ? "turn_off" : "turn_on", {
      entity_id,
    });
  }
  _trigger(entity_id) {
    if (entity_id) this._call("button", "press", { entity_id });
  }
  _setNum(entity_id, value) {
    if (entity_id)
      this._call("number", "set_value", { entity_id, value: Number(value) });
  }
  _commitSlider(key, entity_id) {
    const val = this._sliderVals[key];
    if (val === undefined) return;
    this._setNum(entity_id, val);
    if (this._sliderClearTimers[key]) clearTimeout(this._sliderClearTimers[key]);
    this._sliderClearTimers[key] = setTimeout(() => {
      const next = { ...this._sliderVals };
      delete next[key];
      this._sliderVals = next;
      delete this._sliderClearTimers[key];
    }, 500);
  }
  _setSelect(entity_id, option) {
    if (entity_id) this._call("select", "select_option", { entity_id, option });
  }
  _toggleSiren() {
    if (this._entities.siren) {
      const state = this.hass.states[this._entities.siren].state;
      this._call("siren", state === "on" ? "turn_off" : "turn_on", {
        entity_id: this._entities.siren,
      });
    }
  }

  _startPtz(e, entity_id) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
      if (e.currentTarget && e.currentTarget.setPointerCapture && e.pointerId !== undefined) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
          this._capturedPointerId = e.pointerId;
          this._capturedTarget = e.currentTarget;
        } catch (err) {}
      }
    }
    this._ptzActive = true;
    this._wakeFullscreenControls();
    this._trigger(entity_id);
  }

  _stopPtz(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
      if (e.currentTarget && e.currentTarget.releasePointerCapture && e.pointerId !== undefined) {
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch (err) {}
      }
    }
    if (this._capturedTarget && this._capturedPointerId !== undefined) {
      try {
        if (this._capturedTarget.hasPointerCapture(this._capturedPointerId)) {
          this._capturedTarget.releasePointerCapture(this._capturedPointerId);
        }
      } catch (err) {}
      this._capturedPointerId = undefined;
      this._capturedTarget = null;
    }
    if (!this._ptzActive) return;
    this._ptzActive = false;
    this._wakeFullscreenControls();
    if (this._entities && this._entities.ptz_stop) {
      this._trigger(this._entities.ptz_stop);
    }
  }

  _showToast(msg) {
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastMsg = msg;
    this._toastTimer = setTimeout(() => {
      this._toastMsg = null;
      this._toastTimer = null;
    }, 3200);
  }

  _handleSafeAction(btnId, entityId) {
    const currentState = this._btnStates[btnId] || 'idle';
    if (this._safeActionTimers[btnId]) {
      clearTimeout(this._safeActionTimers[btnId]);
    }
    if (currentState === 'idle') {
      this._btnStates = { ...this._btnStates, [btnId]: 'confirm' };
      this._safeActionTimers[btnId] = setTimeout(() => {
        if (this._btnStates[btnId] === 'confirm') {
          this._btnStates = { ...this._btnStates, [btnId]: 'idle' };
        }
      }, 3000);
    } else if (currentState === 'confirm') {
      this._trigger(entityId);
      this._btnStates = { ...this._btnStates, [btnId]: 'success' };
      this._safeActionTimers[btnId] = setTimeout(() => {
        this._btnStates = { ...this._btnStates, [btnId]: 'idle' };
      }, 2500);
    }
  }

  // --- FRIGATE HISTORY & VOD HELPERS ---
  _parseWsPayload(raw, nestedKey = null) {
    let parsed = raw;
    if (typeof parsed === "string") {
      try { parsed = JSON.parse(parsed); } catch (e) { return null; }
    }
    if (nestedKey && parsed && typeof parsed === "object" && !Array.isArray(parsed) && parsed[nestedKey] !== undefined) {
      parsed = parsed[nestedKey];
      if (typeof parsed === "string") {
        try { parsed = JSON.parse(parsed); } catch (e) { return null; }
      }
    }
    return parsed;
  }

  _mergeRecordingSpans(segments) {
    if (!Array.isArray(segments) || segments.length === 0) return [];
    const sorted = segments
      .filter((s) => Number.isFinite(Number(s.start_time)) && Number.isFinite(Number(s.end_time)))
      .map((s) => ({ start: Number(s.start_time), end: Number(s.end_time) }))
      .sort((a, b) => a.start - b.start);
    if (sorted.length === 0) return [];
    const merged = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      const prev = merged[merged.length - 1];
      const cur = sorted[i];
      if (cur.start <= prev.end + 15) {
        prev.end = Math.max(prev.end, cur.end);
      } else {
        merged.push(cur);
      }
    }
    return merged;
  }

  _getTodayDateStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  _shiftSelectedDate(deltaDays) {
    const [y, m, d] = this._selectedDate.split("-").map(Number);
    const dt = new Date(y, m - 1, d + deltaDays);
    const nextStr = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    if (nextStr > this._getTodayDateStr()) return;
    this._eventFilter = "all";
    this._zoneOnlyFilter = false;
    this._retainedOnlyFilter = false;
    this._reviewSeverityFilter = "all";
    this._timelineCursorTime = null;
    this._loadedVodStart = null;
    this._loadedVodEnd = null;
    this._selectedDate = nextStr;
  }

  _getFilteredEvents(eventsList = this._events) {
    if (!Array.isArray(eventsList)) return [];
    return eventsList.filter((ev) => {
      if (this._eventFilter !== "all" && ev.label !== this._eventFilter) return false;
      if (this._zoneOnlyFilter && (!Array.isArray(ev.zones) || ev.zones.length === 0)) return false;
      if (this._retainedOnlyFilter && !ev.retain_indefinitely) return false;
      return true;
    });
  }

  _getFilteredReviews(reviewsList = this._reviews) {
    if (!Array.isArray(reviewsList)) return [];
    return reviewsList.filter((rev) => {
      if (this._reviewSeverityFilter === "alert" && rev.severity !== "alert") return false;
      if (this._reviewSeverityFilter === "detection" && rev.severity !== "detection") return false;
      if (this._reviewSeverityFilter === "unreviewed" && rev.has_been_reviewed) return false;
      if (this._eventFilter !== "all") {
        const objs = Array.isArray(rev.data?.objects) ? rev.data.objects : [];
        if (!objs.includes(this._eventFilter)) return false;
      }
      return true;
    });
  }

  _setEventFilter(label) {
    this._eventFilter = label;
    if (this._historyMode === "reviews") {
      const filtered = this._getFilteredReviews();
      if (!filtered.some((r) => r.id === this._selectedReview?.id)) {
        this._selectedReview = filtered[0] || null;
        this._timelineCursorTime = null;
      }
    } else {
      const filtered = this._getFilteredEvents();
      if (!filtered.some((ev) => ev.id === this._selectedEvent?.id)) {
        this._selectedEvent = filtered[0] || null;
        this._timelineCursorTime = null;
      }
    }
  }

  _setReviewSeverityFilter(mode) {
    this._reviewSeverityFilter = mode;
    const filtered = this._getFilteredReviews();
    if (!filtered.some((r) => r.id === this._selectedReview?.id)) {
      this._selectedReview = filtered[0] || null;
      this._timelineCursorTime = null;
    }
  }

  _toggleZoneFilter() {
    this._zoneOnlyFilter = !this._zoneOnlyFilter;
    const filtered = this._getFilteredEvents();
    if (!filtered.some((ev) => ev.id === this._selectedEvent?.id)) {
      this._selectedEvent = filtered[0] || null;
      this._timelineCursorTime = null;
    }
  }

  _toggleRetainedFilter() {
    this._retainedOnlyFilter = !this._retainedOnlyFilter;
    const filtered = this._getFilteredEvents();
    if (!filtered.some((ev) => ev.id === this._selectedEvent?.id)) {
      this._selectedEvent = filtered[0] || null;
      this._timelineCursorTime = null;
    }
  }

  _cyclePlaybackRate() {
    const rates = [1, 2, 4, 0.5];
    const idx = rates.indexOf(this._playbackRate);
    this._playbackRate = rates[(idx + 1) % rates.length];
    const videoEl = this.shadowRoot?.querySelector(
      this._historyMode === "timeline" ? "#history-video-timeline" : "#history-video-event"
    );
    if (videoEl) {
      videoEl.playbackRate = this._playbackRate;
    }
  }

  _stepHistoryItem(delta) {
    if (this._historyMode === "reviews") {
      const list = this._getFilteredReviews();
      if (!list.length) return;
      const idx = list.findIndex((r) => r.id === this._selectedReview?.id);
      const nextIdx = idx === -1 ? 0 : idx + delta;
      if (nextIdx >= 0 && nextIdx < list.length) {
        this._selectedReview = list[nextIdx];
        this._timelineCursorTime = null;
      }
    } else if (this._historyMode === "events") {
      const list = this._getFilteredEvents();
      if (!list.length) return;
      const idx = list.findIndex((e) => e.id === this._selectedEvent?.id);
      const nextIdx = idx === -1 ? 0 : idx + delta;
      if (nextIdx >= 0 && nextIdx < list.length) {
        this._selectedEvent = list[nextIdx];
        this._timelineCursorTime = null;
      }
    }
  }

  async _toggleReviewViewed(rev) {
    if (!this.hass || !rev) return;
    const { clientId } = this._getFrigateCameraInfo();
    const targetViewed = !rev.has_been_reviewed;
    const updateLocal = (val) => {
      this._reviews = (this._reviews || []).map((r) =>
        r.id === rev.id ? { ...r, has_been_reviewed: val } : r
      );
      if (this._selectedReview?.id === rev.id) {
        this._selectedReview = { ...this._selectedReview, has_been_reviewed: val };
      }
    };
    updateLocal(targetViewed);
    try {
      await this.hass.connection.sendMessagePromise({
        type: "frigate/reviews/viewed",
        instance_id: clientId,
        ids: [rev.id],
        viewed: targetViewed,
      });
      this._showToast(targetViewed ? "Marked as reviewed" : "Marked as unreviewed");
    } catch (e) {
      updateLocal(!targetViewed);
      this._showToast("Could not update review status");
    }
  }

  async _toggleEventRetain(eventId, currentRetained) {
    if (!this.hass || !eventId) return;
    const { clientId } = this._getFrigateCameraInfo();
    const targetRetain = !currentRetained;
    const updateLocal = (val) => {
      this._events = (this._events || []).map((ev) =>
        ev.id === eventId ? { ...ev, retain_indefinitely: val } : ev
      );
      if (this._selectedEvent?.id === eventId) {
        this._selectedEvent = { ...this._selectedEvent, retain_indefinitely: val };
      }
    };
    updateLocal(targetRetain);
    try {
      await this.hass.connection.sendMessagePromise({
        type: "frigate/event/retain",
        instance_id: clientId,
        event_id: eventId,
        retain: targetRetain,
      });
      this._showToast(targetRetain ? "Clip saved indefinitely" : "Removed clip retention");
    } catch (e) {
      updateLocal(!targetRetain);
      this._showToast("Could not update clip retention");
    }
  }

  async _signFrigateUrl(rawUrl) {
    try {
      const signRes = await this.hass.connection.sendMessagePromise({
        type: "auth/sign_path",
        path: rawUrl,
        expires: 86400,
      });
      if (signRes && signRes.path) return signRes.path;
    } catch (e) {
      try {
        const signRes2 = await this.hass.connection.sendMessagePromise({
          type: "frigate/sign_url",
          path: rawUrl,
          expires: 86400,
        });
        if (signRes2 && signRes2.path) return signRes2.path;
      } catch (e2) {}
    }
    return rawUrl;
  }

  async _loadHls() {
    if (!this._hlsPromise) {
      this._hlsPromise = import("https://cdn.jsdelivr.net/npm/hls.js@1.5.20/dist/hls.mjs")
        .then((mod) => mod.default || mod)
        .catch((err) => {
          this._hlsPromise = null;
          throw err;
        });
    }
    return this._hlsPromise;
  }

  async _fetchEvents(manualRefresh = false) {
    if (!this.hass) return;
    if (this._fetchingEvents) return;
    this._fetchingEvents = true;

    try {
      const { camName, clientId } = this._getFrigateCameraInfo();
      const { startOfDay, endOfDay } = this._getDateRange();
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

      const requests = [
        this.hass.connection.sendMessagePromise({
          type: "frigate/events/get",
          instance_id: clientId,
          cameras: camName ? [camName] : undefined,
          limit: 2000,
          after: startOfDay,
          before: endOfDay,
        }),
        this.hass.connection.sendMessagePromise({
          type: "frigate/reviews/get",
          instance_id: clientId,
          cameras: camName ? [camName] : undefined,
          limit: 500,
          after: startOfDay,
          before: endOfDay,
        }),
        camName
          ? this.hass.connection.sendMessagePromise({
              type: "frigate/recordings/get",
              instance_id: clientId,
              camera: camName,
              after: startOfDay,
              before: endOfDay,
            })
          : Promise.resolve([]),
        camName && (!this._recordingsSummary || manualRefresh)
          ? this.hass.connection.sendMessagePromise({
              type: "frigate/recordings/summary",
              instance_id: clientId,
              camera: camName,
              timezone: tz,
            })
          : Promise.resolve(null),
      ];

      const [eventsRes, reviewsRes, recordingsRes, summaryRes] = await Promise.allSettled(requests);

      if (eventsRes.status === "fulfilled") {
        const parsedEvents = this._parseWsPayload(eventsRes.value, "events");
        if (Array.isArray(parsedEvents)) {
          const filteredEvents = camName ? parsedEvents.filter((ev) => ev.camera === camName) : parsedEvents;
          filteredEvents.sort((a, b) => b.start_time - a.start_time);
          this._events = filteredEvents;
          const visibleEv = this._getFilteredEvents(filteredEvents);
          const keepEv = visibleEv.find((ev) => ev.id === this._selectedEvent?.id);
          this._selectedEvent = keepEv || visibleEv[0] || filteredEvents[0] || null;
        } else {
          this._events = [];
          this._selectedEvent = null;
        }
      } else {
        throw eventsRes.reason || new Error("Failed to fetch events from Frigate WS");
      }

      if (reviewsRes.status === "fulfilled") {
        const parsedReviews = this._parseWsPayload(reviewsRes.value, "reviews");
        if (Array.isArray(parsedReviews)) {
          this._reviewsSupported = true;
          const filteredReviews = camName ? parsedReviews.filter((r) => r.camera === camName) : parsedReviews;
          filteredReviews.sort((a, b) => b.start_time - a.start_time);
          this._reviews = filteredReviews;
          const visibleRev = this._getFilteredReviews(filteredReviews);
          const keepRev = visibleRev.find((r) => r.id === this._selectedReview?.id);
          this._selectedReview = keepRev || visibleRev[0] || filteredReviews[0] || null;
        } else {
          this._reviews = [];
          this._selectedReview = null;
        }
      } else {
        if (reviewsRes.reason?.code === "unknown_command") {
          this._reviewsSupported = false;
        }
        this._reviews = [];
        this._selectedReview = null;
      }

      if (recordingsRes.status === "fulfilled") {
        const parsedRecs = this._parseWsPayload(recordingsRes.value);
        this._dayRecordings = this._mergeRecordingSpans(parsedRecs);
      } else {
        this._dayRecordings = [];
      }

      if (summaryRes.status === "fulfilled" && summaryRes.value !== null) {
        const parsedSum = this._parseWsPayload(summaryRes.value);
        if (Array.isArray(parsedSum)) {
          const map = {};
          for (const d of parsedSum) {
            if (d?.day) map[d.day] = d;
          }
          this._recordingsSummary = map;
        }
      }

      this._lastEventsFetch = Date.now();

      if (this._historyMode === "reviews" && (!this._reviewsSupported || this._reviews.length === 0)) {
        if (this._events.length > 0) {
          this._historyMode = "events";
        } else {
          this._historyMode = "timeline";
        }
      } else if (this._historyMode === "events" && this._events.length === 0) {
        this._historyMode = "timeline";
      } else if (this._historyMode === "timeline" && !this._loadedVodStart) {
        this._setupTimelineVideo(this._timelineCursorTime);
      }

      if (manualRefresh) {
        const count = this._historyMode === "reviews" ? this._reviews.length : this._events.length;
        const unit = this._historyMode === "reviews" ? "review" : "event";
        this._showToast(`Loaded ${count} ${unit}${count === 1 ? "" : "s"}`);
      }
    } catch (e) {
      console.error("[Camera Card Debug] WebSocket fetch failed:", e);
      this._events = [];
      this._reviews = [];
      this._selectedEvent = null;
      this._selectedReview = null;
      this._dayRecordings = [];
      this._historyMode = "timeline";
      this._showToast("Failed to fetch events from Frigate.");
    } finally {
      this._fetchingEvents = false;
    }
  }

  // --- RENDERING MAIN ---
  _openPopup() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        const ctx = CameraDashboardCard._sharedAudioCtx || (CameraDashboardCard._sharedAudioCtx = new AudioContext());
        ctx.resume();
      }
    } catch (e) {
      console.log("[Camera Card] AudioContext unlock failed", e);
    }

    const actionEvent = new Event("hass-action", { bubbles: true, composed: true });
    actionEvent.detail = {
      config: {
        tap_action: {
          action: "fire-dom-event",
          browser_mod: {
            service: "browser_mod.popup",
            data: {
              title: this._entities?.title || "Camera",
              size: "wide",
              adaptive: true,
              content: {
                ...this.config,
                type: "custom:passable-camera-card",
                is_popup: true
              }
            }
          }
        }
      },
      action: "tap"
    };
    this.dispatchEvent(actionEvent);
  }

  render() {
    if (!this.config || !this.config.camera_entity) {
      return html`
        <ha-card style="padding: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 200px; box-sizing: border-box; text-align: center;">
          <ha-icon icon="mdi:cctv" style="color: var(--primary-color, #03a9f4); --mdc-icon-size: 48px; margin-bottom: 12px;"></ha-icon>
          <div style="font-size: 16px; font-weight: 600; color: var(--primary-text-color);">Passable Camera Card</div>
          <div style="font-size: 13px; color: var(--secondary-text-color); margin-top: 6px;">Please select a primary camera entity to begin.</div>
        </ha-card>
      `;
    }

    if (!this.hass) {
      return html`
        <ha-card style="padding: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 200px; box-sizing: border-box; text-align: center;">
          <ha-icon icon="mdi:cctv" style="color: var(--primary-color, #03a9f4); --mdc-icon-size: 48px; margin-bottom: 12px;"></ha-icon>
          <div style="font-size: 16px; font-weight: 600; color: var(--primary-text-color);">Passable Camera Card</div>
        </ha-card>
      `;
    }

    if (!this._entities && this.config.camera_entity) {
      this._discoverEntities();
    }

    if (!this._entities) {
      return html`
        <ha-card style="padding: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 200px; box-sizing: border-box; text-align: center;">
          <div style="font-size: 14px; color: var(--secondary-text-color);">Loading camera configuration...</div>
        </ha-card>
      `;
    }

    const camState = this._getActiveCameraState();
    const hasTelephoto = !!this.hass.states[this._entities.camera_zoom];

    if (this.config.is_popup) {
      return this._renderBottomSheetContent();
    }

    return html`
      <ha-card class="compact-view" @click=${this._openPopup}>
        ${!camState || camState.state === "unavailable"
          ? html`<div class="offline-placeholder">No Feed Available</div>`
          : this._shouldUseCompactWebrtc()
            ? html`<div id="webrtc-wrapper-compact" class="webrtc-wrapper"></div>`
            : html`<ha-camera-stream class="compact-stream" .hass=${this.hass} .stateObj=${camState} muted></ha-camera-stream>`
        }

        ${this._switchingLens && camState && camState.state !== "unavailable" ? html`
          <div class="stream-switching-overlay">
            <ha-circular-progress active size="small"></ha-circular-progress>
            <span>Connecting ${this._activeLens === "zoom" ? "Zoom" : "Wide"} Lens...</span>
          </div>
        ` : ''}

        <div class="compact-overlay">
          <div class="compact-header">
            <span class="compact-title">${this._entities.title}</span>
            <div class="compact-badges">
              ${this._renderDetectionBadge("person", Icons.User, "#3b82f6", true)}
              ${this._renderDetectionBadge("vehicle", Icons.Car, "#f59e0b", true)}
              ${this._renderDetectionBadge("animal", Icons.Dog, "#10b981", true)}
              ${this._renderDetectionBadge("motion", Icons.Activity, "#ef4444", true)}
            </div>
          </div>
          <div class="compact-footer">
            <div class="compact-status">
              <span class="status-dot ${!camState || camState.state === "unavailable" ? "offline" : ""}"></span>
              ${!camState || camState.state === "unavailable" ? "Offline" : "Live"}
            </div>
            ${hasTelephoto
              ? html`
                  <button class="lens-toggle ${this._switchingLens ? 'disabled' : ''}" ?disabled=${this._switchingLens} @click=${(e) => { e.stopPropagation(); this._toggleLens(); }}>
                    <ha-icon icon="${this._activeLens === "wide" ? "mdi:magnify-plus-outline" : "mdi:magnify-minus-outline"}" style="--mdc-icon-size: 16px; margin-right: 4px;"></ha-icon>
                    ${this._activeLens === "wide" ? "Wide" : "Zoom"}
                  </button>
                `
              : ""}
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderBottomSheetContent() {
    const camState = this._getActiveCameraState();
    const isOffline = !camState || camState.state === "unavailable";
    const lastFaceEnt = this._entities.frigate_last_face ? this.hass.states[this._entities.frigate_last_face] : null;
    const lastFace =
      lastFaceEnt &&
      lastFaceEnt.state &&
      !["none", "unknown", "unavailable"].includes(String(lastFaceEnt.state).toLowerCase())
        ? lastFaceEnt.state
        : null;

    return html`
      <div class="sheet-content ${this._pseudoFullscreen ? 'pseudo-fs-parent' : ''}">
        <div class="toast ${this._toastMsg ? "show" : ""}">
          <ha-icon icon="mdi:check-circle" style="--mdc-icon-size: 18px;"></ha-icon>
          ${this._toastMsg}
        </div>

        <div class="sheet-container">
          <div class="header">
            <div class="header-left">
              <div class="popup-status-row">
                <span class="status-dot ${isOffline ? "offline" : ""}"></span>
                <span class="popup-status-text">${isOffline ? "Offline" : "Connected & Streaming"}</span>
                ${lastFace ? html`<span class="face-pill">${Icons.User}<span>${lastFace}</span></span>` : ""}
              </div>
            </div>
            <div class="header-right" style="display: flex; gap: 6px;">
              ${this._renderDetectionBadge("person", Icons.User, "var(--primary-color)")}
              ${this._renderDetectionBadge("vehicle", Icons.Car, "var(--warning-color)")}
              ${this._renderDetectionBadge("animal", Icons.Dog, "var(--success-color)")}
              ${this._renderDetectionBadge("motion", Icons.Activity, "#ef4444")}
            </div>
          </div>

          <div class="nav">
            ${this._renderNavBtn("live", Icons.Video, "Live View")}
            ${this._renderNavBtn("history", Icons.History, "History")}
            ${this._renderNavBtn("detection", Icons.Target, "Detection")}
            ${this._renderNavBtn("settings", Icons.Settings, "Device")}
          </div>

          <div class="content-area">
            ${this._activeTab === "live" ? this._renderLiveTab() : ""}
            ${this._activeTab === "history" ? this._renderHistoryTab() : ""}
            ${this._activeTab === "detection" ? this._renderDetectionTab() : ""}
            ${this._activeTab === "settings" ? this._renderSettingsTab() : ""}
          </div>
        </div>
      </div>
    `;
  }

  _renderNavBtn(id, icon, label) {
    const active = this._activeTab === id;
    return html`
      <button
        class="nav-btn ${active ? "active" : ""}"
        @click=${() => {
          if (id !== "live" && this._micEnabled) this._micEnabled = false;
          this._activeTab = id;
        }}
      >
        <ha-ripple></ha-ripple>
        ${icon}
        <span class="nav-btn-text ${active ? "active" : ""}">${label}</span>
      </button>
    `;
  }

  _renderDetectionBadge(type, icon, activeColor, isOverlay = false) {
    const frigateMap = {
      person: this._entities.frigate_person,
      vehicle: this._entities.frigate_vehicle,
      animal: this._entities.frigate_animal,
      motion: this._entities.frigate_motion_sensor,
    };
    let entId = this._entities[type];
    if (this.config?.use_frigate_badges && frigateMap[type]) {
      const fState = this.hass.states[frigateMap[type]];
      if (fState && fState.state !== "unavailable") {
        entId = frigateMap[type];
      }
    }
    if (!entId || !this.hass.states[entId]) return "";
    const isActive = this.hass.states[entId].state === "on";

    if (isOverlay) {
      if (!isActive) return "";
      return html`<div class="overlay-badge" style="color: ${activeColor};">${icon}</div>`;
    }

    return html`
      <div class="status-chip ${isActive ? "active" : ""}" style="${isActive ? `background: ${activeColor}20; color: ${activeColor}; border-color: ${activeColor};` : ""}">
        ${icon}
      </div>
    `;
  }

  _renderDpad(prefix = "dpad") {
    return html`
      <div class="${prefix}-container">
        <button class="${prefix}-btn ${prefix}-up" @pointerdown=${(e) => this._startPtz(e, this._entities.ptz_up)} @pointerup=${(e) => this._stopPtz(e)} @pointercancel=${(e) => this._stopPtz(e)}><ha-ripple></ha-ripple>${Icons.ChevronUp}</button>
        <button class="${prefix}-btn ${prefix}-left" @pointerdown=${(e) => this._startPtz(e, this._entities.ptz_left)} @pointerup=${(e) => this._stopPtz(e)} @pointercancel=${(e) => this._stopPtz(e)}><ha-ripple></ha-ripple>${Icons.ChevronLeft}</button>
        <button class="${prefix}-btn ${prefix}-right" @pointerdown=${(e) => this._startPtz(e, this._entities.ptz_right)} @pointerup=${(e) => this._stopPtz(e)} @pointercancel=${(e) => this._stopPtz(e)}><ha-ripple></ha-ripple>${Icons.ChevronRight}</button>
        <button class="${prefix}-btn ${prefix}-down" @pointerdown=${(e) => this._startPtz(e, this._entities.ptz_down)} @pointerup=${(e) => this._stopPtz(e)} @pointercancel=${(e) => this._stopPtz(e)}><ha-ripple></ha-ripple>${Icons.ChevronDown}</button>
      </div>
    `;
  }

  _renderZoomSlider(zoomEnt, isFullscreen = false) {
    const val = this._sliderVals["zoom"] !== undefined ? this._sliderVals["zoom"] : zoomEnt.state;
    return html`
      <input
        type="range"
        class="vertical-slider"
        min="${zoomEnt.attributes.min || 0}"
        max="${zoomEnt.attributes.max || 100}"
        step="${zoomEnt.attributes.step || 1}"
        .value=${val}
        @touchstart=${(e) => e.stopPropagation()}
        @touchmove=${(e) => e.stopPropagation()}
        @pointerdown=${isFullscreen ? () => { this._ptzActive = true; this._wakeFullscreenControls(); } : null}
        @pointerup=${isFullscreen ? () => { this._ptzActive = false; this._wakeFullscreenControls(); } : null}
        @pointercancel=${isFullscreen ? () => { this._ptzActive = false; this._wakeFullscreenControls(); } : null}
        @input=${(e) => {
          this._sliderVals["zoom"] = e.target.value;
          if (isFullscreen) this._wakeFullscreenControls();
          this.requestUpdate();
        }}
        @change=${() => this._commitSlider("zoom", this._entities.ptz_zoom)}
      />
    `;
  }

  // --- TAB: LIVE VIEW WITH TWO WAY AUDIO & FS OVERLAY ---
  _renderLiveTab() {
    const camState = this._getActiveCameraState();
    const hasTelephoto = !!this.hass.states[this._entities.camera_zoom];
    const showQualityToggle = !!this.config.frigate_camera_entity && this._activeLens === "wide" && !this._micEnabled;
    const showMic = camState && !this.config.hide_mic;
    const isFullscreenActive = this._isFullscreen || this._pseudoFullscreen;

    const trackState = this._entities.auto_track ? this.hass.states[this._entities.auto_track]?.state : "off";
    const lightState = this._entities.floodlight ? this.hass.states[this._entities.floodlight]?.state : "off";
    const sirenState = this._entities.siren ? this.hass.states[this._entities.siren]?.state : "off";

    const zoomEnt = this._entities.ptz_zoom ? this.hass.states[this._entities.ptz_zoom] : null;
    const showZoom = zoomEnt && !this.config.hide_zoom;
    const hasPTZ = !!(this._entities.ptz_up || this._entities.ptz_down || this._entities.ptz_left || this._entities.ptz_right);
    const showPTZ = hasPTZ && !this.config.hide_ptz;

    const showLeftPill = !!(this._entities.floodlight || this._entities.siren);
    const showRightPill = !!(this._entities.auto_track || this._entities.guard_return);
    const showPill = showLeftPill || showRightPill;
    const showGuardGoTo = !!this._entities.guard_go_to;
    const showGuardSet = !!this._entities.guard_set;
    const showRightColumn = showPill || (showPTZ && (showGuardGoTo || showGuardSet));

    return html`
      <div class="camera-box ${this._pseudoFullscreen ? 'pseudo-fullscreen' : ''}"
           @mousemove=${(e) => { this._wakeFullscreenControls(e); }}
           @touchstart=${(e) => { this._wakeFullscreenControls(e); }}
           @click=${(e) => {
             this._wakeFullscreenControls(e);
             if (!this._isMuted && !this._micEnabled) this._forceUnmute();
           }}>

        ${camState ? html`<div id="webrtc-wrapper-live" class="webrtc-wrapper"></div>` : html`<div style="color: var(--secondary-text-color)">No Feed Available</div>`}

        ${this._switchingLens ? html`
          <div class="stream-switching-overlay">
            <ha-circular-progress active size="small"></ha-circular-progress>
            <span>${this._streamQuality === "main" ? "Connecting 4K Stream..." : `Connecting ${this._activeLens === "zoom" ? "Zoom" : "Wide"} Lens...`}</span>
          </div>
        ` : ''}

        ${this._micEnabled ? html`
          <div class="mic-live-banner">
            <span class="mic-live-dot"></span>
            MIC LIVE · Speaker Muted
          </div>
        ` : ''}

        ${camState ? html`
          <button
            class="overlay-icon-btn live-fs-btn fs-control-fade ${this._fsControlsVisible ? '' : 'fs-hidden'}"
            title="${isFullscreenActive ? 'Exit Fullscreen' : 'Fullscreen'}"
            @click=${(e) => this._toggleFullscreen(e)}
          >
            ${isFullscreenActive ? Icons.Minimize : Icons.Maximize}
          </button>

          <button
            class="overlay-icon-btn live-mute-btn fs-control-fade ${this._fsControlsVisible ? '' : 'fs-hidden'}"
            title="${this._isMuted || this._micEnabled ? 'Unmute Audio' : 'Mute Audio'}"
            @click=${(e) => this._toggleMute(e)}
          >
            ${this._isMuted || this._micEnabled ? Icons.VolumeX : Icons.Volume2}
          </button>
        ` : ''}

        <div class="live-br-controls fs-control-fade ${this._fsControlsVisible ? '' : 'fs-hidden'}">
          ${showMic ? html`
            <button
              class="mic-toggle-btn ${this._micEnabled ? 'mic-active' : ''}"
              title="${this._micEnabled ? 'Stop Two-Way Audio' : 'Start Two-Way Audio'}"
              @click=${(e) => this._toggleMic(e)}
            >
              ${this._micEnabled ? Icons.Mic : Icons.MicOff}
            </button>
          ` : ''}

          ${(showQualityToggle || hasTelephoto) ? html`
            <div class="live-br-row">
              ${showQualityToggle ? html`
                <button
                  class="lens-toggle ${this._streamQuality === 'main' ? 'quality-4k' : ''} ${this._switchingLens ? 'disabled' : ''}"
                  ?disabled=${this._switchingLens}
                  title="Toggle SD / 4K Stream"
                  @click=${(e) => this._toggleStreamQuality(e)}
                >
                  ${this._streamQuality === "main" ? "4K" : "SD"}
                </button>
              ` : ''}

              ${hasTelephoto ? html`
                <button
                  class="lens-toggle ${this._switchingLens || this._micEnabled ? 'disabled' : ''}"
                  ?disabled=${this._switchingLens || this._micEnabled}
                  @click=${(e) => {
                    e.stopPropagation();
                    this._toggleLens();
                  }}
                >
                  <ha-icon icon="${this._activeLens === "wide" ? "mdi:magnify-plus-outline" : "mdi:magnify-minus-outline"}" style="--mdc-icon-size: 16px; margin-right: 4px;"></ha-icon>
                  ${this._activeLens === "wide" ? "Wide" : "Zoom"}
                </button>
              ` : ''}
            </div>
          ` : ''}
        </div>

        ${(showZoom || showPTZ) ? html`
          <div class="landscape-ptz-overlay fs-control-fade ${this._fsControlsVisible ? '' : 'fs-hidden'}">
            ${showPTZ ? this._renderDpad("fs-dpad") : ''}

            ${showZoom ? html`
              <div class="fs-zoom-panel">
                <span style="font-weight: bold;">+</span>
                ${this._renderZoomSlider(zoomEnt, true)}
                <span style="font-weight: bold;">-</span>
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>

      ${showZoom || showPTZ || showRightColumn
        ? html`
            <div class="ptz-layout">
              ${showZoom
                ? html`
                    <div class="zoom-panel">
                      <div style="display: flex; flex-direction: column; align-items: center; justify-content: space-between; height: 100%;">
                        <span style="color: var(--md-sys-color-on-surface, var(--primary-text-color)); font-weight: bold;">+</span>
                        ${this._renderZoomSlider(zoomEnt, false)}
                        <span style="color: var(--md-sys-color-on-surface, var(--primary-text-color)); font-weight: bold;">-</span>
                      </div>
                    </div>
                  `
                : ""}

              ${showPTZ ? this._renderDpad("dpad") : ""}

              ${showRightColumn
                ? html`
                    <div class="ptz-side">
                      ${showPill
                        ? html`
                            <div class="control-pill">
                              ${this._entities.floodlight
                                ? html`<button class="control-btn ${lightState === "on" ? "active-warning" : ""}" @click=${() => this._toggleSwitch(this._entities.floodlight, lightState)} title="Toggle Floodlight"><ha-ripple></ha-ripple>${Icons.Lightbulb}</button>`
                                : ""}
                              ${this._entities.siren
                                ? html`<button class="control-btn ${sirenState === "on" ? "active-danger" : ""}" @click=${() => this._toggleSiren()} title="Toggle Siren"><ha-ripple></ha-ripple>${Icons.Siren}</button>`
                                : ""}
                              ${showLeftPill && showRightPill ? html`<div class="pill-divider"></div>` : ""}
                              ${this._entities.auto_track
                                ? html`<button class="control-btn ${trackState === "on" ? "active" : ""}" @click=${() => this._toggleSwitch(this._entities.auto_track, trackState)} title="Auto Tracking"><ha-ripple></ha-ripple>${Icons.Target}</button>`
                                : ""}
                              ${this._entities.guard_return
                                ? html`<button class="control-btn ${this.hass.states[this._entities.guard_return]?.state === "on" ? "active" : ""}" @click=${() => this._toggleSwitch(this._entities.guard_return, this.hass.states[this._entities.guard_return]?.state)} title="Guard Return"><ha-ripple></ha-ripple><ha-icon icon="mdi:shield-home-outline" style="--mdc-icon-size: 20px;"></ha-icon></button>`
                                : ""}
                            </div>
                          `
                        : ""}

                      ${showPTZ && showGuardGoTo
                        ? html`
                            <button class="action-btn" @click=${() => this._trigger(this._entities.guard_go_to)}>
                              <ha-ripple></ha-ripple>
                              <ha-icon icon="mdi:target" style="margin-right: 6px;"></ha-icon> Go to Guard
                            </button>
                          `
                        : ""}

                      ${showPTZ && showGuardSet
                        ? html`
                            <button class="action-btn secondary ${this._btnStates['guard_set'] === 'confirm' ? 'btn-confirm' : this._btnStates['guard_set'] === 'success' ? 'btn-success' : ''}" @click=${() => this._handleSafeAction('guard_set', this._entities.guard_set)}>
                              <ha-ripple></ha-ripple>
                              ${this._btnStates['guard_set'] === 'confirm' ? 'Tap to Confirm' : this._btnStates['guard_set'] === 'success' ? 'Guard Point Set!' : 'Set Guard Point'}
                            </button>
                          `
                        : ""}
                    </div>
                  `
                : ""}
            </div>
          `
        : ""}
    `;
  }

  // --- TAB: HISTORY ---
  _renderHistoryTab() {
    if (!this._events && !this._reviews) {
      return html`<div style="text-align:center; padding: 20px; color: var(--secondary-text-color);">Loading event history...</div>`;
    }

    const { camName, clientId } = this._getFrigateCameraInfo();
    const getMediaUrl = (eventId, type) => `/api/frigate/${clientId}/notifications/${eventId}/${type}`;
    const filteredEvents = this._getFilteredEvents();
    const filteredReviews = this._getFilteredReviews();

    const activeEvent =
      this._selectedEvent && filteredEvents.some((ev) => ev.id === this._selectedEvent.id)
        ? this._selectedEvent
        : filteredEvents[0] || null;
    const activeReview =
      this._selectedReview && filteredReviews.some((r) => r.id === this._selectedReview.id)
        ? this._selectedReview
        : filteredReviews[0] || null;

    const isReviewsMode = this._historyMode === "reviews";
    const isEventsMode = this._historyMode === "events";
    const activeItem = isReviewsMode ? activeReview : activeEvent;
    const hasClip = isReviewsMode ? !!activeReview : (activeEvent && activeEvent.has_clip);
    const isFullscreenActive = this._isFullscreen || this._pseudoFullscreen;

    const pre = Math.max(0, Number(this.config.clip_pre_capture ?? 5));
    const post = Math.max(0, Number(this.config.clip_post_capture ?? 30));
    const isToday = this._selectedDate >= this._getTodayDateStr();

    // Distinct labels and zone/retained counts for filter chips
    const labelCounts = new Map();
    let hasZonedEvents = false;
    let hasRetainedEvents = false;
    if (isReviewsMode) {
      for (const rev of (this._reviews || [])) {
        for (const lbl of (rev.data?.objects || [])) {
          labelCounts.set(lbl, (labelCounts.get(lbl) || 0) + 1);
        }
      }
    } else {
      for (const ev of (this._events || [])) {
        if (ev.label) {
          labelCounts.set(ev.label, (labelCounts.get(ev.label) || 0) + 1);
        }
        if (Array.isArray(ev.zones) && ev.zones.length > 0) {
          hasZonedEvents = true;
        }
        if (ev.retain_indefinitely) {
          hasRetainedEvents = true;
        }
      }
    }
    const labelList = Array.from(labelCounts.entries()).sort((a, b) => b[1] - a[1]);

    const alertCount = (this._reviews || []).filter((r) => r.severity === "alert").length;
    const detectionCount = (this._reviews || []).filter((r) => r.severity === "detection").length;
    const unreviewedCount = (this._reviews || []).filter((r) => !r.has_been_reviewed).length;

    const posterUrl = activeReview
      ? getMediaUrl(activeReview.id, `${camName}/review_thumbnail.webp`)
      : activeEvent
        ? getMediaUrl(activeEvent.id, "thumbnail.jpg")
        : "";

    const activeList = isReviewsMode ? filteredReviews : filteredEvents;
    const activeIdx = activeItem ? activeList.findIndex((x) => x.id === activeItem.id) : -1;
    const canPrev = activeIdx > 0;
    const canNext = activeIdx >= 0 && activeIdx < activeList.length - 1;

    return html`
      <div class="history-player camera-box ${this._pseudoFullscreen ? 'pseudo-fullscreen' : ''} ${isFullscreenActive ? 'fs-active' : ''} ${this._fsHistoryRailCollapsed ? 'fs-rail-collapsed' : ''}">
        <div class="history-video-pane">
          ${this._historyMode === "timeline" ? html`
            <video
              id="history-video-timeline"
              controls
              controlsList="nofullscreen"
              muted
              playsinline
              class="full-stream"
              @loadedmetadata=${(e) => {
                e.target.playbackRate = this._playbackRate;
              }}
              @timeupdate=${(e) => {
                if (this._loadedVodStart) {
                  if (!this._isSeeking && !this._isPointerDown && !this._isUserScrolling) {
                    this._timelineCursorTime = this._loadedVodStart + e.target.currentTime;
                    this._syncTimelineScroll();
                  }
                }
              }}
            ></video>
          ` : (activeItem
            ? hasClip
              ? html`
                  <video
                    id="history-video-event"
                    controls
                    controlsList="nofullscreen"
                    playsinline
                    poster="${posterUrl}"
                    class="full-stream"
                    @timeupdate=${(e) => {
                      this._videoCurrentTime = e.target.currentTime;
                    }}
                    @loadedmetadata=${(e) => {
                      this._videoDuration = e.target.duration;
                      this._loadingVod = false;
                      e.target.playbackRate = this._playbackRate;
                      if (this._pendingSeek !== null && this._pendingSeek !== undefined) {
                        e.target.currentTime = this._pendingSeek;
                        this._pendingSeek = null;
                      }
                    }}
                    @play=${() => (this._isPlaying = true)}
                    @pause=${() => (this._isPlaying = false)}
                  ></video>
                `
              : html`<img src="${getMediaUrl(activeEvent.id, "snapshot.jpg")}" class="full-stream" style="object-fit: contain;" onerror="this.src='${getMediaUrl(activeEvent.id, "thumbnail.jpg")}'" />`
            : html`<div class="offline-placeholder">${
                isReviewsMode
                  ? ((this._reviews || []).length === 0 ? "No reviews found for this date" : "No reviews match current filter")
                  : ((this._events || []).length === 0 ? "No events found for this date" : "No events match current filter")
              }</div>`)}

          ${this._loadingVod ? html`
            <div class="stream-switching-overlay">
              <ha-circular-progress active size="small"></ha-circular-progress>
              <span>${this._historyMode === "timeline" ? "Loading timeline..." : "Loading clip..."}</span>
            </div>
          ` : ''}

          ${isFullscreenActive && this._toastMsg ? html`
            <div class="fs-toast">
              <ha-icon icon="mdi:check-circle" style="--mdc-icon-size: 16px;"></ha-icon>
              <span>${this._toastMsg}</span>
            </div>
          ` : ''}

          ${(isFullscreenActive || this._historyMode === "timeline" || activeItem) ? html`
            <div class="history-fs-top-actions">
              ${isFullscreenActive ? html`
                <button
                  class="overlay-icon-btn fs-rail-toggle-btn"
                  title="${this._fsHistoryRailCollapsed ? 'Show history panel' : 'Hide history panel'}"
                  aria-label="${this._fsHistoryRailCollapsed ? 'Show history panel' : 'Hide history panel'}"
                  @click=${(e) => {
                    e.stopPropagation();
                    this._fsHistoryRailCollapsed = !this._fsHistoryRailCollapsed;
                  }}
                >
                  ${this._fsHistoryRailCollapsed ? Icons.SidebarRight : Icons.ChevronRight}
                </button>
              ` : ''}
              <button
                class="overlay-icon-btn live-fs-btn"
                title="${isFullscreenActive ? 'Exit Fullscreen' : 'Fullscreen'}"
                aria-label="${isFullscreenActive ? 'Exit Fullscreen' : 'Fullscreen'}"
                @click=${(e) => this._toggleFullscreen(e)}
              >
                ${isFullscreenActive ? Icons.Minimize : Icons.Maximize}
              </button>
            </div>
          ` : ''}
        </div>

        ${isFullscreenActive ? this._renderFullscreenHistoryRail({
          camName,
          clientId,
          getMediaUrl,
          filteredReviews,
          filteredEvents,
          activeItem,
          isReviewsMode,
          isEventsMode,
          isToday,
          canPrev,
          canNext,
        }) : ''}
      </div>

      ${!this._historyMode || this._historyMode === "timeline"
        ? ''
        : (activeItem ? this._renderSelectedItemMeta(activeItem, isReviewsMode, camName, pre, post, getMediaUrl, canPrev, canNext) : '')}

      <div class="history-controls-panel">
        <div class="history-toolbar">
          <div class="history-toggle-wrap ${this._reviewsSupported ? 'three-way' : ''}" role="group" aria-label="History Mode">
            ${this._reviewsSupported ? html`
              <button class="history-toggle-btn ${this._historyMode === 'reviews' ? 'active' : ''}" @click=${() => (this._historyMode = 'reviews')}><ha-ripple></ha-ripple>Reviews</button>
            ` : ''}
            <button class="history-toggle-btn ${this._historyMode === 'events' ? 'active' : ''}" @click=${() => (this._historyMode = 'events')}><ha-ripple></ha-ripple>Events</button>
            <button class="history-toggle-btn ${this._historyMode === 'timeline' ? 'active' : ''}" @click=${() => (this._historyMode = 'timeline')}><ha-ripple></ha-ripple>Timeline</button>
          </div>

          <div class="history-date-actions">
            <button
              class="icon-pill-btn"
              title="Previous day"
              aria-label="Previous day"
              @click=${() => this._shiftSelectedDate(-1)}
            >
              <ha-ripple></ha-ripple>
              ${Icons.ChevronLeft}
            </button>
            <div class="date-picker-wrap">
              ${Icons.Calendar}
              <input
                type="date"
                class="history-date-picker"
                .value=${this._selectedDate}
                max=${this._getTodayDateStr()}
                @change=${(e) => {
                  this._eventFilter = "all";
                  this._zoneOnlyFilter = false;
                  this._retainedOnlyFilter = false;
                  this._reviewSeverityFilter = "all";
                  this._timelineCursorTime = null;
                  this._loadedVodStart = null;
                  this._loadedVodEnd = null;
                  this._selectedDate = e.target.value;
                }}
              />
            </div>
            <button
              class="icon-pill-btn"
              title="Next day"
              aria-label="Next day"
              ?disabled=${isToday}
              @click=${() => this._shiftSelectedDate(1)}
            >
              <ha-ripple></ha-ripple>
              ${Icons.ChevronRight}
            </button>
            <button
              class="icon-pill-btn ${this._fetchingEvents ? 'spinning' : ''}"
              title="Refresh history"
              aria-label="Refresh history"
              @click=${() => this._fetchEvents(true)}
            >
              <ha-ripple></ha-ripple>
              ${Icons.RefreshCw}
            </button>
          </div>
        </div>

        ${isReviewsMode && (this._reviews || []).length > 0 ? html`
          <div class="filter-chips-row">
            <button class="filter-chip ${this._reviewSeverityFilter === 'all' ? 'active' : ''}" @click=${() => this._setReviewSeverityFilter("all")}>
              <ha-ripple></ha-ripple>
              All (${this._reviews.length})
            </button>
            ${alertCount > 0 ? html`
              <button class="filter-chip ${this._reviewSeverityFilter === 'alert' ? 'active' : ''}" @click=${() => this._setReviewSeverityFilter("alert")}>
                <ha-ripple></ha-ripple>
                Alerts (${alertCount})
              </button>
            ` : ''}
            ${detectionCount > 0 ? html`
              <button class="filter-chip ${this._reviewSeverityFilter === 'detection' ? 'active' : ''}" @click=${() => this._setReviewSeverityFilter("detection")}>
                <ha-ripple></ha-ripple>
                Detections (${detectionCount})
              </button>
            ` : ''}
            ${unreviewedCount > 0 ? html`
              <button class="filter-chip ${this._reviewSeverityFilter === 'unreviewed' ? 'active' : ''}" @click=${() => this._setReviewSeverityFilter("unreviewed")}>
                <ha-ripple></ha-ripple>
                Unreviewed (${unreviewedCount})
              </button>
            ` : ''}
            ${labelList.map(([label, count]) => html`
              <button class="filter-chip ${this._eventFilter === label ? 'active' : ''}" @click=${() => this._setEventFilter(this._eventFilter === label ? "all" : label)}>
                <ha-ripple></ha-ripple>
                ${formatSettingName(label)} (${count})
              </button>
            `)}
          </div>
        ` : ''}

        ${isEventsMode && (this._events || []).length > 0 ? html`
          <div class="filter-chips-row">
            <button class="filter-chip ${this._eventFilter === 'all' ? 'active' : ''}" @click=${() => this._setEventFilter("all")}>
              <ha-ripple></ha-ripple>
              All (${this._events.length})
            </button>
            ${labelList.map(([label, count]) => html`
              <button class="filter-chip ${this._eventFilter === label ? 'active' : ''}" @click=${() => this._setEventFilter(label)}>
                <ha-ripple></ha-ripple>
                ${formatSettingName(label)} (${count})
              </button>
            `)}
            ${hasZonedEvents ? html`
              <button class="filter-chip ${this._zoneOnlyFilter ? 'active' : ''}" @click=${() => this._toggleZoneFilter()}>
                <ha-ripple></ha-ripple>
                In Zone
              </button>
            ` : ''}
            ${hasRetainedEvents ? html`
              <button class="filter-chip ${this._retainedOnlyFilter ? 'active' : ''}" @click=${() => this._toggleRetainedFilter()}>
                <ha-ripple></ha-ripple>
                Saved
              </button>
            ` : ''}
          </div>
        ` : ''}

        <div class="timeline-wrapper">
          ${isReviewsMode
            ? this._renderReviewsScroller(camName, clientId, getMediaUrl, filteredReviews)
            : isEventsMode
              ? this._renderEventsScroller(getMediaUrl, filteredEvents)
              : this._renderTimelineScrubber()}
        </div>

        ${this._historyMode === "timeline" ? html`
          <div class="timeline-controls" style="display: flex; justify-content: center; gap: 10px; margin: 12px 0; width: 100%; box-sizing: border-box;">
            <button class="action-btn" style="flex: 1 1 0; width: auto; min-width: 0; justify-content: center;" @click=${() => this._skipTimeline(-10)}>
              <ha-ripple></ha-ripple>
              <ha-icon icon="mdi:rewind-10" style="margin-right: 4px;"></ha-icon> -10s
            </button>
            <button class="action-btn secondary" style="flex: 0 0 auto; width: auto; min-width: 72px; justify-content: center;" title="Cycle Playback Speed" @click=${() => this._cyclePlaybackRate()}>
              <ha-ripple></ha-ripple>
              ${this._playbackRate}x
            </button>
            <button class="action-btn" style="flex: 1 1 0; width: auto; min-width: 0; justify-content: center;" @click=${() => this._skipTimeline(10)}>
              <ha-ripple></ha-ripple>
              +10s <ha-icon icon="mdi:fast-forward-10" style="margin-left: 4px;"></ha-icon>
            </button>
          </div>
          <div class="timeline-legend">
            <div class="legend-item"><span class="legend-dot" style="background: #3b82f6;"></span>Person</div>
            <div class="legend-item"><span class="legend-dot" style="background: #f59e0b;"></span>Vehicle</div>
            <div class="legend-item"><span class="legend-dot" style="background: #10b981;"></span>Animal</div>
            <div class="legend-item"><span class="legend-dot" style="background: #ef4444;"></span>Motion</div>
            <div class="legend-item"><span class="legend-dot" style="background: color-mix(in srgb, var(--m3-primary) 35%, transparent);"></span>Recorded</div>
          </div>
        ` : ''}
      </div>
    `;
  }

  _renderSelectedItemMeta(item, isReview, camName, pre, post, getMediaUrl, canPrev, canNext) {
    const startStr = new Date(item.start_time * 1000).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    });

    const zonesArr = isReview ? (item.data?.zones || []) : (item.zones || []);
    const zones = Array.isArray(zonesArr) && zonesArr.length > 0 ? zonesArr.map(formatSettingName).join(", ") : "";
    const trackedSec = (item.end_time || Math.floor(Date.now() / 1000)) - item.start_time;
    const trackedLabel = item.end_time ? `Tracked ${this._formatDuration(trackedSec)}` : "In Progress";

    let titleText = "";
    let genaiSummary = "";
    let retainEventId = null;
    let isRetained = false;

    if (isReview) {
      const objs = Array.isArray(item.data?.objects) && item.data.objects.length > 0
        ? item.data.objects.map(formatSettingName).join(", ")
        : "Activity";
      const aiTitle = item.data?.metadata?.title;
      genaiSummary = item.data?.metadata?.shortSummary || item.data?.metadata?.summary || "";
      titleText = aiTitle || objs;
      const linkedIds = Array.isArray(item.data?.detections) ? item.data.detections : [];
      if (linkedIds.length > 0) {
        retainEventId = linkedIds[0];
        const linkedEv = (this._events || []).find((e) => e.id === retainEventId);
        isRetained = !!linkedEv?.retain_indefinitely;
      }
    } else {
      const rawSub = Array.isArray(item.sub_label) ? item.sub_label[0] : item.sub_label;
      const subLabel = rawSub ? String(rawSub) : "";
      titleText = `${formatSettingName(item.label)}${subLabel ? ` · ${subLabel}` : ""}`;
      retainEventId = item.id;
      isRetained = !!item.retain_indefinitely;
    }

    const showClipDownload = isReview || item.has_clip;

    return html`
      <div class="event-meta-bar">
        <div class="event-meta-info">
          <div class="event-meta-title">
            ${isReview ? html`
              <span class="severity-pill ${item.severity === 'alert' ? 'alert' : 'detection'}">
                ${item.severity === 'alert' ? 'Alert' : 'Detection'}
              </span>
            ` : ''}
            <span>${titleText}</span>
            ${showClipDownload && (pre > 0 || post > 0) ? html`
              <span class="event-pad-pill">+${pre}s / +${post}s</span>
            ` : ''}
          </div>
          ${genaiSummary ? html`<div class="genai-summary-line">${genaiSummary}</div>` : ''}
          <div class="event-meta-sub">
            ${startStr} · ${trackedLabel}${zones ? ` · ${zones}` : ""}
          </div>
        </div>
        <div class="event-meta-actions">
          <button
            class="meta-action-btn icon-only"
            title="Newer clip"
            aria-label="Newer clip"
            ?disabled=${!canPrev}
            @click=${() => this._stepHistoryItem(-1)}
          >
            <ha-ripple></ha-ripple>
            ${Icons.SkipPrevious}
          </button>
          <button
            class="meta-action-btn icon-only"
            title="Older clip"
            aria-label="Older clip"
            ?disabled=${!canNext}
            @click=${() => this._stepHistoryItem(1)}
          >
            <ha-ripple></ha-ripple>
            ${Icons.SkipNext}
          </button>
          <button
            class="meta-action-btn"
            title="Cycle Playback Speed"
            @click=${() => this._cyclePlaybackRate()}
          >
            <ha-ripple></ha-ripple>
            ${Icons.PlaySpeed}
            <span>${this._playbackRate}x</span>
          </button>
          ${isReview ? html`
            <button
              class="meta-action-btn ${item.has_been_reviewed ? 'active' : ''}"
              title="${item.has_been_reviewed ? 'Mark Unreviewed' : 'Mark Reviewed'}"
              @click=${() => this._toggleReviewViewed(item)}
            >
              <ha-ripple></ha-ripple>
              ${item.has_been_reviewed ? Icons.CheckCircle : Icons.CheckCircleOutline}
              <span>${item.has_been_reviewed ? 'Reviewed' : 'Mark Read'}</span>
            </button>
          ` : ''}
          ${retainEventId ? html`
            <button
              class="meta-action-btn ${isRetained ? 'active' : ''}"
              title="${isRetained ? 'Remove Indefinite Retention' : 'Save Clip Indefinitely'}"
              @click=${() => this._toggleEventRetain(retainEventId, isRetained)}
            >
              <ha-ripple></ha-ripple>
              ${isRetained ? Icons.Bookmark : Icons.BookmarkOutline}
              <span>${isRetained ? 'Saved' : 'Save'}</span>
            </button>
          ` : ''}
          <button
            class="meta-action-btn"
            title="Jump to Timeline"
            @click=${() => {
              this._timelineCursorTime = Math.max(0, item.start_time - pre);
              this._historyMode = "timeline";
            }}
          >
            <ha-ripple></ha-ripple>
            ${Icons.History}
            <span>Timeline</span>
          </button>
          ${showClipDownload ? html`
            <a
              class="meta-action-btn"
              href="${this._eventDownloadUrl || getMediaUrl(retainEventId || item.id, "clip.mp4")}"
              download="frigate-${camName}-${item.id}.mp4"
              target="_blank"
              rel="noopener"
              title="Download Clip"
            >
              <ha-ripple></ha-ripple>
              ${Icons.Download}
              <span>Clip</span>
            </a>
          ` : ''}
        </div>
      </div>
    `;
  }

  // --- Shared VOD Stream Attacher ---
  async _attachVodStream(videoEl, { vodUrl, nativeVodUrl = null, startPosition = 0, isTimeline = false, onFallback = null, isStale = () => false }) {
    const abortCtrl = new AbortController();
    if (isTimeline) {
      this._vodAbortController = abortCtrl;
    } else {
      this._eventAbortController = abortCtrl;
    }
    const { signal } = abortCtrl;

    // Prefer hls.js first so Bearer Authorization headers are attached to master.m3u8, index*.m3u8, and .m4s segments.
    try {
      const Hls = await this._loadHls();
      if (isStale() || !videoEl.isConnected) return;

      if (Hls.isSupported()) {
        let networkRetries = 0;
        let skipAttempts = 0;
        let mediaRecovered = false;
        const hls = new Hls({
          startPosition,
          xhrSetup: (xhr) => {
            if (this.hass?.auth?.data?.access_token) {
              xhr.setRequestHeader("Authorization", `Bearer ${this.hass.auth.data.access_token}`);
            }
          },
        });
        if (isTimeline) this._hls = hls;
        else this._eventHls = hls;

        hls.loadSource(vodUrl);
        hls.attachMedia(videoEl);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          if (isStale()) return;
          this._loadingVod = false;
          videoEl.playbackRate = this._playbackRate;
          if (startPosition > 0 && Math.abs((videoEl.currentTime || 0) - startPosition) > 2) {
            videoEl.currentTime = startPosition;
          }
          videoEl.play().catch((e) => {
            if (e.name !== "NotSupportedError") console.warn(e);
          });
        });

        hls.on(Hls.Events.ERROR, (event, data) => {
          if (isStale() || !data.fatal) return;
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR: {
              const status = data.response?.code;
              if ((status === 502 || status === 503) && skipAttempts < 2) {
                skipAttempts++;
                const nextPos = Math.max(startPosition, videoEl.currentTime || 0) + 12;
                console.warn(`HLS ${status} on segment, skipping ahead to ${nextPos}s...`);
                videoEl.currentTime = nextPos;
                hls.startLoad(nextPos);
                this._showToast("Skipped damaged video segment (+12s)");
              } else if (networkRetries < 1) {
                networkRetries++;
                console.warn("HLS Network Error (likely a gap). Recovering...");
                hls.startLoad();
              } else {
                hls.destroy();
                if (isTimeline) this._hls = null;
                else this._eventHls = null;
                this._loadingVod = false;
                if (onFallback) onFallback();
                else this._showToast("Timeline gap: Playback stopped.");
              }
              break;
            }
            case Hls.ErrorTypes.MEDIA_ERROR:
              if (!mediaRecovered) {
                mediaRecovered = true;
                console.warn("HLS Media Error. Recovering...");
                hls.recoverMediaError();
              } else {
                hls.destroy();
                if (isTimeline) this._hls = null;
                else this._eventHls = null;
                this._loadingVod = false;
                if (onFallback) onFallback();
                else this._showToast("Timeline playback error.");
              }
              break;
            default:
              hls.destroy();
              if (isTimeline) this._hls = null;
              else this._eventHls = null;
              this._loadingVod = false;
              if (onFallback) onFallback();
              else this._showToast("Timeline gap: Playback stopped.");
              break;
          }
        });
        return;
      }
    } catch (err) {
      if (isStale()) return;
    }

    // Native HLS fallback (e.g. iOS Safari where MSE / Hls.isSupported() is unavailable)
    if (videoEl.canPlayType("application/vnd.apple.mpegurl")) {
      videoEl.src = nativeVodUrl || vodUrl;
      videoEl.addEventListener(
        "loadedmetadata",
        () => {
          if (isStale()) return;
          this._loadingVod = false;
          videoEl.playbackRate = this._playbackRate;
          if (startPosition > 0) videoEl.currentTime = startPosition;
          videoEl.play().catch((e) => {
            if (e.name !== "NotSupportedError") console.warn(e);
          });
        },
        { once: true, signal }
      );
      videoEl.addEventListener(
        "error",
        () => {
          if (isStale()) return;
          this._loadingVod = false;
          if (onFallback) onFallback();
          else this._showToast("Playback gap: Missing video segment.");
        },
        { once: true, signal }
      );
      return;
    }

    this._loadingVod = false;
    if (onFallback) onFallback();
    else this._showToast("Failed to load video player.");
  }

  async _setupEventVideo(ev) {
    const reqId = ++this._eventVideoAbort;
    this._destroyEventHls();
    this._currentEventVideoId = ev.id;
    this._eventDownloadUrl = null;
    this._loadingVod = true;

    await this.updateComplete;
    if (reqId !== this._eventVideoAbort || this._activeTab !== "history" || this._historyMode !== "events") {
      return;
    }

    const videoEl = this.shadowRoot?.querySelector("#history-video-event");
    if (!videoEl) {
      this._loadingVod = false;
      return;
    }

    videoEl.pause();
    videoEl.removeAttribute("src");
    videoEl.load();

    const { camName, clientId } = this._getFrigateCameraInfo();
    const pre = Math.max(0, Number(this.config.clip_pre_capture ?? 5));
    const post = Math.max(0, Number(this.config.clip_post_capture ?? 30));
    const now = Math.floor(Date.now() / 1000);
    const startTs = Math.max(0, Math.floor(ev.start_time - pre));
    const rawEnd = ev.end_time ? Math.ceil(ev.end_time + post) : now;
    const endTs = Math.min(now, Math.max(startTs + 1, rawEnd));

    const rawVodUrl = `/api/frigate/${clientId}/vod/${camName}/start/${startTs}/end/${endTs}/master.m3u8`;
    const rawNativeUrl = `/api/frigate/${clientId}/vod/${camName}/start/${startTs}/end/${endTs}/index.m3u8`;
    const rawRecordingUrl = `/api/frigate/${clientId}/recording/${camName}/start/${startTs}/end/${endTs}`;
    const fallbackMp4Url = `/api/frigate/${clientId}/notifications/${ev.id}/clip.mp4`;

    const [vodUrl, nativeVodUrl, signedRecUrl] = await Promise.all([
      this._signFrigateUrl(rawVodUrl),
      this._signFrigateUrl(rawNativeUrl),
      this._signFrigateUrl(rawRecordingUrl),
    ]);

    if (reqId !== this._eventVideoAbort || !videoEl.isConnected || this._activeTab !== "history" || this._historyMode !== "events") {
      return;
    }

    this._eventDownloadUrl = signedRecUrl !== rawRecordingUrl ? signedRecUrl : fallbackMp4Url;

    let didFallback = false;
    const fallbackToMp4 = () => {
      if (didFallback || reqId !== this._eventVideoAbort || !videoEl.isConnected) return;
      didFallback = true;
      this._destroyEventHls();
      this._currentEventVideoId = ev.id;
      this._loadingVod = false;
      videoEl.src = fallbackMp4Url;
      videoEl.playbackRate = this._playbackRate;
      videoEl.play().catch(() => {});
    };

    await this._attachVodStream(videoEl, {
      vodUrl,
      nativeVodUrl,
      startPosition: 0,
      isTimeline: false,
      onFallback: fallbackToMp4,
      isStale: () => reqId !== this._eventVideoAbort || !videoEl.isConnected,
    });
  }

  async _setupReviewVideo(rev) {
    const reqId = ++this._eventVideoAbort;
    this._destroyEventHls();
    this._currentEventVideoId = rev.id;
    this._eventDownloadUrl = null;
    this._loadingVod = true;

    await this.updateComplete;
    if (reqId !== this._eventVideoAbort || this._activeTab !== "history" || this._historyMode !== "reviews") {
      return;
    }

    const videoEl = this.shadowRoot?.querySelector("#history-video-event");
    if (!videoEl) {
      this._loadingVod = false;
      return;
    }

    videoEl.pause();
    videoEl.removeAttribute("src");
    videoEl.load();

    const { camName, clientId } = this._getFrigateCameraInfo();
    const pre = Math.max(0, Number(this.config.clip_pre_capture ?? 5));
    const post = Math.max(0, Number(this.config.clip_post_capture ?? 30));
    const now = Math.floor(Date.now() / 1000);
    const startTs = Math.max(0, Math.floor(rev.start_time - pre));
    const rawEnd = rev.end_time ? Math.ceil(rev.end_time + post) : now;
    const endTs = Math.min(now, Math.max(startTs + 1, rawEnd));

    const rawVodUrl = `/api/frigate/${clientId}/vod/${camName}/start/${startTs}/end/${endTs}/master.m3u8`;
    const rawNativeUrl = `/api/frigate/${clientId}/vod/${camName}/start/${startTs}/end/${endTs}/index.m3u8`;
    const rawRecordingUrl = `/api/frigate/${clientId}/recording/${camName}/start/${startTs}/end/${endTs}`;
    const rawPreviewUrl = `/api/frigate/${clientId}/preview/${camName}/start/${startTs}/end/${endTs}`;

    const [vodUrl, nativeVodUrl, signedRecUrl, signedPreviewUrl] = await Promise.all([
      this._signFrigateUrl(rawVodUrl),
      this._signFrigateUrl(rawNativeUrl),
      this._signFrigateUrl(rawRecordingUrl),
      this._signFrigateUrl(rawPreviewUrl),
    ]);

    if (reqId !== this._eventVideoAbort || !videoEl.isConnected || this._activeTab !== "history" || this._historyMode !== "reviews") {
      return;
    }

    const linkedEvId = Array.isArray(rev.data?.detections) ? rev.data.detections[0] : null;
    const fallbackClipUrl = linkedEvId ? `/api/frigate/${clientId}/notifications/${linkedEvId}/clip.mp4` : signedPreviewUrl;
    this._eventDownloadUrl = signedRecUrl !== rawRecordingUrl ? signedRecUrl : fallbackClipUrl;

    let didFallback = false;
    const fallbackToPreview = () => {
      if (didFallback || reqId !== this._eventVideoAbort || !videoEl.isConnected) return;
      didFallback = true;
      this._destroyEventHls();
      this._currentEventVideoId = rev.id;
      this._loadingVod = false;
      videoEl.src = signedPreviewUrl !== rawPreviewUrl ? signedPreviewUrl : fallbackClipUrl;
      videoEl.playbackRate = this._playbackRate;
      videoEl.play().catch(() => {});
    };

    await this._attachVodStream(videoEl, {
      vodUrl,
      nativeVodUrl,
      startPosition: 0,
      isTimeline: false,
      onFallback: fallbackToPreview,
      isStale: () => reqId !== this._eventVideoAbort || !videoEl.isConnected,
    });
  }

  // --- Scroller Views for History ---
  _skipTimeline(seconds) {
    const { startOfDay } = this._getDateRange();
    if (!this._timelineCursorTime) {
      this._timelineCursorTime = this._getDefaultTimelineTime(startOfDay);
    }
    this._timelineCursorTime += seconds;
    this._syncTimelineScroll();
    this._handleTimelineSeek(this._timelineCursorTime);
  }

  _onTimelineScroll(e) {
    if (this._programmaticScroll) return;
    this._isSeeking = true;
    if (this._seekClearTimeout) clearTimeout(this._seekClearTimeout);

    const scrollLeft = e.currentTarget.scrollLeft;
    const { startOfDay } = this._getDateRange();
    const cursorTime = startOfDay + scrollLeft * 60;
    this._timelineCursorTime = cursorTime;

    if (this._scrollTimeout) clearTimeout(this._scrollTimeout);
    this._scrollTimeout = setTimeout(() => {
      this._handleTimelineSeek(cursorTime);
    }, 300);

    this._seekClearTimeout = setTimeout(() => {
      this._isSeeking = false;
    }, 1500);
  }

  _onVerticalTimelineScroll(e) {
    if (this._programmaticScroll) return;
    this._isSeeking = true;
    if (this._seekClearTimeout) clearTimeout(this._seekClearTimeout);

    const scrollTop = e.currentTarget.scrollTop;
    const { startOfDay } = this._getDateRange();
    const endOfDayExact = startOfDay + 86400;
    const cursorTime = Math.max(startOfDay, Math.min(startOfDay + 86399, endOfDayExact - scrollTop * 60));
    this._timelineCursorTime = cursorTime;

    if (this._scrollTimeout) clearTimeout(this._scrollTimeout);
    this._scrollTimeout = setTimeout(() => {
      this._handleTimelineSeek(cursorTime);
    }, 300);

    this._seekClearTimeout = setTimeout(() => {
      this._isSeeking = false;
    }, 1500);
  }

  _syncTimelineScroll() {
    if (this._isPointerDown || this._isUserScrolling || this._isSeeking) return;
    const hScrollArea = this.shadowRoot?.querySelector("#timeline-scroll-area");
    const vScrollArea = this.shadowRoot?.querySelector("#fs-timeline-scroll-area");
    if (!hScrollArea && !vScrollArea) return;

    const { startOfDay } = this._getDateRange();
    const endOfDayExact = startOfDay + 86400;
    const cursorTime = this._timelineCursorTime || this._getDefaultTimelineTime(startOfDay);

    this._programmaticScroll = true;
    if (hScrollArea) {
      const targetLeft = Math.max(0, Math.min(1440, (cursorTime - startOfDay) / 60));
      hScrollArea.scrollLeft = targetLeft;
    }
    if (vScrollArea) {
      const targetTop = Math.max(0, Math.min(1440, (endOfDayExact - cursorTime) / 60));
      vScrollArea.scrollTop = targetTop;
    }

    if (this._progScrollTimeout) clearTimeout(this._progScrollTimeout);
    this._progScrollTimeout = setTimeout(() => {
      this._programmaticScroll = false;
    }, 50);
  }

  _handleTimelineSeek(cursorTime) {
    const releaseSeekLock = () => {
      if (this._seekClearTimeout) clearTimeout(this._seekClearTimeout);
      this._seekClearTimeout = setTimeout(() => (this._isSeeking = false), 500);
    };

    const videoEl = this.shadowRoot?.querySelector("#history-video-timeline");
    if (
      videoEl &&
      this._loadedVodStart &&
      this._loadedVodEnd &&
      cursorTime >= this._loadedVodStart &&
      cursorTime <= this._loadedVodEnd &&
      Number.isFinite(videoEl.duration) &&
      videoEl.duration > 0
    ) {
      const newTime = cursorTime - this._loadedVodStart;
      if (newTime >= 0 && newTime <= videoEl.duration) {
        videoEl.currentTime = newTime;
        releaseSeekLock();
        return;
      }
    }

    this._setupTimelineVideo(cursorTime).finally(() => releaseSeekLock());
  }

  _renderReviewsScroller(camName, clientId, getMediaUrl, reviewsToRender = this._reviews) {
    const emptySvg = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='56'><rect width='100' height='56' fill='rgba(128,128,128,0.2)'/></svg>";
    return html`
      <div class="timeline-scroll" style="touch-action: pan-x;"
             @pointerdown=${(e) => { e.stopPropagation(); this._isEventsPointerDown = true; this._eventsDragStartX = e.clientX; this._eventsDragStartScroll = e.currentTarget.scrollLeft; if(e.pointerType === 'mouse') e.currentTarget.setPointerCapture(e.pointerId); }}
             @pointermove=${(e) => { e.stopPropagation(); if(this._isEventsPointerDown && e.pointerType === 'mouse') { e.currentTarget.scrollLeft = this._eventsDragStartScroll - (e.clientX - this._eventsDragStartX); } }}
             @pointerup=${(e) => { e.stopPropagation(); this._isEventsPointerDown = false; if(e.pointerType === 'mouse') e.currentTarget.releasePointerCapture(e.pointerId); }}
             @pointercancel=${(e) => { e.stopPropagation(); this._isEventsPointerDown = false; }}
             @wheel=${(e) => { e.stopPropagation(); }}
             @touchstart=${(e) => { e.stopPropagation(); }}
             @touchmove=${(e) => { e.stopPropagation(); }}
             @touchend=${(e) => { e.stopPropagation(); }}
      >
        ${(!reviewsToRender || reviewsToRender.length === 0)
          ? html`<div style="padding: 0 16px; color: var(--secondary-text-color); font-size: 13px;">${(this._reviews || []).length === 0 ? "No reviews recorded for this date." : "No reviews match current filter."}</div>`
          : ""}
        ${(reviewsToRender || []).map((rev) => {
          const d = new Date(rev.start_time * 1000);
          const timeStr = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
          const primaryObj = Array.isArray(rev.data?.objects) && rev.data.objects.length > 0 ? rev.data.objects[0] : "motion";
          const icon = primaryObj === 'person' ? Icons.User : primaryObj === 'car' ? Icons.Car : primaryObj === 'dog' ? Icons.Dog : Icons.Activity;
          const isActive = this._selectedReview?.id === rev.id;
          const isHovered = this._hoveredTileId === rev.id;
          const durationBadge = rev.end_time ? this._formatDuration(rev.end_time - rev.start_time) : "Live";
          const zoneBadge = Array.isArray(rev.data?.zones) && rev.data.zones.length > 0 ? formatSettingName(rev.data.zones[0]) : "";
          const aiTitle = rev.data?.metadata?.title;
          const caption = aiTitle || zoneBadge || formatSettingName(primaryObj);
          const staticThumb = getMediaUrl(rev.id, `${camName}/review_thumbnail.webp`);
          const thumbSrc = (isActive || isHovered) ? getMediaUrl(rev.id, "review_preview.gif") : staticThumb;

          return html`
            <div
              class="timeline-node ${isActive ? 'active' : ''} ${!rev.has_been_reviewed ? 'unreviewed' : ''}"
              @pointerenter=${() => { this._hoveredTileId = rev.id; }}
              @pointerleave=${() => { if (this._hoveredTileId === rev.id) this._hoveredTileId = null; }}
              @click=${() => {
                this._selectedReview = rev;
                this._timelineCursorTime = null;
              }}
            >
              <ha-ripple></ha-ripple>
              <div class="timeline-time">${timeStr}</div>
              <div class="timeline-dot-wrapper"><div class="timeline-dot ${rev.severity === 'alert' ? 'sev-alert' : ''}"></div></div>
              <div class="timeline-thumb">
                <img src="${thumbSrc}" @error=${(e) => { if (e.target.src !== staticThumb && !e.target.dataset.fb) { e.target.dataset.fb = "1"; e.target.src = staticThumb; } else { e.target.src = emptySvg; } }}/>
                <div class="timeline-duration-badge">${durationBadge}</div>
                ${!rev.has_been_reviewed ? html`<div class="tile-reviewed-dot" title="Unreviewed"></div>` : ''}
                <div class="timeline-badge">${icon}</div>
              </div>
              <div class="timeline-caption" title="${caption}">${caption}</div>
            </div>
          `;
        })}
      </div>
    `;
  }

  _renderEventsScroller(getMediaUrl, eventsToRender = this._events) {
    const emptySvg = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='56'><rect width='100' height='56' fill='rgba(128,128,128,0.2)'/></svg>";
    return html`
      <div class="timeline-scroll" style="touch-action: pan-x;"
             @pointerdown=${(e) => { e.stopPropagation(); this._isEventsPointerDown = true; this._eventsDragStartX = e.clientX; this._eventsDragStartScroll = e.currentTarget.scrollLeft; if(e.pointerType === 'mouse') e.currentTarget.setPointerCapture(e.pointerId); }}
             @pointermove=${(e) => { e.stopPropagation(); if(this._isEventsPointerDown && e.pointerType === 'mouse') { e.currentTarget.scrollLeft = this._eventsDragStartScroll - (e.clientX - this._eventsDragStartX); } }}
             @pointerup=${(e) => { e.stopPropagation(); this._isEventsPointerDown = false; if(e.pointerType === 'mouse') e.currentTarget.releasePointerCapture(e.pointerId); }}
             @pointercancel=${(e) => { e.stopPropagation(); this._isEventsPointerDown = false; }}
             @wheel=${(e) => { e.stopPropagation(); }}
             @touchstart=${(e) => { e.stopPropagation(); }}
             @touchmove=${(e) => { e.stopPropagation(); }}
             @touchend=${(e) => { e.stopPropagation(); }}
      >
        ${eventsToRender.length === 0
          ? html`<div style="padding: 0 16px; color: var(--secondary-text-color); font-size: 13px;">${this._events.length === 0 ? "No events recorded for this date." : "No events match current filter."}</div>`
          : ""}
        ${eventsToRender.map((ev) => {
          const d = new Date(ev.start_time * 1000);
          const timeStr = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
          const icon = ev.label === 'person' ? Icons.User : ev.label === 'car' ? Icons.Car : ev.label === 'dog' ? Icons.Dog : Icons.Activity;
          const isActive = this._selectedEvent?.id === ev.id;
          const isHovered = this._hoveredTileId === ev.id;
          const durationBadge = ev.end_time ? this._formatDuration(ev.end_time - ev.start_time) : "Live";
          const rawSub = Array.isArray(ev.sub_label) ? ev.sub_label[0] : ev.sub_label;
          const zoneBadge = Array.isArray(ev.zones) && ev.zones.length > 0 ? formatSettingName(ev.zones[0]) : "";
          const caption = rawSub ? String(rawSub) : (zoneBadge || formatSettingName(ev.label));
          const staticThumb = getMediaUrl(ev.id, "thumbnail.jpg");
          const thumbSrc = (isActive || isHovered) ? getMediaUrl(ev.id, "event_preview.gif") : staticThumb;

          return html`
            <div
              class="timeline-node ${isActive ? 'active' : ''}"
              @pointerenter=${() => { this._hoveredTileId = ev.id; }}
              @pointerleave=${() => { if (this._hoveredTileId === ev.id) this._hoveredTileId = null; }}
              @click=${() => {
                this._selectedEvent = ev;
                this._timelineCursorTime = null;
              }}
            >
              <ha-ripple></ha-ripple>
              <div class="timeline-time">${timeStr}</div>
              <div class="timeline-dot-wrapper"><div class="timeline-dot"></div></div>
              <div class="timeline-thumb">
                <img src="${thumbSrc}" @error=${(e) => { if (e.target.src !== staticThumb && !e.target.dataset.fb) { e.target.dataset.fb = "1"; e.target.src = staticThumb; } else { e.target.src = emptySvg; } }}/>
                <div class="timeline-duration-badge">${durationBadge}</div>
                ${ev.retain_indefinitely ? html`<div class="tile-status-badge" title="Saved indefinitely">${Icons.Bookmark}</div>` : ''}
                <div class="timeline-badge">${icon}</div>
              </div>
              <div class="timeline-caption" title="${caption}">${caption}</div>
            </div>
          `;
        })}
      </div>
    `;
  }

  _renderTimelineScrubber() {
    if (!this._events && !this._reviews) return html``;

    const { startOfDay } = this._getDateRange();
    const fallbackTime = this._getDefaultTimelineTime(startOfDay);
    const activeItem = this._selectedReview || this._selectedEvent;
    const displayCursorTime = this._timelineCursorTime || (activeItem ? activeItem.start_time : fallbackTime);

    return html`
      <div class="global-timeline-viewport">
        <div class="fixed-playhead">
          <div class="playhead-tooltip">${new Date(displayCursorTime * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}</div>
        </div>
        <div class="global-timeline-scroll-area" id="timeline-scroll-area" style="touch-action: pan-x;"
             @scroll=${this._onTimelineScroll}
             @pointerdown=${(e) => { e.stopPropagation(); this._isPointerDown = true; this._dragStartX = e.clientX; this._dragStartScroll = e.currentTarget.scrollLeft; if(e.pointerType === 'mouse') e.currentTarget.setPointerCapture(e.pointerId); }}
             @pointermove=${(e) => { e.stopPropagation(); if(this._isPointerDown && e.pointerType === 'mouse') { e.currentTarget.scrollLeft = this._dragStartScroll - (e.clientX - this._dragStartX); } }}
             @pointerup=${(e) => { e.stopPropagation(); this._isPointerDown = false; if(e.pointerType === 'mouse') e.currentTarget.releasePointerCapture(e.pointerId); }}
             @pointercancel=${(e) => { e.stopPropagation(); this._isPointerDown = false; }}
             @wheel=${(e) => { e.stopPropagation(); this._isUserScrolling = true; clearTimeout(this._wheelTimeout); this._wheelTimeout = setTimeout(() => this._isUserScrolling=false, 200); }}
             @touchstart=${(e) => { e.stopPropagation(); this._isUserScrolling = true; }}
             @touchmove=${(e) => { e.stopPropagation(); }}
             @touchend=${(e) => { e.stopPropagation(); setTimeout(() => this._isUserScrolling = false, 500); }}
        >
            <div class="global-timeline-padding">
                <div class="global-timeline-track">
                   ${(this._dayRecordings || []).map((span) => {
                       const left = Math.max(0, Math.min(100, ((span.start - startOfDay) / 86400) * 100));
                       const right = Math.max(left, Math.min(100, ((span.end - startOfDay) / 86400) * 100));
                       const width = Math.max(0.1, right - left);
                       return html`<div class="timeline-coverage-block" style="left: ${left}%; width: ${width}%;"></div>`;
                   })}
                   ${Array.from({length: 25}).map((_, i) => html`
                      <div class="time-marker-tick" style="left: ${(i / 24) * 100}%"></div>
                      <div class="time-marker" style="left: ${(i / 24) * 100}%">
                        ${i === 0 || i === 24 ? '12am' : i === 12 ? '12pm' : i > 12 ? `${i-12}pm` : `${i}am`}
                      </div>
                   `)}
                   ${(this._events || []).map(ev => {
                       const left = Math.max(0, ((ev.start_time - startOfDay) / 86400) * 100);
                       const width = Math.max(0.2, (((ev.end_time || ev.start_time + 10) - ev.start_time) / 86400) * 100);
                       const color = ev.label === 'person' ? '#3b82f6' : ev.label === 'car' ? '#f59e0b' : ev.label === 'dog' ? '#10b981' : '#ef4444';
                       return html`<div class="timeline-event-block" style="left: ${left}%; width: ${width}%; background: ${color};"></div>`;
                   })}
                </div>
            </div>
        </div>
      </div>
    `;
  }

  _renderFullscreenHistoryRail({ camName, clientId, getMediaUrl, filteredReviews, filteredEvents, activeItem, isReviewsMode, isEventsMode, isToday, canPrev, canNext }) {
    let retainEventId = null;
    let isRetained = false;
    if (activeItem) {
      if (isReviewsMode) {
        const linkedIds = Array.isArray(activeItem.data?.detections) ? activeItem.data.detections : [];
        if (linkedIds.length > 0) {
          retainEventId = linkedIds[0];
          const linkedEv = (this._events || []).find((e) => e.id === retainEventId);
          isRetained = !!linkedEv?.retain_indefinitely;
        }
      } else {
        retainEventId = activeItem.id;
        isRetained = !!activeItem.retain_indefinitely;
      }
    }

    return html`
      <aside
        class="history-fs-rail"
        aria-label="History Browser"
        @click=${(e) => e.stopPropagation()}
        @touchstart=${(e) => e.stopPropagation()}
        @touchmove=${(e) => e.stopPropagation()}
        @touchend=${(e) => e.stopPropagation()}
        @wheel=${(e) => e.stopPropagation()}
      >
        <div class="fs-rail-header">
          <div class="history-toggle-wrap fs-mode-tabs ${this._reviewsSupported ? 'three-way' : ''}" role="group" aria-label="History Mode">
            ${this._reviewsSupported ? html`
              <button class="history-toggle-btn ${this._historyMode === 'reviews' ? 'active' : ''}" @click=${() => (this._historyMode = 'reviews')}><ha-ripple></ha-ripple>Reviews</button>
            ` : ''}
            <button class="history-toggle-btn ${this._historyMode === 'events' ? 'active' : ''}" @click=${() => (this._historyMode = 'events')}><ha-ripple></ha-ripple>Events</button>
            <button class="history-toggle-btn ${this._historyMode === 'timeline' ? 'active' : ''}" @click=${() => (this._historyMode = 'timeline')}><ha-ripple></ha-ripple>Timeline</button>
          </div>

          <div class="fs-date-row">
            <button
              class="fs-icon-btn"
              title="Previous day"
              aria-label="Previous day"
              @click=${() => this._shiftSelectedDate(-1)}
            >
              <ha-ripple></ha-ripple>
              ${Icons.ChevronLeft}
            </button>
            <div class="fs-date-picker-wrap">
              <input
                type="date"
                class="fs-date-picker"
                .value=${this._selectedDate}
                max=${this._getTodayDateStr()}
                @change=${(e) => {
                  this._eventFilter = "all";
                  this._zoneOnlyFilter = false;
                  this._retainedOnlyFilter = false;
                  this._reviewSeverityFilter = "all";
                  this._timelineCursorTime = null;
                  this._loadedVodStart = null;
                  this._loadedVodEnd = null;
                  this._selectedDate = e.target.value;
                }}
              />
            </div>
            <button
              class="fs-icon-btn"
              title="Next day"
              aria-label="Next day"
              ?disabled=${isToday}
              @click=${() => this._shiftSelectedDate(1)}
            >
              <ha-ripple></ha-ripple>
              ${Icons.ChevronRight}
            </button>
            <button
              class="fs-icon-btn ${this._fetchingEvents ? 'spinning' : ''}"
              title="Refresh history"
              aria-label="Refresh history"
              @click=${() => this._fetchEvents(true)}
            >
              <ha-ripple></ha-ripple>
              ${Icons.RefreshCw}
            </button>
          </div>
        </div>

        <div class="fs-rail-body">
          ${isReviewsMode
            ? this._renderFullscreenReviewsList(camName, getMediaUrl, filteredReviews)
            : isEventsMode
              ? this._renderFullscreenEventsList(getMediaUrl, filteredEvents)
              : this._renderVerticalTimelineScrubber()}
        </div>

        ${this._historyMode === "timeline" ? html`
          <div class="fs-rail-actions">
            <div class="fs-timeline-legend">
              <span class="legend-item"><span class="legend-dot" style="background: #3b82f6;"></span>Person</span>
              <span class="legend-item"><span class="legend-dot" style="background: #f59e0b;"></span>Vehicle</span>
              <span class="legend-item"><span class="legend-dot" style="background: #10b981;"></span>Animal</span>
              <span class="legend-item"><span class="legend-dot" style="background: #ef4444;"></span>Motion</span>
              <span class="legend-item"><span class="legend-dot" style="background: color-mix(in srgb, var(--m3-primary) 35%, transparent);"></span>Rec</span>
            </div>
            <div class="fs-actions-row">
              <button class="fs-action-btn" title="Rewind 10s" @click=${() => this._skipTimeline(-10)}>
                <ha-ripple></ha-ripple>
                <ha-icon icon="mdi:rewind-10" style="--mdc-icon-size: 16px;"></ha-icon>
                <span>-10s</span>
              </button>
              <button class="fs-action-btn" title="Cycle Playback Speed" @click=${() => this._cyclePlaybackRate()}>
                <ha-ripple></ha-ripple>
                <span>${this._playbackRate}x</span>
              </button>
              <button class="fs-action-btn" title="Forward 10s" @click=${() => this._skipTimeline(10)}>
                <ha-ripple></ha-ripple>
                <span>+10s</span>
                <ha-icon icon="mdi:fast-forward-10" style="--mdc-icon-size: 16px;"></ha-icon>
              </button>
            </div>
          </div>
        ` : (activeItem ? html`
          <div class="fs-rail-actions">
            <div class="fs-actions-row">
              <button
                class="fs-action-btn icon-only"
                title="Newer clip"
                aria-label="Newer clip"
                ?disabled=${!canPrev}
                @click=${() => this._stepHistoryItem(-1)}
              >
                <ha-ripple></ha-ripple>
                ${Icons.SkipPrevious}
              </button>
              <button
                class="fs-action-btn icon-only"
                title="Older clip"
                aria-label="Older clip"
                ?disabled=${!canNext}
                @click=${() => this._stepHistoryItem(1)}
              >
                <ha-ripple></ha-ripple>
                ${Icons.SkipNext}
              </button>
              <button
                class="fs-action-btn"
                title="Cycle Playback Speed"
                @click=${() => this._cyclePlaybackRate()}
              >
                <ha-ripple></ha-ripple>
                ${Icons.PlaySpeed}
                <span>${this._playbackRate}x</span>
              </button>
              ${isReviewsMode ? html`
                <button
                  class="fs-action-btn ${activeItem.has_been_reviewed ? 'active' : ''}"
                  title="${activeItem.has_been_reviewed ? 'Mark Unreviewed' : 'Mark Reviewed'}"
                  @click=${() => this._toggleReviewViewed(activeItem)}
                >
                  <ha-ripple></ha-ripple>
                  ${activeItem.has_been_reviewed ? Icons.CheckCircle : Icons.CheckCircleOutline}
                  <span>${activeItem.has_been_reviewed ? 'Reviewed' : 'Read'}</span>
                </button>
              ` : ''}
              ${retainEventId ? html`
                <button
                  class="fs-action-btn ${isRetained ? 'active' : ''}"
                  title="${isRetained ? 'Remove Indefinite Retention' : 'Save Clip Indefinitely'}"
                  @click=${() => this._toggleEventRetain(retainEventId, isRetained)}
                >
                  <ha-ripple></ha-ripple>
                  ${isRetained ? Icons.Bookmark : Icons.BookmarkOutline}
                  <span>${isRetained ? 'Saved' : 'Save'}</span>
                </button>
              ` : ''}
            </div>
          </div>
        ` : '')}
      </aside>
    `;
  }

  _renderFullscreenReviewsList(camName, getMediaUrl, reviewsToRender = this._reviews) {
    const emptySvg = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='56'><rect width='100' height='56' fill='rgba(128,128,128,0.2)'/></svg>";
    return html`
      <div class="fs-clip-list" style="touch-action: pan-y;"
           @pointerdown=${(e) => e.stopPropagation()}
           @wheel=${(e) => e.stopPropagation()}
           @touchstart=${(e) => e.stopPropagation()}
           @touchmove=${(e) => e.stopPropagation()}
           @touchend=${(e) => e.stopPropagation()}
      >
        ${(!reviewsToRender || reviewsToRender.length === 0)
          ? html`<div class="fs-empty-state">${(this._reviews || []).length === 0 ? "No reviews recorded for this date." : "No reviews match current filter."}</div>`
          : ""}
        ${(reviewsToRender || []).map((rev) => {
          const d = new Date(rev.start_time * 1000);
          const timeStr = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
          const primaryObj = Array.isArray(rev.data?.objects) && rev.data.objects.length > 0 ? rev.data.objects[0] : "motion";
          const icon = primaryObj === 'person' ? Icons.User : primaryObj === 'car' ? Icons.Car : primaryObj === 'dog' ? Icons.Dog : Icons.Activity;
          const isActive = this._selectedReview?.id === rev.id;
          const isHovered = this._hoveredTileId === rev.id;
          const durationBadge = rev.end_time ? this._formatDuration(rev.end_time - rev.start_time) : "Live";
          const zoneBadge = Array.isArray(rev.data?.zones) && rev.data.zones.length > 0 ? formatSettingName(rev.data.zones[0]) : "";
          const aiTitle = rev.data?.metadata?.title;
          const caption = aiTitle || zoneBadge || formatSettingName(primaryObj);
          const staticThumb = getMediaUrl(rev.id, `${camName}/review_thumbnail.webp`);
          const thumbSrc = (isActive || isHovered) ? getMediaUrl(rev.id, "review_preview.gif") : staticThumb;

          return html`
            <button
              type="button"
              class="fs-clip-item ${isActive ? 'active' : ''} ${!rev.has_been_reviewed ? 'unreviewed' : ''}"
              @pointerenter=${() => { this._hoveredTileId = rev.id; }}
              @pointerleave=${() => { if (this._hoveredTileId === rev.id) this._hoveredTileId = null; }}
              @click=${() => {
                this._selectedReview = rev;
                this._timelineCursorTime = null;
              }}
            >
              <ha-ripple></ha-ripple>
              <div class="fs-clip-thumb">
                <img src="${thumbSrc}" @error=${(e) => { if (e.target.src !== staticThumb && !e.target.dataset.fb) { e.target.dataset.fb = "1"; e.target.src = staticThumb; } else { e.target.src = emptySvg; } }}/>
                <div class="timeline-duration-badge">${durationBadge}</div>
                ${!rev.has_been_reviewed ? html`<div class="tile-reviewed-dot" title="Unreviewed"></div>` : ''}
                <div class="timeline-badge">${icon}</div>
              </div>
              <div class="fs-clip-info">
                <div class="fs-clip-time-row">
                  <span class="fs-clip-time">${timeStr}</span>
                  <span class="severity-pill ${rev.severity === 'alert' ? 'alert' : 'detection'}">${rev.severity === 'alert' ? 'Alert' : 'Det'}</span>
                </div>
                <div class="fs-clip-caption" title="${caption}">${caption}</div>
              </div>
            </button>
          `;
        })}
      </div>
    `;
  }

  _renderFullscreenEventsList(getMediaUrl, eventsToRender = this._events) {
    const emptySvg = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='56'><rect width='100' height='56' fill='rgba(128,128,128,0.2)'/></svg>";
    return html`
      <div class="fs-clip-list" style="touch-action: pan-y;"
           @pointerdown=${(e) => e.stopPropagation()}
           @wheel=${(e) => e.stopPropagation()}
           @touchstart=${(e) => e.stopPropagation()}
           @touchmove=${(e) => e.stopPropagation()}
           @touchend=${(e) => e.stopPropagation()}
      >
        ${(!eventsToRender || eventsToRender.length === 0)
          ? html`<div class="fs-empty-state">${(this._events || []).length === 0 ? "No events recorded for this date." : "No events match current filter."}</div>`
          : ""}
        ${(eventsToRender || []).map((ev) => {
          const d = new Date(ev.start_time * 1000);
          const timeStr = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
          const icon = ev.label === 'person' ? Icons.User : ev.label === 'car' ? Icons.Car : ev.label === 'dog' ? Icons.Dog : Icons.Activity;
          const isActive = this._selectedEvent?.id === ev.id;
          const isHovered = this._hoveredTileId === ev.id;
          const durationBadge = ev.end_time ? this._formatDuration(ev.end_time - ev.start_time) : "Live";
          const rawSub = Array.isArray(ev.sub_label) ? ev.sub_label[0] : ev.sub_label;
          const zoneBadge = Array.isArray(ev.zones) && ev.zones.length > 0 ? formatSettingName(ev.zones[0]) : "";
          const caption = rawSub ? String(rawSub) : (zoneBadge || formatSettingName(ev.label));
          const staticThumb = getMediaUrl(ev.id, "thumbnail.jpg");
          const thumbSrc = (isActive || isHovered) ? getMediaUrl(ev.id, "event_preview.gif") : staticThumb;

          return html`
            <button
              type="button"
              class="fs-clip-item ${isActive ? 'active' : ''}"
              @pointerenter=${() => { this._hoveredTileId = ev.id; }}
              @pointerleave=${() => { if (this._hoveredTileId === ev.id) this._hoveredTileId = null; }}
              @click=${() => {
                this._selectedEvent = ev;
                this._timelineCursorTime = null;
              }}
            >
              <ha-ripple></ha-ripple>
              <div class="fs-clip-thumb">
                <img src="${thumbSrc}" @error=${(e) => { if (e.target.src !== staticThumb && !e.target.dataset.fb) { e.target.dataset.fb = "1"; e.target.src = staticThumb; } else { e.target.src = emptySvg; } }}/>
                <div class="timeline-duration-badge">${durationBadge}</div>
                ${ev.retain_indefinitely ? html`<div class="tile-status-badge" title="Saved indefinitely">${Icons.Bookmark}</div>` : ''}
                <div class="timeline-badge">${icon}</div>
              </div>
              <div class="fs-clip-info">
                <div class="fs-clip-time-row">
                  <span class="fs-clip-time">${timeStr}</span>
                </div>
                <div class="fs-clip-caption" title="${caption}">${caption}</div>
              </div>
            </button>
          `;
        })}
      </div>
    `;
  }

  _renderVerticalTimelineScrubber() {
    if (!this._events && !this._reviews) return html``;

    const { startOfDay } = this._getDateRange();
    const endOfDayExact = startOfDay + 86400;
    const fallbackTime = this._getDefaultTimelineTime(startOfDay);
    const activeItem = this._selectedReview || this._selectedEvent;
    const displayCursorTime = this._timelineCursorTime || (activeItem ? activeItem.start_time : fallbackTime);

    return html`
      <div class="fs-timeline-viewport">
        <div class="fs-fixed-playhead">
          <div class="fs-playhead-tooltip">${new Date(displayCursorTime * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div>
        </div>
        <div
          class="fs-timeline-scroll-area"
          id="fs-timeline-scroll-area"
          style="touch-action: pan-y;"
          @scroll=${this._onVerticalTimelineScroll}
          @pointerdown=${(e) => {
            e.stopPropagation();
            this._isPointerDown = true;
            this._dragStartY = e.clientY;
            this._dragStartScrollY = e.currentTarget.scrollTop;
            if (e.pointerType === 'mouse') e.currentTarget.setPointerCapture(e.pointerId);
          }}
          @pointermove=${(e) => {
            e.stopPropagation();
            if (this._isPointerDown && e.pointerType === 'mouse') {
              e.currentTarget.scrollTop = this._dragStartScrollY - (e.clientY - this._dragStartY);
            }
          }}
          @pointerup=${(e) => {
            e.stopPropagation();
            this._isPointerDown = false;
            if (e.pointerType === 'mouse') e.currentTarget.releasePointerCapture(e.pointerId);
          }}
          @pointercancel=${(e) => {
            e.stopPropagation();
            this._isPointerDown = false;
          }}
          @wheel=${(e) => {
            e.stopPropagation();
            this._isUserScrolling = true;
            clearTimeout(this._wheelTimeout);
            this._wheelTimeout = setTimeout(() => (this._isUserScrolling = false), 200);
          }}
          @touchstart=${(e) => {
            e.stopPropagation();
            this._isUserScrolling = true;
          }}
          @touchmove=${(e) => {
            e.stopPropagation();
          }}
          @touchend=${(e) => {
            e.stopPropagation();
            setTimeout(() => (this._isUserScrolling = false), 500);
          }}
        >
          <div class="fs-timeline-spacer"></div>
          <div class="fs-timeline-track">
            <div class="fs-timeline-bar">
              ${(this._dayRecordings || []).map((span) => {
                const top = Math.max(0, Math.min(100, ((endOfDayExact - span.end) / 86400) * 100));
                const bottomPct = Math.max(top, Math.min(100, ((endOfDayExact - span.start) / 86400) * 100));
                const height = Math.max(0.1, bottomPct - top);
                return html`<div class="fs-timeline-coverage-block" style="top: ${top}%; height: ${height}%;"></div>`;
              })}
              ${(this._events || []).map((ev) => {
                const evEnd = ev.end_time || ev.start_time + 10;
                const top = Math.max(0, Math.min(100, ((endOfDayExact - evEnd) / 86400) * 100));
                const bottomPct = Math.max(top, Math.min(100, ((endOfDayExact - ev.start_time) / 86400) * 100));
                const height = Math.max(0.2, bottomPct - top);
                const color = ev.label === 'person' ? '#3b82f6' : ev.label === 'car' ? '#f59e0b' : ev.label === 'dog' ? '#10b981' : '#ef4444';
                return html`<div class="fs-timeline-event-block" style="top: ${top}%; height: ${height}%; background: ${color};"></div>`;
              })}
            </div>
            ${Array.from({ length: 25 }).map((_, i) => {
              const topPct = ((24 - i) / 24) * 100;
              return html`
                <div class="fs-time-marker-tick" style="top: ${topPct}%"></div>
                <div class="fs-time-marker" style="top: ${topPct}%">
                  ${i === 0 || i === 24 ? '12am' : i === 12 ? '12pm' : i > 12 ? `${i - 12}pm` : `${i}am`}
                </div>
              `;
            })}
          </div>
          <div class="fs-timeline-spacer"></div>
        </div>
      </div>
    `;
  }

  async _setupTimelineVideo(requestedTime = null) {
    const reqId = ++this._timelineVideoAbort;
    await this.updateComplete;
    if (reqId !== this._timelineVideoAbort || this._activeTab !== "history" || this._historyMode !== "timeline") {
      return;
    }
    const videoEl = this.shadowRoot?.querySelector("#history-video-timeline");
    if (!videoEl) return;

    const { camName, clientId } = this._getFrigateCameraInfo();
    const { startOfDay } = this._getDateRange();
    const now = Math.floor(Date.now() / 1000);

    if (startOfDay > now) {
      this._loadingVod = false;
      this._showToast("Cannot load future dates.");
      return;
    }

    let targetTime = requestedTime || this._timelineCursorTime || this._getDefaultTimelineTime(startOfDay);
    if (targetTime > now) {
      targetTime = Math.max(startOfDay, now - 60);
    }

    // Hour-aligned VOD window (matching Frigate UI) for fast native scrubbing & avoiding mid-segment clipFrom edges
    const hourStart = Math.max(startOfDay, Math.floor(targetTime / 3600) * 3600);
    let hourEnd = Math.min(now, hourStart + 3600);
    if (hourEnd <= hourStart) {
      hourEnd = Math.min(now, hourStart + 60);
    }
    if (hourStart > now) {
      this._loadingVod = false;
      this._showToast("Cannot load future recordings.");
      return;
    }

    this._loadedVodStart = hourStart;
    this._loadedVodEnd = hourEnd;
    this._loadingVod = true;

    const rawVodUrl = `/api/frigate/${clientId}/vod/${camName}/start/${hourStart}/end/${hourEnd}/master.m3u8`;
    const rawNativeUrl = `/api/frigate/${clientId}/vod/${camName}/start/${hourStart}/end/${hourEnd}/index.m3u8`;
    const [vodUrl, nativeVodUrl] = await Promise.all([
      this._signFrigateUrl(rawVodUrl),
      this._signFrigateUrl(rawNativeUrl),
    ]);
    if (reqId !== this._timelineVideoAbort || !videoEl.isConnected || this._activeTab !== "history" || this._historyMode !== "timeline") {
      return;
    }

    const offset = Math.max(0, targetTime - hourStart);
    this._destroyTimelineHls();

    await this._attachVodStream(videoEl, {
      vodUrl,
      nativeVodUrl,
      startPosition: offset,
      isTimeline: true,
      isStale: () => reqId !== this._timelineVideoAbort || !videoEl.isConnected,
    });
  }

  // --- TAB: DETECTION ---
  _renderDetectionTab() {
    const hasFrigate = this._entities.frigate_detect || this._entities.frigate_recordings || this._entities.frigate_snapshots || this._entities.frigate_last_face;
    const hasReolinkAI =
      this._entities.sens_person ||
      this._entities.sens_vehicle ||
      this._entities.sens_animal ||
      this._entities.sens_motion ||
      this._entities.auto_track_method ||
      this._entities.siren_event ||
      this._entities.email_event ||
      this._entities.push_notif;
    const lastFaceState = this._entities.frigate_last_face ? this.hass.states[this._entities.frigate_last_face]?.state : null;

    return html`
      ${hasFrigate ? html`
        <div class="card-panel" style="margin-bottom: 16px;">
          <h4 class="panel-header">Frigate NVR Controls</h4>
          ${this._renderToggleRow(this._entities.frigate_detect, "Detect")}
          ${this._renderToggleRow(this._entities.frigate_motion, "Motion")}
          ${this._renderToggleRow(this._entities.frigate_recordings, "Recordings")}
          ${this._renderToggleRow(this._entities.frigate_snapshots, "Snapshots")}
          ${this._renderToggleRow(this._entities.frigate_review_alerts, "Review Alerts")}
          ${this._renderToggleRow(this._entities.frigate_review_detections, "Review Detections")}
          ${this._entities.frigate_last_face ? html`
            <div class="diag-row">
              <span style="font-size: 14px; font-weight: 500;">Last Recognized Face</span>
              <span style="font-size: 14px; font-weight: 600; color: var(--secondary-text-color);">${lastFaceState || "None"}</span>
            </div>
          ` : ''}
        </div>
      ` : ""}

      ${hasReolinkAI ? html`
        <div class="card-panel">
          <h4 class="panel-header">Camera On-Device AI (Reolink)</h4>
          ${this._renderSliderRow(this._entities.sens_person, "Person Sensitivity", Icons.User)}
          ${this._renderSliderRow(this._entities.sens_vehicle, "Vehicle Sensitivity", Icons.Car)}
          ${this._renderSliderRow(this._entities.sens_animal, "Animal Sensitivity", Icons.Dog)}
          ${this._renderSliderRow(this._entities.sens_motion, "Standard Motion Sensitivity", Icons.Activity)}

          ${(this._entities.auto_track_method || this._entities.siren_event || this._entities.email_event || this._entities.push_notif) ? html`
            <div class="spacer"></div>
            <h4 class="panel-header">Camera Tracking & Reactions</h4>
            ${this._renderSelectRow(this._entities.auto_track_method, "Auto Track Method")}
            ${this._renderToggleRow(this._entities.siren_event, "Siren on Event")}
            ${this._renderToggleRow(this._entities.email_event, "Email on Event")}
            ${this._renderToggleRow(this._entities.push_notif, "Push Notifications")}
          ` : ''}
        </div>
      ` : ""}
      ${this._renderPopup(this._entities.auto_track_method, "Auto Track Method")}
    `;
  }

  // --- TAB: SETTINGS ---
  _renderSettingsTab() {
    return html`
      <div class="card-panel" style="margin-bottom: 16px;">
        <h4 class="panel-header">Illumination & Vision</h4>
        ${this._renderSelectRow(this._entities.day_night_mode, "Day / Night Mode")}
        ${this._renderSelectRow(this._entities.floodlight_mode, "Floodlight Mode")}
        ${this._renderSelectRow(this._entities.floodlight_event_mode, "Floodlight Event Mode")}
        ${this._renderToggleRow(this._entities.ir_lights, "Infrared Lights in Night Mode")}
      </div>

      <div class="card-panel">
        <h4 class="panel-header">System & Recording</h4>
        ${this._renderToggleRow(this._entities.record, "Continuous Recording")}
        ${this._renderToggleRow(this._entities.record_audio, "Record Audio")}
        ${this._renderToggleRow(this._entities.ftp_upload, "FTP Upload")}
        ${this._renderToggleRow(this._entities.status_led, "Status LED")}
        ${this._renderSliderRow(this._entities.volume, "Speaker Volume")}
        ${this._renderSliderRow(this._entities.guard_time, "Guard Return Time")}
        ${this._renderUpdateRow(this._entities.firmware, "Firmware Status")}
        
        <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 10px;">
          ${this._entities.ptz_calibrate ? html`
            <button
              class="action-btn secondary ${this._btnStates['ptz_cal'] === 'confirm' ? 'btn-confirm' : this._btnStates['ptz_cal'] === 'success' ? 'btn-success' : ''}"
              style="width: 100%;"
              @click=${() => this._handleSafeAction('ptz_cal', this._entities.ptz_calibrate)}
            >
              <ha-ripple></ha-ripple>
              ${this._btnStates['ptz_cal'] === 'confirm' ? 'Confirm Calibration?' : this._btnStates['ptz_cal'] === 'success' ? 'Calibration Started!' : 'Calibrate PTZ'}
            </button>
          ` : ''}

          ${this._entities.restart ? html`
            <button
              class="action-btn secondary ${this._btnStates['restart'] === 'confirm' ? 'btn-confirm' : this._btnStates['restart'] === 'success' ? 'btn-success' : ''}"
              style="width: 100%; color: var(--error-color, #ef4444); border-color: rgba(239, 68, 68, 0.3);"
              @click=${() => this._handleSafeAction('restart', this._entities.restart)}
            >
              <ha-ripple></ha-ripple>
              <ha-icon icon="mdi:restart" style="margin-right: 6px; --mdc-icon-size: 18px;"></ha-icon>
              ${this._btnStates['restart'] === 'confirm' ? 'Confirm Restart Camera?' : this._btnStates['restart'] === 'success' ? 'Restarting Camera...' : 'Restart Camera'}
            </button>
          ` : ''}
        </div>
      </div>

      ${this._renderPopup(this._entities.day_night_mode, "Day / Night Mode")}
      ${this._renderPopup(this._entities.floodlight_mode, "Floodlight Mode")}
      ${this._renderPopup(this._entities.floodlight_event_mode, "Floodlight Event Mode")}
    `;
  }

  _renderUpdateRow(entity_id, label) {
    if (!entity_id) return "";
    const ent = this.hass.states[entity_id];
    if (!ent) return "";
    const hasUpdate = ent.state === "on";
    const installed = ent.attributes?.installed_version || "";
    const latest = ent.attributes?.latest_version || "";

    return html`
      <div class="diag-row">
        <div style="display: flex; flex-direction: column;">
          <span style="font-size: 14px; font-weight: 500;">${label}</span>
          ${installed ? html`<span style="font-size: 11px; color: var(--secondary-text-color);">Installed: v${installed}</span>` : ""}
        </div>
        <div>
          ${hasUpdate
            ? html`<span class="firmware-badge update">Update Available (${latest})</span>`
            : html`<span class="firmware-badge current">Up to date</span>`
          }
        </div>
      </div>
    `;
  }

  // --- UI COMPONENT HELPERS ---
  _renderToggleRow(entity_id, label) {
    if (!entity_id) return "";
    const ent = this.hass.states[entity_id];
    if (!ent) return "";
    const isActive = ent.state === "on";

    return html`
      <div class="diag-row">
        <span style="font-size: 14px; font-weight: 500;">${label}</span>
        <button class="toggle-btn ${isActive ? "active" : ""}" @click=${() => this._toggleSwitch(entity_id, ent.state)}>
          <div class="toggle-thumb ${isActive ? "active" : ""}"></div>
        </button>
      </div>
    `;
  }

  _renderSliderRow(entity_id, label, iconHtml = null) {
    if (!entity_id) return "";
    const ent = this.hass.states[entity_id];
    if (!ent) return "";

    const min = Number(ent.attributes?.min ?? 0);
    const max = Number(ent.attributes?.max ?? 100);
    const step = Number(ent.attributes?.step ?? 1);
    const currentVal = this._sliderVals[entity_id] !== undefined ? this._sliderVals[entity_id] : ent.state;
    const numVal = Number(currentVal);
    const pct = max > min && !isNaN(numVal) ? Math.max(0, Math.min(100, ((numVal - min) / (max - min)) * 100)) : 0;

    return html`
      <div class="slider-row">
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
          <span style="font-size: 14px; font-weight: 500; display:flex; align-items:center; gap:8px;">${iconHtml || ""} ${label}</span>
          <span class="slider-value">${currentVal}</span>
        </div>
        <div class="m3e-slider-wrap" style="--slider-pct: ${pct}%;">
          <div class="m3e-slider-track" aria-hidden="true">
            <div class="m3e-slider-active"></div>
            <div class="m3e-slider-handle"></div>
            <div class="m3e-slider-inactive"></div>
          </div>
          <input
            type="range"
            class="m3e-slider-input"
            min="${min}"
            max="${max}"
            step="${step}"
            .value=${currentVal}
            @input=${(e) => { this._sliderVals[entity_id] = e.target.value; this.requestUpdate(); }}
            @change=${() => this._commitSlider(entity_id, entity_id)}
          />
        </div>
      </div>
    `;
  }

  _renderSelectRow(entity_id, label) {
    if (!entity_id) return "";
    const ent = this.hass.states[entity_id];
    if (!ent) return "";

    return html`
      <div class="diag-row diag-row-clickable" style="cursor: pointer;" @click=${() => (this._activePopup = entity_id)}>
        <ha-ripple></ha-ripple>
        <span style="font-size: 14px; font-weight: 500;">${label}</span>
        <div style="display: flex; align-items: center; gap: 8px; color: var(--secondary-text-color);">
          <span style="font-size: 14px; font-weight: 600; text-transform: capitalize;">${formatSettingName(ent.state)}</span>
          ${Icons.ChevronRight}
        </div>
      </div>
    `;
  }

  _renderPopup(entity_id, title) {
    if (this._activePopup !== entity_id) return "";
    const ent = this.hass.states[entity_id];
    if (!ent || !ent.attributes.options) return "";

    return html`
      <div class="modal-overlay" @click=${() => (this._activePopup = null)}>
        <div class="modal-content" role="dialog" aria-modal="true" aria-label=${title} @click=${(e) => e.stopPropagation()}>
          <div class="modal-header">
            <button type="button" class="close-button" @click=${() => (this._activePopup = null)} aria-label="Close" title="Close">
              <ha-ripple></ha-ripple>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
            <h3>${title}</h3>
          </div>
          <div class="modal-body">
            ${ent.attributes.options.map((opt) => html`
                <button type="button" class="modal-opt-btn ${ent.state === opt ? "active" : ""}" @click=${() => { this._setSelect(entity_id, opt); this._activePopup = null; }}>
                  <ha-ripple></ha-ripple>
                  <span>${formatSettingName(opt)}</span>
                  ${ent.state === opt ? Icons.Check : ""}
                </button>
              `)}
          </div>
        </div>
      </div>
    `;
  }

  // --- CSS STYLES ---
  static get styles() {
    return css`
      :host {
        display: block;
        font-family: var(--ha-font-family-body, var(--font-family, inherit));

        /* Material 3 Expressive Surface Hierarchy (Nerwyn Material You v5 + HA fallbacks) */
        --m3-surface-low: var(--md-sys-color-surface-container-low, var(--card-background-color, #fff));
        --m3-surface: var(--md-sys-color-surface-container, rgba(128, 128, 128, 0.08));
        --m3-surface-high: var(--md-sys-color-surface-container-high, rgba(128, 128, 128, 0.12));
        --m3-surface-highest: var(--md-sys-color-surface-container-highest, rgba(128, 128, 128, 0.16));
        --m3-on-surface: var(--md-sys-color-on-surface, var(--primary-text-color));
        --m3-on-surface-variant: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
        --m3-outline: var(--md-sys-color-outline, var(--secondary-text-color, #79747e));
        --m3-outline-variant: var(--md-sys-color-outline-variant, var(--divider-color, rgba(128, 128, 128, 0.22)));

        /* Material 3 Accent Roles */
        --m3-primary: var(--md-sys-color-primary, var(--primary-color, #03a9f4));
        --m3-on-primary: var(--md-sys-color-on-primary, var(--text-primary-color, #fff));
        --m3-primary-container: var(--md-sys-color-primary-container, color-mix(in srgb, var(--m3-primary) 18%, transparent));
        --m3-on-primary-container: var(--md-sys-color-on-primary-container, var(--m3-primary));
        --m3-secondary-container: var(--md-sys-color-secondary-container, color-mix(in srgb, var(--m3-primary) 14%, var(--m3-surface-high)));
        --m3-on-secondary-container: var(--md-sys-color-on-secondary-container, var(--m3-on-surface));
        --m3-tertiary: var(--md-sys-color-tertiary, #9333ea);
        --m3-tertiary-container: var(--md-sys-color-tertiary-container, color-mix(in srgb, var(--m3-tertiary) 18%, transparent));
        --m3-on-tertiary-container: var(--md-sys-color-on-tertiary-container, var(--m3-tertiary));
        --m3-error: var(--md-sys-color-error, var(--error-color, #dc2626));
        --m3-error-container: var(--md-sys-color-error-container, color-mix(in srgb, var(--m3-error) 18%, transparent));
        --m3-on-error-container: var(--md-sys-color-on-error-container, var(--m3-error));

        /* Harmonized Semantic Colors */
        --m3-good: var(--success-color, #16a34a);
        --m3-warn: var(--warning-color, #d97706);
        --m3-danger: var(--error-color, #dc2626);
        --m3-info: var(--info-color, #0284c7);

        /* Material 3 Expressive Shape Scale */
        --m3-radius-card: var(--ha-card-border-radius, var(--md-sys-shape-corner-extra-large, 28px));
        --m3-radius-inner: clamp(16px, calc(var(--ha-card-border-radius, 28px) - 8px), 20px);
        --m3-radius-lg: var(--md-sys-shape-corner-large, 16px);
        --m3-radius-md: var(--md-sys-shape-corner-medium, 12px);
        --m3-radius-sm: var(--md-sys-shape-corner-small, 8px);
        --m3-radius-full: var(--md-sys-shape-corner-full, 9999px);

        /* Material 3 Expressive Spring Motion */
        --m3-spatial-fast: var(--md-sys-motion-expressive-spatial-fast, 350ms cubic-bezier(0.42, 1.67, 0.21, 0.90));
        --m3-spatial-default: var(--md-sys-motion-expressive-spatial-default, 500ms cubic-bezier(0.38, 1.21, 0.22, 1.00));
        --m3-effects-fast: var(--md-sys-motion-expressive-effects-fast, 150ms cubic-bezier(0.31, 0.94, 0.34, 1.00));
        --m3-effects-default: var(--md-sys-motion-expressive-effects-default, 200ms cubic-bezier(0.34, 0.80, 0.34, 1.00));

        /* State Layers & Focus */
        --m3-state-hover: color-mix(in srgb, var(--m3-on-surface) 8%, transparent);
        --m3-state-press: color-mix(in srgb, var(--m3-on-surface) 12%, transparent);
        --m3-focus-ring: var(--wa-focus-ring, 3px solid var(--md-sys-color-secondary, var(--m3-primary)));
      }

      button:focus-visible,
      a:focus-visible,
      input:focus-visible,
      .compact-view:focus-visible,
      .timeline-node:focus-visible,
      .diag-row:focus-visible,
      .fs-clip-item:focus-visible,
      .fs-icon-btn:focus-visible,
      .fs-action-btn:focus-visible {
        outline: var(--m3-focus-ring);
        outline-offset: 2px;
      }

      ha-card {
        border-radius: var(--m3-radius-card);
        background: var(--ha-card-background, var(--m3-surface-low));
        box-shadow: var(--ha-card-box-shadow, var(--md-sys-elevation-level1, 0 2px 4px rgba(0, 0, 0, 0.1)));
        overflow: hidden;
        color: var(--m3-on-surface);
      }

      /* WEBRTC CUSTOMIZATION & OVERLAYS */
      .webrtc-wrapper {
        position: relative;
        width: 100%;
        height: 100%;
        background: #000;
      }
      .compact-view .webrtc-wrapper {
        position: absolute;
        inset: 0;
      }
      .webrtc-slot {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: #000;
        transition: opacity 0.12s ease;
      }
      .webrtc-slot.is-active {
        opacity: 1;
        z-index: 2;
      }
      .webrtc-slot.is-standby {
        opacity: 0;
        z-index: 1;
        pointer-events: none;
      }
      .webrtc-stream {
        width: 100%;
        height: 100%;
        --webrtc-camera-padding: 0px; 
        pointer-events: none; /* Prevents WebRTC from intercepting clicks so auto-unmute works */
      }
      webrtc-camera::part(video) {
        object-fit: cover;
      }
      
      .lens-toggle {
        position: absolute;
        bottom: 12px;
        right: 12px;
        pointer-events: auto;
        background: rgba(0, 0, 0, 0.64);
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: var(--m3-radius-full);
        padding: 6px 12px;
        font-size: var(--md-sys-typescale-label-medium-size, 12px);
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        backdrop-filter: blur(4px);
        transition: background var(--m3-effects-fast), border-color var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
        z-index: 3;
      }
      .lens-toggle:active {
        background: rgba(0, 0, 0, 0.84);
        border-radius: var(--m3-radius-sm);
        transform: scale(0.95);
      }
      .lens-toggle.quality-4k {
        background: color-mix(in srgb, var(--m3-info) 82%, #000);
        border-color: color-mix(in srgb, var(--m3-info) 55%, #fff);
      }

      .live-br-controls {
        position: absolute;
        bottom: 12px;
        right: 12px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;
        z-index: 6;
        pointer-events: none;
      }
      .live-br-row {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .live-br-controls .lens-toggle,
      .live-br-controls .mic-toggle-btn {
        position: static;
      }

      .overlay-icon-btn {
        position: absolute;
        pointer-events: auto;
        background: rgba(0, 0, 0, 0.64);
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: var(--m3-radius-full);
        width: 38px;
        height: 38px;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(4px);
        cursor: pointer;
        z-index: 6;
        transition: background var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
      }
      .overlay-icon-btn:active {
        transform: scale(0.92);
        border-radius: var(--m3-radius-md);
        background: rgba(0, 0, 0, 0.84);
      }
      .live-fs-btn {
        top: 12px;
        right: 12px;
      }
      .live-mute-btn {
        bottom: 12px;
        left: 12px;
      }

      .mic-live-banner {
        position: absolute;
        top: 12px;
        left: 12px;
        z-index: 6;
        pointer-events: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 10px;
        border-radius: var(--m3-radius-full);
        background: color-mix(in srgb, var(--m3-danger) 90%, #000);
        color: #ffffff;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.03em;
        backdrop-filter: blur(4px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
      }
      .mic-live-dot {
        width: 7px;
        height: 7px;
        border-radius: var(--m3-radius-full);
        background: #ffffff;
        animation: pulse-mic 1.5s infinite;
      }

      .mic-toggle-btn {
        position: absolute;
        bottom: 52px;
        right: 12px;
        background: rgba(0, 0, 0, 0.64);
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: var(--m3-radius-full);
        width: 44px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(4px);
        cursor: pointer;
        z-index: 5;
        transition: background var(--m3-effects-fast), border-color var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
        pointer-events: auto;
      }
      .mic-toggle-btn:active {
        transform: scale(0.92);
        border-radius: var(--m3-radius-md);
      }
      .mic-toggle-btn.mic-active {
        background: color-mix(in srgb, var(--m3-danger) 90%, #000);
        border-color: var(--m3-danger);
        box-shadow: 0 0 12px color-mix(in srgb, var(--m3-danger) 60%, transparent);
        animation: pulse-mic 2s infinite;
      }

      @keyframes pulse-mic {
        0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.6); }
        70% { box-shadow: 0 0 0 8px rgba(239, 68, 68, 0); }
        100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
      }
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }

      /* FULLSCREEN VIDEO SUPPORT & LANDSCAPE PTZ OVERLAY */
      .camera-box:fullscreen, .camera-box:-webkit-full-screen, .camera-box.pseudo-fullscreen,
      .history-player:fullscreen, .history-player:-webkit-full-screen, .history-player.pseudo-fullscreen,
      ha-camera-stream:fullscreen, ha-camera-stream:-webkit-full-screen,
      webrtc-camera:fullscreen, webrtc-camera:-webkit-full-screen,
      video:fullscreen, video:-webkit-full-screen {
        position: fixed !important;
        inset: 0 !important;
        z-index: 9999 !important;
        width: 100vw !important;
        height: 100vh !important;
        max-width: 100vw !important;
        max-height: 100vh !important;
        border-radius: 0 !important;
        aspect-ratio: unset !important;
        background: #000;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 !important;
        padding: 0 !important;
      }

      .camera-box:fullscreen ha-camera-stream, .camera-box:-webkit-full-screen ha-camera-stream,
      .camera-box:fullscreen webrtc-camera, .camera-box:-webkit-full-screen webrtc-camera,
      .camera-box.pseudo-fullscreen ha-camera-stream, .camera-box.pseudo-fullscreen webrtc-camera {
        width: 100vw !important;
        height: 100vh !important;
        position: absolute !important;
        inset: 0 !important;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .camera-box:fullscreen .webrtc-slot.is-active,
      .camera-box:-webkit-full-screen .webrtc-slot.is-active,
      .camera-box.pseudo-fullscreen .webrtc-slot.is-active {
        opacity: 1;
        z-index: 2;
      }
      .camera-box:fullscreen .webrtc-slot.is-standby,
      .camera-box:-webkit-full-screen .webrtc-slot.is-standby,
      .camera-box.pseudo-fullscreen .webrtc-slot.is-standby {
        opacity: 0;
        z-index: 1;
        pointer-events: none;
      }

      .camera-box:fullscreen .full-stream, .camera-box:-webkit-full-screen .full-stream,
      .camera-box.pseudo-fullscreen .full-stream,
      .history-player:fullscreen .full-stream, .history-player:-webkit-full-screen .full-stream,
      .history-player.pseudo-fullscreen .full-stream {
        object-fit: contain !important;
        width: 100% !important;
        height: 100% !important;
        max-width: 100%;
        max-height: 100%;
      }

      /* Fade Out Mechanics for FS Controls (PTZ, Lens, & Mic) */
      .fs-control-fade {
        transition: opacity 0.4s ease;
      }
      .camera-box:fullscreen .fs-control-fade, 
      .camera-box:-webkit-full-screen .fs-control-fade,
      .camera-box.pseudo-fullscreen .fs-control-fade {
        opacity: 0.45;
      }
      .camera-box:fullscreen .fs-control-fade.fs-hidden, 
      .camera-box:-webkit-full-screen .fs-control-fade.fs-hidden,
      .camera-box.pseudo-fullscreen .fs-control-fade.fs-hidden,
      .camera-box:fullscreen .fs-control-fade.fs-hidden *, 
      .camera-box:-webkit-full-screen .fs-control-fade.fs-hidden *,
      .camera-box.pseudo-fullscreen .fs-control-fade.fs-hidden * {
        opacity: 0;
        pointer-events: none;
      }
      .camera-box:fullscreen .fs-control-fade:hover,
      .camera-box:-webkit-full-screen .fs-control-fade:hover,
      .camera-box.pseudo-fullscreen .fs-control-fade:hover,
      .camera-box:fullscreen .fs-control-fade:active,
      .camera-box:-webkit-full-screen .fs-control-fade:active,
      .camera-box.pseudo-fullscreen .fs-control-fade:active {
        opacity: 0.95 !important;
      }

      /* Landscape Fullscreen PTZ Overlay */
      .landscape-ptz-overlay {
        display: none;
        position: absolute;
        right: 32px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 9999;
        gap: 20px;
        align-items: center;
        pointer-events: auto; /* Ensures it works over the video */
        touch-action: none;
      }
      .camera-box:fullscreen .landscape-ptz-overlay,
      .camera-box:-webkit-full-screen .landscape-ptz-overlay,
      .camera-box.pseudo-fullscreen .landscape-ptz-overlay {
        display: flex;
      }

      .fs-dpad-container {
        display: grid;
        grid-template-columns: 54px 54px 54px;
        grid-template-rows: 54px 54px 54px;
        gap: 6px;
        background: rgba(18, 18, 18, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 50%;
        padding: 12px;
        touch-action: none;
      }
      .fs-dpad-btn {
        width: 54px;
        height: 54px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.15);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        touch-action: none;
        user-select: none;
        transition: background 0.2s, transform 0.1s;
      }
      .fs-dpad-btn:active {
        background: rgba(255, 255, 255, 0.35);
        transform: scale(0.92);
      }
      .fs-dpad-up { grid-column: 2; grid-row: 1; }
      .fs-dpad-left { grid-column: 1; grid-row: 2; }
      .fs-dpad-right { grid-column: 3; grid-row: 2; }
      .fs-dpad-down { grid-column: 2; grid-row: 3; }

      .fs-zoom-panel {
        background: rgba(18, 18, 18, 0.85);
        border-radius: 24px;
        padding: 16px 12px;
        height: 180px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        color: white;
        border: 1px solid rgba(255, 255, 255, 0.15);
        touch-action: none;
      }
      .fs-zoom-panel input[type="range"] {
        -webkit-appearance: slider-vertical;
        height: 120px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        outline: none;
        accent-color: var(--primary-color, #2563eb);
      }

      /* STREAM SWITCHING OVERLAY */
      .stream-switching-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        color: #ffffff;
        font-size: 14px;
        font-weight: 500;
        z-index: 4;
        pointer-events: none;
        animation: fadeIn 0.15s ease;
      }
      .lens-toggle.disabled, .lens-toggle[disabled] {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }

      /* SNACKBAR NOTIFICATION */
      .toast {
        position: absolute;
        bottom: 16px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: var(--md-sys-color-inverse-surface, #313033);
        color: var(--md-sys-color-inverse-on-surface, #f4eff4);
        padding: 12px 16px;
        border-radius: 4px;
        font-size: var(--md-sys-typescale-body-medium-size, 0.875rem);
        font-weight: 500;
        pointer-events: none;
        opacity: 0;
        transition: opacity var(--m3-effects-default), transform var(--m3-spatial-fast);
        z-index: 100;
        display: flex;
        align-items: center;
        gap: 8px;
        max-width: calc(100% - 32px);
        box-sizing: border-box;
        box-shadow: var(--md-sys-elevation-level3, 0 4px 12px rgba(0, 0, 0, 0.25));
      }
      .toast.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }

      /* --- NEW COMPACT VIEW (MAIN CARD) --- */
      .compact-view {
        position: relative;
        width: 100%;
        aspect-ratio: 16/9;
        border-radius: var(--m3-radius-card);
        overflow: hidden;
        cursor: pointer;
        background: #000;
        box-shadow: var(--ha-card-box-shadow, var(--md-sys-elevation-level1, 0 2px 4px rgba(0, 0, 0, 0.1)));
      }
      .offline-placeholder {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.72);
        font-size: 14px;
        z-index: 1;
      }
      .compact-stream {
        width: 100%;
        height: 100%;
        object-fit: cover;
        pointer-events: none;
      }
      
      /* Slightly scale ha-camera-stream specifically to crop 1px flexbox/grid browser rounding borders */
      ha-camera-stream.compact-stream {
        transform: scale(1.02);
      }

      .compact-overlay {
        position: absolute;
        inset: 0;
        z-index: 3;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 12px 16px;
        background: linear-gradient(to bottom, rgba(0, 0, 0, 0.7) 0%, transparent 30%, transparent 70%, rgba(0, 0, 0, 0.7) 100%);
        pointer-events: none;
      }
      .compact-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
      }
      .compact-title {
        font-family: var(--ha-font-family-heading, var(--font-family, inherit));
        color: #ffffff;
        font-size: var(--md-sys-typescale-title-medium-size, 16px);
        font-weight: var(--md-sys-typescale-emphasized-title-medium-weight, 600);
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
      }
      .compact-badges {
        display: flex;
        gap: 6px;
      }
      .overlay-badge {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: var(--m3-radius-full);
        background: rgba(255, 255, 255, 0.16);
        backdrop-filter: blur(4px);
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      }
      .overlay-badge svg {
        width: 14px;
        height: 14px;
      }
      .compact-footer {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
      }
      .compact-status {
        display: flex;
        align-items: center;
        color: rgba(255, 255, 255, 0.92);
        font-size: 12px;
        font-weight: 500;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
      }
      .status-dot {
        width: 8px;
        height: 8px;
        border-radius: var(--m3-radius-full);
        background: var(--m3-good);
        margin-right: 6px;
        box-shadow: 0 0 6px var(--m3-good);
      }
      .status-dot.offline {
        background: var(--m3-danger);
        box-shadow: 0 0 6px var(--m3-danger);
      }

      /* --- POPUP CONTAINER & STATUS BAR --- */
      .sheet-content {
        position: relative;
        width: 100%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        color: var(--m3-on-surface);
      }

      /* --- PSEUDO FULLSCREEN PARENT OVERRIDES --- */
      .sheet-content.pseudo-fs-parent {
        transform: none !important;
        transition: none !important;
        max-width: 100vw !important;
        max-height: 100vh !important;
        width: 100vw !important;
        height: 100vh !important;
        border-radius: 0 !important;
        overflow: visible !important;
        background: #000 !important;
      }
      .sheet-content.pseudo-fs-parent .header,
      .sheet-content.pseudo-fs-parent .nav {
        display: none !important;
      }
      .sheet-content.pseudo-fs-parent .content-area {
        padding: 0 !important;
        overflow: hidden !important;
      }

      .sheet-container {
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .header {
        padding: 12px 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid var(--m3-outline-variant);
        margin-bottom: 12px;
        flex-shrink: 0;
        gap: 12px;
      }
      .header-left {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .header-right {
        flex-shrink: 0;
      }
      .popup-status-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      .popup-status-row .status-dot {
        margin-right: 0;
      }
      .popup-status-text {
        color: var(--m3-on-surface-variant);
        font-size: var(--md-sys-typescale-body-medium-size, 13px);
        font-weight: 500;
      }
      .face-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border-radius: var(--m3-radius-full);
        font-size: 11px;
        font-weight: 600;
        background: var(--m3-primary-container);
        color: var(--m3-on-primary-container);
      }
      .face-pill svg {
        width: 12px;
        height: 12px;
      }

      .status-chip {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: var(--m3-radius-full);
        background: var(--m3-surface-high);
        color: var(--m3-on-surface-variant);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 55%, transparent);
        transition: background var(--m3-effects-default), color var(--m3-effects-default), border-color var(--m3-effects-default);
      }
      .status-chip svg {
        width: 14px;
        height: 14px;
      }

      .nav {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 2px;
        padding: 0 16px 12px 16px;
        margin-bottom: 12px;
        border-bottom: 1px solid var(--m3-outline-variant);
        width: 100%;
        flex-shrink: 0;
        box-sizing: border-box;
      }
      .nav-btn {
        position: relative;
        overflow: hidden;
        min-width: 0;
        min-height: 40px;
        padding: 8px 4px;
        border-radius: 8px;
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 45%, transparent);
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        background: var(--m3-surface-highest);
        color: var(--m3-on-surface-variant);
        font-family: inherit;
        text-align: center;
        user-select: none;
        box-sizing: border-box;
        transition: border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast), background var(--m3-effects-fast), color var(--m3-effects-fast), border-color var(--m3-effects-fast);
      }
      .nav-btn:first-child {
        border-start-start-radius: var(--m3-radius-full);
        border-end-start-radius: var(--m3-radius-full);
      }
      .nav-btn:last-child {
        border-start-end-radius: var(--m3-radius-full);
        border-end-end-radius: var(--m3-radius-full);
      }
      .nav-btn ha-icon {
        --mdc-icon-size: 16px;
        flex-shrink: 0;
      }
      .nav-btn.active {
        border-radius: var(--m3-radius-full);
        background: var(--m3-secondary-container);
        color: var(--m3-on-secondary-container);
        border-color: color-mix(in srgb, var(--m3-primary) 40%, transparent);
        box-shadow: var(--md-sys-elevation-level1, 0 2px 6px rgba(0, 0, 0, 0.14));
      }
      .nav-btn.active ha-icon {
        color: var(--m3-on-secondary-container);
      }
      .nav-btn:hover:not(.active) {
        background: var(--m3-state-hover);
        color: var(--m3-on-surface);
      }
      .nav-btn:active {
        border-radius: 10px;
        transform: scale(0.96);
      }
      .nav-btn-text {
        display: block;
        max-width: 100%;
        opacity: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-weight: 600;
        font-size: 0.72rem;
        line-height: 1.15;
      }
      .nav-btn-text.active {
        font-weight: 700;
      }
      @media (max-width: 460px) {
        .nav-btn {
          padding: 7px 3px;
        }
        .nav-btn ha-icon {
          --mdc-icon-size: 15px;
        }
        .nav-btn-text {
          font-size: 0.68rem;
        }
      }

      .content-area {
        flex: 1;
        padding: 0 16px 24px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        min-width: 0;
        box-sizing: border-box;
      }

      .camera-box {
        background-color: #000;
        border-radius: var(--m3-radius-inner);
        position: relative;
        overflow: hidden;
        aspect-ratio: 16/9;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
        flex-shrink: 0;
      }
      .full-stream {
        width: 100%;
        height: 100%;
        display: block;
        z-index: 2;
      }
      
      .history-controls-panel {
        padding: 2px 0 0;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        container-type: inline-size;
      }
      .history-toolbar {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
        width: 100%;
        box-sizing: border-box;
      }
      .history-date-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        flex: 0 1 auto;
        min-width: 0;
        max-width: 100%;
      }
      .date-picker-wrap {
        display: flex;
        align-items: center;
        gap: 6px;
        background: transparent;
        border: 1px solid var(--md-sys-color-outline, var(--m3-outline));
        padding: 6px 12px;
        border-radius: 4px;
        min-width: 0;
        max-width: 100%;
        min-height: 40px;
        box-sizing: border-box;
        transition: border-color var(--m3-effects-fast), box-shadow var(--m3-effects-fast);
      }
      .date-picker-wrap:focus-within {
        border-color: var(--m3-primary);
        box-shadow: 0 0 0 1px var(--m3-primary);
      }
      .date-picker-wrap ha-icon,
      .date-picker-wrap svg {
        color: var(--m3-on-surface-variant);
        flex-shrink: 0;
      }
      .history-date-picker {
        background: transparent;
        border: none;
        color: var(--m3-on-surface);
        font-family: inherit;
        font-size: 13px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        outline: none;
        cursor: pointer;
        min-width: 0;
        max-width: 100%;
      }
      .history-date-picker::-webkit-calendar-picker-indicator {
        cursor: pointer;
      }
      
      .history-player {
        margin-bottom: 0;
      }

      .history-video-pane {
        position: relative;
        width: 100%;
        height: 100%;
        flex: 1 1 0;
        min-width: 0;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        background: #000;
      }

      .history-fs-top-actions {
        position: absolute;
        top: 12px;
        right: 12px;
        z-index: 6;
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: none;
      }
      .history-fs-top-actions .overlay-icon-btn {
        position: static;
        pointer-events: auto;
      }

      .fs-toast {
        position: absolute;
        bottom: 56px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: var(--m3-radius-sm);
        background: var(--md-sys-color-inverse-surface, var(--m3-on-surface));
        color: var(--md-sys-color-inverse-on-surface, var(--m3-surface));
        font-size: 12px;
        font-weight: 600;
        box-shadow: var(--md-sys-elevation-level2, 0 4px 12px rgba(0, 0, 0, 0.35));
        pointer-events: none;
        white-space: nowrap;
      }

      .history-player:fullscreen,
      .history-player:-webkit-full-screen,
      .history-player.pseudo-fullscreen {
        display: flex !important;
        flex-direction: row !important;
        align-items: stretch !important;
        justify-content: flex-start !important;
        height: 100vh !important;
        height: 100dvh !important;
        overflow: hidden !important;
      }

      .history-player:fullscreen .history-video-pane,
      .history-player:-webkit-full-screen .history-video-pane,
      .history-player.pseudo-fullscreen .history-video-pane {
        padding-left: env(safe-area-inset-left, 0px);
      }

      .history-fs-rail {
        width: clamp(230px, 32vw, 340px);
        flex: 0 0 auto;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        background: var(--m3-surface-low);
        color: var(--m3-on-surface);
        border-left: 1px solid var(--m3-outline-variant);
        padding-right: env(safe-area-inset-right, 0px);
        overflow: hidden;
        z-index: 8;
      }

      .history-player.fs-rail-collapsed .history-fs-rail {
        display: none;
      }

      .fs-rail-header {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 6px 8px;
        border-bottom: 1px solid var(--m3-outline-variant);
        background: var(--m3-surface);
        flex-shrink: 0;
      }

      .history-fs-rail .history-toggle-wrap,
      .history-fs-rail .history-toggle-wrap.three-way {
        flex: 0 0 auto !important;
        width: 100%;
        max-width: none;
        height: auto;
      }
      .history-fs-rail .history-toggle-btn {
        min-height: 30px;
        height: 30px;
        padding: 4px 6px;
        font-size: 11px;
      }

      .fs-date-row {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .fs-icon-btn {
        position: relative;
        overflow: hidden;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        flex-shrink: 0;
        border-radius: var(--m3-radius-full);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 55%, transparent);
        background: var(--m3-surface-high);
        color: var(--m3-on-surface-variant);
        cursor: pointer;
        padding: 0;
        transition: background var(--m3-effects-fast), color var(--m3-effects-fast), transform var(--m3-spatial-fast);
      }
      .fs-icon-btn:hover:not(:disabled) {
        background: var(--m3-surface-highest);
        color: var(--m3-on-surface);
      }
      .fs-icon-btn:active:not(:disabled) {
        transform: scale(0.92);
      }
      .fs-icon-btn:disabled {
        opacity: 0.38;
        cursor: not-allowed;
      }
      .fs-icon-btn.spinning ha-icon,
      .fs-icon-btn.spinning svg {
        animation: spin 0.9s linear infinite;
      }
      .fs-date-picker-wrap {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        align-items: center;
        border: 1px solid var(--md-sys-color-outline, var(--m3-outline));
        border-radius: 4px;
        padding: 0 6px;
        height: 28px;
        box-sizing: border-box;
        background: transparent;
      }
      .fs-date-picker {
        width: 100%;
        min-width: 0;
        background: transparent;
        border: none;
        color: var(--m3-on-surface);
        font-family: inherit;
        font-size: 11px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        outline: none;
        cursor: pointer;
      }

      .fs-rail-body {
        flex: 1 1 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        position: relative;
      }

      .fs-clip-list {
        flex: 1 1 0;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 6px 8px;
        display: flex;
        flex-direction: column;
        gap: 5px;
        scrollbar-width: thin;
      }
      .fs-empty-state {
        padding: 20px 12px;
        text-align: center;
        color: var(--m3-on-surface-variant);
        font-size: 12px;
      }
      .fs-clip-item {
        position: relative;
        overflow: hidden;
        width: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 5px 6px;
        border-radius: var(--m3-radius-md);
        border: 1px solid transparent;
        background: var(--m3-surface);
        color: var(--m3-on-surface);
        text-align: left;
        cursor: pointer;
        flex-shrink: 0;
        font-family: inherit;
        transition: background var(--m3-effects-fast), border-color var(--m3-effects-fast), transform var(--m3-spatial-fast);
      }
      .fs-clip-item:hover {
        background: var(--m3-surface-high);
      }
      .fs-clip-item:active {
        transform: scale(0.98);
      }
      .fs-clip-item.active {
        background: var(--m3-secondary-container);
        color: var(--m3-on-secondary-container);
        border-color: color-mix(in srgb, var(--m3-primary) 55%, transparent);
      }
      .fs-clip-item.unreviewed .fs-clip-time {
        color: var(--m3-primary);
        font-weight: 700;
      }
      .fs-clip-item.active.unreviewed .fs-clip-time {
        color: var(--m3-on-secondary-container);
      }
      .fs-clip-thumb {
        position: relative;
        width: 78px;
        aspect-ratio: 16 / 9;
        border-radius: var(--m3-radius-sm);
        overflow: hidden;
        flex-shrink: 0;
        background: var(--m3-surface-highest);
      }
      .fs-clip-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .fs-clip-info {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .fs-clip-time-row {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .fs-clip-time {
        font-size: 12px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--m3-on-surface);
      }
      .fs-clip-caption {
        font-size: 11px;
        font-weight: 500;
        color: var(--m3-on-surface-variant);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .fs-clip-item.active .fs-clip-caption {
        color: var(--m3-on-secondary-container);
      }

      /* Vertical Newest-First Timeline Scrubber in Fullscreen */
      .fs-timeline-viewport {
        position: relative;
        flex: 1 1 0;
        min-height: 0;
        width: 100%;
        overflow: hidden;
      }
      .fs-timeline-scroll-area {
        position: absolute;
        inset: 0;
        overflow-y: auto;
        scrollbar-width: none;
        -ms-overflow-style: none;
        overscroll-behavior: contain;
        cursor: grab;
      }
      .fs-timeline-scroll-area::-webkit-scrollbar {
        display: none;
      }
      .fs-timeline-scroll-area:active {
        cursor: grabbing;
      }
      .fs-timeline-spacer {
        height: 50%;
        width: 100%;
      }
      .fs-timeline-track {
        position: relative;
        height: 1440px;
        width: 100%;
      }
      .fs-timeline-bar {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 66px;
        width: 18px;
        background: var(--m3-surface-highest);
        border-radius: var(--m3-radius-full);
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.12);
      }
      .fs-timeline-coverage-block {
        position: absolute;
        left: 0;
        right: 0;
        background: color-mix(in srgb, var(--m3-primary) 35%, transparent);
        border-radius: var(--m3-radius-full);
        pointer-events: none;
      }
      .fs-timeline-event-block {
        position: absolute;
        left: -4px;
        right: -4px;
        border-radius: var(--m3-radius-sm);
        min-height: 4px;
        opacity: 0.95;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
        pointer-events: none;
      }
      .fs-time-marker-tick {
        position: absolute;
        left: 54px;
        width: 8px;
        height: 1px;
        background: var(--m3-outline-variant);
        pointer-events: none;
      }
      .fs-time-marker {
        position: absolute;
        left: 8px;
        width: 42px;
        text-align: right;
        font-size: 11px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        color: var(--m3-on-surface-variant);
        transform: translateY(-50%);
        white-space: nowrap;
        pointer-events: none;
      }
      .fs-fixed-playhead {
        position: absolute;
        top: 50%;
        left: 56px;
        right: 10px;
        height: 2px;
        background: var(--m3-primary);
        z-index: 10;
        pointer-events: none;
        transform: translateY(-50%);
      }
      .fs-fixed-playhead::before {
        content: '';
        position: absolute;
        left: 14px;
        top: 50%;
        transform: translateY(-50%);
        width: 10px;
        height: 10px;
        background: var(--m3-primary);
        border-radius: var(--m3-radius-full);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--m3-primary) 22%, transparent);
      }
      .fs-playhead-tooltip {
        position: absolute;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
        background: var(--m3-primary);
        color: var(--m3-on-primary);
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        padding: 3px 8px;
        border-radius: var(--m3-radius-sm);
        white-space: nowrap;
        box-shadow: var(--md-sys-elevation-level1, 0 2px 6px rgba(0, 0, 0, 0.2));
      }

      .fs-rail-actions {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 6px 8px;
        border-top: 1px solid var(--m3-outline-variant);
        background: var(--m3-surface);
        flex-shrink: 0;
      }
      .fs-timeline-legend {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
        flex-wrap: wrap;
        font-size: 10px;
      }
      .fs-timeline-legend .legend-item {
        font-size: 10px;
        gap: 4px;
      }
      .fs-timeline-legend .legend-dot {
        width: 8px;
        height: 8px;
      }
      .fs-actions-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
      }
      .fs-action-btn {
        position: relative;
        overflow: hidden;
        flex: 1 1 auto;
        min-width: 0;
        min-height: 30px;
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 4px 6px;
        border-radius: var(--m3-radius-full);
        border: 1px solid var(--m3-outline-variant);
        background: var(--m3-surface-high);
        color: var(--m3-on-surface);
        font-family: inherit;
        font-size: 11px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        transition: background var(--m3-effects-fast), transform var(--m3-spatial-fast);
      }
      .fs-action-btn:hover:not(:disabled) {
        background: var(--m3-surface-highest);
      }
      .fs-action-btn:active:not(:disabled) {
        transform: scale(0.95);
      }
      .fs-action-btn.active {
        background: var(--m3-secondary-container);
        color: var(--m3-on-secondary-container);
        border-color: color-mix(in srgb, var(--m3-primary) 45%, transparent);
      }
      .fs-action-btn:disabled {
        opacity: 0.38;
        cursor: not-allowed;
      }
      .fs-action-btn.icon-only {
        flex: 0 0 30px;
        width: 30px;
        padding: 0;
      }
      .fs-action-btn ha-icon {
        --mdc-icon-size: 14px;
      }

      @media (orientation: portrait) and (max-width: 600px) {
        .history-player:fullscreen,
        .history-player:-webkit-full-screen,
        .history-player.pseudo-fullscreen {
          flex-direction: column !important;
        }
        .history-player:fullscreen .history-video-pane,
        .history-player:-webkit-full-screen .history-video-pane,
        .history-player.pseudo-fullscreen .history-video-pane {
          padding-left: 0;
        }
        .history-fs-rail {
          width: 100%;
          height: 45%;
          border-left: none;
          border-top: 1px solid var(--m3-outline-variant);
          padding-right: 0;
          padding-bottom: env(safe-area-inset-bottom, 0px);
        }
      }

      .history-toggle-wrap {
        display: flex;
        flex: 1 1 170px;
        max-width: 240px;
        min-width: 0;
        background: transparent;
        border: none;
        border-radius: 0;
        padding: 0;
        gap: 2px;
        box-sizing: border-box;
      }
      .history-toggle-wrap.three-way {
        flex: 1 1 230px;
        max-width: 290px;
      }
      .history-toggle-btn {
        position: relative;
        overflow: hidden;
        flex: 1;
        min-width: 0;
        min-height: 36px;
        height: 36px;
        border: none;
        background: var(--m3-surface-high);
        padding: 6px 10px;
        border-radius: 8px;
        font-size: var(--md-sys-typescale-label-medium-size, 13px);
        font-weight: 600;
        line-height: 1;
        color: var(--m3-on-surface-variant);
        cursor: pointer;
        transition: background var(--m3-effects-default), color var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
        white-space: nowrap;
      }
      .history-toggle-btn:first-child {
        border-top-left-radius: 9999px;
        border-bottom-left-radius: 9999px;
      }
      .history-toggle-btn:last-child {
        border-top-right-radius: 9999px;
        border-bottom-right-radius: 9999px;
      }
      .history-toggle-btn.active {
        background: var(--m3-secondary-container);
        color: var(--m3-on-secondary-container);
        border-radius: 9999px;
        box-shadow: var(--md-sys-elevation-level1, 0 1px 3px rgba(0, 0, 0, 0.1));
      }
      .history-toggle-btn:active {
        border-radius: var(--m3-radius-sm);
        transform: scale(0.96);
      }

      .icon-pill-btn {
        position: relative;
        overflow: hidden;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        flex-shrink: 0;
        border-radius: var(--m3-radius-full);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 55%, transparent);
        background: var(--m3-surface-high);
        color: var(--m3-on-surface-variant);
        cursor: pointer;
        transition: background var(--m3-effects-fast), color var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
      }
      .icon-pill-btn:hover {
        background: var(--m3-surface-highest);
        color: var(--m3-on-surface);
      }
      .icon-pill-btn:active:not(:disabled) {
        border-radius: var(--m3-radius-md);
        transform: scale(0.92);
      }
      .icon-pill-btn:disabled {
        opacity: 0.38;
        cursor: not-allowed;
      }
      .icon-pill-btn.spinning ha-icon,
      .icon-pill-btn.spinning svg {
        animation: spin 0.9s linear infinite;
      }

      .filter-chips-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 0 0 10px;
      }
      .filter-chip {
        position: relative;
        overflow: hidden;
        min-height: 32px;
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--m3-outline-variant);
        background: var(--m3-surface-high);
        color: var(--m3-on-surface-variant);
        border-radius: var(--m3-radius-full);
        padding: 5px 12px;
        font-size: var(--md-sys-typescale-label-medium-size, 12px);
        font-weight: 600;
        cursor: pointer;
        transition: background var(--m3-effects-fast), color var(--m3-effects-fast), border-color var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
      }
      .filter-chip:hover:not(.active) {
        background: var(--m3-surface-highest);
        color: var(--m3-on-surface);
      }
      .filter-chip:active {
        border-radius: var(--m3-radius-sm);
        transform: scale(0.95);
      }
      .filter-chip.active {
        background: var(--m3-secondary-container);
        color: var(--m3-on-secondary-container);
        border-color: color-mix(in srgb, var(--m3-primary) 42%, transparent);
      }

      .event-meta-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 10px 14px;
        background: var(--m3-surface);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 55%, transparent);
        border-radius: var(--m3-radius-lg);
        flex-wrap: wrap;
        width: 100%;
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
      }
      .event-meta-info {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .event-meta-title {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        font-size: var(--md-sys-typescale-title-small-size, 14px);
        font-weight: 600;
        color: var(--m3-on-surface);
        font-variant-numeric: tabular-nums;
      }
      .event-pad-pill {
        font-size: 11px;
        font-weight: 600;
        padding: 2px 8px;
        border-radius: var(--m3-radius-full);
        background: var(--m3-primary-container);
        color: var(--m3-on-primary-container);
        font-variant-numeric: tabular-nums;
      }
      .event-meta-sub {
        font-size: 12px;
        color: var(--m3-on-surface-variant);
      }
      .event-meta-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 0 1 auto;
        min-width: 0;
        max-width: 100%;
        flex-wrap: wrap;
      }
      .meta-action-btn {
        position: relative;
        overflow: hidden;
        min-height: 36px;
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 12px;
        border-radius: var(--m3-radius-full);
        border: 1px solid var(--m3-outline-variant);
        background: var(--m3-surface-high);
        color: var(--m3-on-surface);
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
        flex-shrink: 0;
        max-width: 100%;
        text-decoration: none;
        cursor: pointer;
        transition: background var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
      }
      .meta-action-btn:hover:not(:disabled) {
        background: var(--m3-surface-highest);
      }
      .meta-action-btn:active:not(:disabled) {
        border-radius: var(--m3-radius-sm);
        transform: scale(0.95);
      }
      .meta-action-btn.active {
        background: var(--m3-secondary-container);
        color: var(--m3-on-secondary-container);
        border-color: color-mix(in srgb, var(--m3-primary) 45%, transparent);
      }
      .meta-action-btn:disabled {
        opacity: 0.38;
        cursor: not-allowed;
      }
      .meta-action-btn.icon-only {
        padding: 6px 8px;
        min-width: 36px;
        justify-content: center;
      }
      .severity-pill {
        font-size: 11px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: var(--m3-radius-full);
        text-transform: uppercase;
        letter-spacing: 0.03em;
      }
      .severity-pill.alert {
        background: color-mix(in srgb, var(--m3-danger) 18%, transparent);
        color: var(--m3-danger);
      }
      .severity-pill.detection {
        background: var(--m3-secondary-container);
        color: var(--m3-on-secondary-container);
      }
      .genai-summary-line {
        font-size: 12px;
        color: var(--m3-on-surface);
        line-height: 1.35;
      }
      .meta-action-btn ha-icon,
      .meta-action-btn svg {
        width: 14px;
        height: 14px;
        --mdc-icon-size: 14px;
      }
      
      .global-timeline-viewport {
        position: relative;
        width: 100%;
        overflow: visible; 
        padding: 30px 0 10px 0; 
      }
      .global-timeline-scroll-area {
        overflow-x: auto;
        scrollbar-width: none;
        -ms-overflow-style: none;
        touch-action: pan-x;
        cursor: grab;
      }
      .global-timeline-scroll-area::-webkit-scrollbar {
        display: none;
      }
      .global-timeline-scroll-area:active {
        cursor: grabbing;
      }
      .global-timeline-padding {
        padding: 24px 50% 32px 50%; 
        width: max-content;
      }
      .global-timeline-track {
        position: relative;
        width: 1440px; 
        height: 12px;
        background: var(--m3-surface-highest);
        border-radius: var(--m3-radius-full);
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.12);
      }
      .timeline-coverage-block {
        position: absolute;
        top: 0;
        bottom: 0;
        background: color-mix(in srgb, var(--m3-primary) 35%, transparent);
        border-radius: var(--m3-radius-full);
        pointer-events: none;
      }
      .timeline-event-block {
        position: absolute;
        top: -8px;
        bottom: -8px;
        border-radius: var(--m3-radius-sm); 
        min-width: 4px; 
        opacity: 0.95;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
        pointer-events: none;
      }
      .fixed-playhead {
        position: absolute;
        left: 50%;
        top: 40px;  
        height: 40px; 
        width: 2px;
        background: var(--m3-primary);
        z-index: 10;
        pointer-events: none;
        transform: translateX(-50%);
      }
      .fixed-playhead::after {
        content: '';
        position: absolute;
        top: 50%; 
        left: 50%;
        transform: translate(-50%, -50%);
        width: 12px;
        height: 12px;
        background: var(--m3-primary);
        border-radius: var(--m3-radius-full);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--m3-primary) 22%, transparent);
      }
      .playhead-tooltip {
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--m3-primary);
        color: var(--m3-on-primary);
        font-size: 12px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        padding: 4px 10px;
        border-radius: var(--m3-radius-sm);
        white-space: nowrap;
        box-shadow: var(--md-sys-elevation-level1, 0 2px 6px rgba(0, 0, 0, 0.2));
      }
      .time-marker {
        position: absolute;
        top: 22px;
        font-size: 11px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        color: var(--m3-on-surface-variant);
        transform: translateX(-50%);
        white-space: nowrap;
        pointer-events: none;
      }
      .time-marker-tick {
        position: absolute;
        top: 12px;
        width: 1px;
        height: 6px;
        background: var(--m3-outline-variant);
        pointer-events: none;
      }

      .timeline-wrapper {
        position: relative;
        width: 100%;
      }
      .timeline-scroll {
        display: flex;
        overflow-x: auto;
        padding: 8px 0 16px 0;
        scrollbar-width: thin;
        cursor: grab;
      }
      .timeline-scroll:active {
        cursor: grabbing;
      }
      .timeline-scroll::-webkit-scrollbar {
        height: 6px;
      }
      .timeline-scroll::-webkit-scrollbar-thumb {
        background: var(--m3-outline-variant);
        border-radius: 3px;
      }
      .timeline-node {
        position: relative;
        overflow: hidden;
        border-radius: var(--m3-radius-md);
        padding: 4px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        min-width: 110px;
        opacity: 0.65;
        transition: opacity var(--m3-effects-default), transform var(--m3-spatial-fast);
        flex: 0 0 auto;
      }
      .timeline-node.active, .timeline-node:hover {
        opacity: 1;
      }
      .timeline-node:active {
        transform: scale(0.96);
      }
      .timeline-time {
        font-size: 12px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--m3-on-surface-variant);
      }

      .timeline-legend {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px 16px;
        padding: 8px 0 4px;
        flex-wrap: wrap;
      }
      .legend-item {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 500;
        color: var(--m3-on-surface-variant);
      }
      .legend-dot {
        width: 10px;
        height: 10px;
        border-radius: 3px;
      }
      
      .timeline-dot-wrapper {
        width: 100%;
        display: flex;
        justify-content: center;
        position: relative;
      }
      .timeline-dot-wrapper::before {
        content: '';
        position: absolute;
        top: 50%;
        left: -50%;
        right: -50%;
        height: 2px;
        background: var(--m3-outline-variant);
        z-index: 0;
      }
      .timeline-node:first-child .timeline-dot-wrapper::before { left: 50%; }
      .timeline-node:last-child .timeline-dot-wrapper::before { right: 50%; }
      
      .timeline-dot {
        width: 12px;
        height: 12px;
        border-radius: var(--m3-radius-full);
        background: var(--m3-outline-variant);
        border: 2px solid var(--m3-surface-low);
        z-index: 1;
        transition: background var(--m3-effects-fast), box-shadow var(--m3-effects-fast);
      }
      .timeline-node.active .timeline-dot {
        background: var(--m3-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--m3-primary) 22%, transparent);
      }
      .timeline-dot.sev-alert {
        background: var(--m3-danger);
      }
      .timeline-node.unreviewed .timeline-time {
        color: var(--m3-primary);
        font-weight: 700;
      }
      .tile-reviewed-dot {
        position: absolute;
        top: 6px;
        right: 6px;
        width: 8px;
        height: 8px;
        border-radius: var(--m3-radius-full);
        background: var(--m3-primary);
        box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.55);
      }
      .tile-status-badge {
        position: absolute;
        bottom: 4px;
        left: 4px;
        background: rgba(0, 0, 0, 0.68);
        color: #ffffff;
        border-radius: var(--m3-radius-full);
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tile-status-badge ha-icon {
        --mdc-icon-size: 13px;
      }
      
      .timeline-thumb {
        position: relative;
        width: 90%;
        aspect-ratio: 16/9;
        border-radius: var(--m3-radius-sm);
        overflow: hidden;
        border: 2px solid transparent;
        transition: border-color var(--m3-effects-fast);
      }
      .timeline-node.active .timeline-thumb {
        border-color: var(--m3-primary);
      }
      .timeline-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .timeline-badge {
        position: absolute;
        bottom: 4px;
        right: 4px;
        background: rgba(0, 0, 0, 0.64);
        color: #ffffff;
        border-radius: var(--m3-radius-full);
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .timeline-badge svg {
        width: 12px;
        height: 12px;
      }
      .timeline-duration-badge {
        position: absolute;
        top: 4px;
        left: 4px;
        background: rgba(0, 0, 0, 0.72);
        color: #ffffff;
        font-size: 10px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        padding: 2px 5px;
        border-radius: 4px;
        line-height: 1.2;
      }
      .timeline-caption {
        font-size: 11px;
        font-weight: 500;
        color: var(--m3-on-surface-variant);
        max-width: 100px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-align: center;
      }

      .control-pill {
        display: flex;
        flex-direction: row;
        background: var(--m3-surface);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 55%, transparent);
        border-radius: var(--m3-radius-full);
        padding: 4px;
        gap: 4px;
        box-shadow: var(--md-sys-elevation-level1, 0 2px 6px rgba(0, 0, 0, 0.08));
        align-items: center;
        justify-content: center;
        margin-bottom: 4px;
      }
      .control-btn {
        position: relative;
        overflow: hidden;
        background: transparent;
        border: none;
        border-radius: var(--m3-radius-full);
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: var(--m3-on-surface);
        transition: background var(--m3-effects-fast), color var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
      }
      .control-btn:hover:not(.active):not(.active-warning):not(.active-danger) {
        background: var(--m3-state-hover);
      }
      .control-btn:active {
        border-radius: var(--m3-radius-md);
        transform: scale(0.92);
      }
      .control-btn.active {
        background: var(--m3-primary);
        color: var(--m3-on-primary);
      }
      .control-btn.active-warning {
        background: var(--m3-warn);
        color: #ffffff;
        box-shadow: 0 0 10px color-mix(in srgb, var(--m3-warn) 40%, transparent);
      }
      .control-btn.active-danger {
        background: var(--m3-danger);
        color: #ffffff;
        animation: pulse-danger 2s infinite;
      }
      .pill-divider {
        width: 1px;
        height: 28px;
        background: var(--m3-outline-variant);
        margin: 0 4px;
        align-self: center;
      }

      .ptz-layout {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        height: auto;
        margin-top: 12px;
        justify-content: center;
        align-items: center;
        flex-shrink: 0;
      }
      .zoom-panel {
        background: var(--m3-surface-high);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 55%, transparent);
        border-radius: 24px;
        padding: 12px 8px;
        width: 44px;
        height: 160px;
        display: flex;
        justify-content: center;
        box-shadow: var(--md-sys-elevation-level1, 0 2px 6px rgba(0, 0, 0, 0.06));
      }
      .vertical-slider {
        -webkit-appearance: slider-vertical;
        width: 8px;
        height: 95px;
        margin: 8px 0;
        background: var(--m3-surface-highest);
        border-radius: 4px;
        outline: none;
        accent-color: var(--m3-primary);
      }
      .dpad-container {
        display: grid;
        grid-template-columns: 42px 42px 42px;
        grid-template-rows: 42px 42px 42px;
        gap: 6px;
        align-items: center;
        justify-items: center;
        background: var(--m3-surface-high);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 55%, transparent);
        border-radius: var(--m3-radius-full);
        padding: 12px;
        box-sizing: border-box;
      }
      .dpad-btn {
        position: relative;
        overflow: hidden;
        width: 42px;
        height: 42px;
        border-radius: var(--m3-radius-full);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 45%, transparent);
        background: var(--m3-surface-low);
        color: var(--m3-on-surface);
        box-shadow: var(--md-sys-elevation-level1, 0 2px 4px rgba(0, 0, 0, 0.1));
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
        touch-action: none; 
        user-select: none;  
      }
      .dpad-btn:hover {
        background: var(--m3-surface-highest);
      }
      .dpad-btn:active {
        background: var(--m3-secondary-container);
        border-radius: var(--m3-radius-md);
        transform: scale(0.92);
      }
      .dpad-up { grid-column: 2; grid-row: 1; }
      .dpad-left { grid-column: 1; grid-row: 2; }
      .dpad-right { grid-column: 3; grid-row: 2; }
      .dpad-down { grid-column: 2; grid-row: 3; }
      
      .ptz-side {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 12px;
        flex: 1;
        min-width: 160px;
        max-width: 200px;
      }
      .action-btn {
        position: relative;
        overflow: hidden;
        background: var(--m3-primary);
        color: var(--m3-on-primary);
        border: none;
        border-radius: var(--m3-radius-full);
        padding: 0 20px;
        height: 48px; 
        width: 100%;
        font-weight: 600;
        font-size: var(--md-sys-typescale-label-large-size, 14px);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: var(--md-sys-elevation-level1, 0 1px 3px rgba(0, 0, 0, 0.1));
        transition: background var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
        white-space: nowrap; 
      }
      .action-btn:active {
        border-radius: var(--m3-radius-md);
        transform: scale(0.97);
      }
      .action-btn.secondary {
        background: var(--m3-surface-high);
        color: var(--m3-on-surface);
        border: 1px solid var(--m3-outline-variant);
      }
      .action-btn.secondary:hover {
        background: var(--m3-surface-highest);
      }

      .card-panel {
        background: var(--m3-surface);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 55%, transparent);
        border-radius: var(--m3-radius-lg);
        padding: 16px;
        flex-shrink: 0;
      }
      .panel-header {
        margin: 0 0 16px 0;
        padding-bottom: 8px;
        border-bottom: 1px solid var(--m3-outline-variant);
        font-family: var(--ha-font-family-heading, var(--font-family, inherit));
        font-size: var(--md-sys-typescale-label-large-size, 14px);
        font-weight: 700;
        color: var(--m3-on-surface-variant);
      }
      .spacer { height: 24px; }
      .diag-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        min-height: 44px;
        box-sizing: border-box;
        padding: 12px 0;
        border-bottom: 1px solid var(--m3-outline-variant);
      }
      .diag-row-clickable {
        position: relative;
        overflow: hidden;
        border-radius: var(--m3-radius-sm);
        padding: 12px 6px;
        margin: 0 -6px;
      }
      .diag-row:last-child {
        border-bottom: none;
        padding-bottom: 0;
      }
      .slider-row {
        padding: 12px 0;
        border-bottom: 1px solid var(--m3-outline-variant);
      }
      .slider-row:last-child { border-bottom: none; }
      .slider-value {
        font-size: 14px;
        font-weight: 700;
        color: var(--m3-primary);
        font-variant-numeric: tabular-nums;
      }

      /* M3E Split-Track Slider */
      .m3e-slider-wrap {
        position: relative;
        width: 100%;
        height: 40px;
        display: flex;
        align-items: center;
      }
      .m3e-slider-track {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .m3e-slider-active {
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        height: 16px;
        width: max(0px, calc(var(--slider-pct, 0%) - 8px));
        background: var(--m3-primary);
        border-radius: 8px 2px 2px 8px;
      }
      .m3e-slider-handle {
        position: absolute;
        left: var(--slider-pct, 0%);
        top: 50%;
        transform: translate(-50%, -50%);
        width: 4px;
        height: 28px;
        border-radius: 2px;
        background: var(--m3-primary);
        transition: width var(--m3-spatial-fast);
      }
      .m3e-slider-wrap:has(input:active) .m3e-slider-handle {
        width: 2px;
      }
      .m3e-slider-inactive {
        position: absolute;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
        height: 16px;
        width: max(0px, calc(100% - var(--slider-pct, 0%) - 8px));
        background: var(--md-sys-color-secondary-container, var(--m3-secondary-container));
        border-radius: 2px 8px 8px 2px;
      }
      .m3e-slider-inactive::after {
        content: "";
        position: absolute;
        right: 6px;
        top: 50%;
        transform: translateY(-50%);
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--m3-primary);
      }
      .m3e-slider-input {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 40px;
        margin: 0;
        opacity: 0;
        cursor: pointer;
      }
      .firmware-badge {
        font-size: 12px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .firmware-badge.update {
        color: var(--m3-warn);
        background: color-mix(in srgb, var(--m3-warn) 16%, transparent);
        padding: 4px 10px;
        border-radius: var(--m3-radius-full);
      }
      .firmware-badge.current {
        color: var(--m3-good);
      }

      /* M3E Switch */
      .toggle-btn {
        width: 52px;
        height: 32px;
        border-radius: var(--m3-radius-full);
        background: var(--m3-surface-highest);
        border: 2px solid var(--md-sys-color-outline, var(--m3-outline));
        box-sizing: border-box;
        position: relative;
        padding: 0;
        flex-shrink: 0;
        transition: background var(--m3-effects-fast), border-color var(--m3-effects-fast);
        cursor: pointer;
      }
      .toggle-btn.active {
        background: var(--m3-primary);
        border-color: var(--m3-primary);
      }
      .toggle-thumb {
        width: 16px;
        height: 16px;
        border-radius: var(--m3-radius-full);
        background: var(--md-sys-color-outline, var(--m3-outline));
        position: absolute;
        top: 50%;
        left: 6px;
        transform: translateY(-50%);
        transition: left var(--m3-spatial-fast), width var(--m3-spatial-fast), height var(--m3-spatial-fast), background var(--m3-effects-fast);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
      }
      .toggle-thumb.active {
        width: 24px;
        height: 24px;
        left: 22px;
        background: var(--m3-on-primary);
      }
      .toggle-btn:active .toggle-thumb {
        width: 28px;
        height: 28px;
        left: 0;
      }
      .toggle-btn.active:active .toggle-thumb {
        left: 20px;
      }

      .modal-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.48);
        z-index: 10;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        border-radius: var(--m3-radius-card) var(--m3-radius-card) 0 0;
        overflow: hidden;
        animation: fadeIn var(--m3-effects-fast);
      }
      .modal-content {
        background: var(--m3-surface-high);
        color: var(--m3-on-surface);
        width: 100%;
        padding: 20px 24px 24px;
        border-radius: var(--m3-radius-card) var(--m3-radius-card) 0 0;
        box-shadow: var(--md-sys-elevation-level3, 0 -4px 20px rgba(0, 0, 0, 0.18));
        animation: slideUp var(--m3-spatial-default);
      }
      .modal-header {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        gap: 10px;
        margin-bottom: 14px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--m3-outline-variant);
      }
      .modal-header h3 {
        margin: 0;
        font-family: var(--ha-font-family-heading, var(--font-family, inherit));
        font-size: var(--md-sys-typescale-title-large-size, 18px);
        font-weight: var(--md-sys-typescale-emphasized-title-large-weight, 600);
        color: var(--m3-on-surface);
      }
      .close-button {
        position: relative;
        overflow: hidden;
        background: transparent;
        border: none;
        width: 40px;
        height: 40px;
        padding: 0;
        cursor: pointer;
        color: var(--m3-on-surface-variant);
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--m3-radius-full);
        flex-shrink: 0;
        transition: border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast), background var(--m3-effects-fast), color var(--m3-effects-fast);
      }
      .close-button:hover {
        background-color: var(--m3-state-hover);
        color: var(--m3-on-surface);
      }
      .close-button:active {
        background-color: var(--m3-state-press);
        border-radius: var(--m3-radius-md);
        transform: scale(0.92);
      }
      .close-button ha-icon { --mdc-icon-size: 20px; }
      .modal-body {
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: 50vh;
        overflow-y: auto;
        overscroll-behavior: contain;
      }
      .modal-opt-btn {
        position: relative;
        overflow: hidden;
        min-height: 44px;
        box-sizing: border-box;
        width: 100%;
        padding: 14px 18px;
        border-radius: var(--m3-radius-md);
        border: 1px solid color-mix(in srgb, var(--m3-outline-variant) 55%, transparent);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: var(--m3-surface);
        color: var(--m3-on-surface);
        transition: background var(--m3-effects-fast), border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
      }
      .modal-opt-btn:hover:not(.active) {
        background: var(--m3-surface-highest);
      }
      .modal-opt-btn:active {
        border-radius: var(--m3-radius-sm);
        transform: scale(0.98);
      }
      .modal-opt-btn.active {
        background: var(--m3-primary);
        color: var(--m3-on-primary);
        border-color: var(--m3-primary);
      }
      
      .btn-confirm {
        background: color-mix(in srgb, var(--m3-warn) 18%, var(--m3-surface)) !important;
        color: var(--m3-warn) !important;
        border-color: var(--m3-warn) !important;
        animation: pulse-warning 1.5s infinite;
      }
      .btn-success {
        background: color-mix(in srgb, var(--m3-good) 18%, var(--m3-surface)) !important;
        color: var(--m3-good) !important;
        border-color: var(--m3-good) !important;
      }

      @keyframes pulse-warning {
        0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--m3-warn) 40%, transparent); }
        70% { box-shadow: 0 0 0 8px color-mix(in srgb, var(--m3-warn) 0%, transparent); }
        100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--m3-warn) 0%, transparent); }
      }

      @keyframes pulse-danger {
        0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--m3-danger) 60%, transparent); }
        70% { box-shadow: 0 0 0 10px color-mix(in srgb, var(--m3-danger) 0%, transparent); }
        100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--m3-danger) 0%, transparent); }
      }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }

      @container (max-width: 500px) {
        .history-toolbar {
          flex-direction: column;
          align-items: stretch;
          gap: 8px;
        }
        .history-toggle-wrap,
        .history-toggle-wrap.three-way {
          flex: 0 0 auto;
          width: 100%;
          max-width: none;
          height: auto;
        }
        .history-date-actions {
          width: 100%;
          justify-content: space-between;
        }
        .date-picker-wrap {
          flex: 1 1 auto;
        }
        .history-date-picker {
          flex: 1 1 auto;
          width: 100%;
        }
      }

      @media (max-width: 480px) {
        .history-toolbar {
          flex-direction: column;
          align-items: stretch;
          gap: 8px;
        }
        .history-toggle-wrap,
        .history-toggle-wrap.three-way {
          flex: 0 0 auto;
          width: 100%;
          max-width: none;
          height: auto;
        }
        .history-date-actions {
          width: 100%;
          justify-content: space-between;
        }
        .date-picker-wrap {
          flex: 1 1 auto;
        }
        .history-date-picker {
          flex: 1 1 auto;
          width: 100%;
        }
        .ptz-layout {
          gap: 8px;
          flex-wrap: nowrap; 
          justify-content: space-between;
        }
        .zoom-panel { width: 36px; height: 140px; padding: 8px 4px; }
        .vertical-slider { height: 80px; }
        .dpad-container {
          grid-template-columns: 36px 36px 36px;
          grid-template-rows: 36px 36px 36px;
          gap: 4px;
          padding: 8px;
        }
        .dpad-btn { width: 36px; height: 36px; }
        .ptz-side { min-width: 0; width: auto; flex: 1; max-width: none; gap: 6px; }
        .control-btn { width: 36px; height: 36px; }
        .action-btn { font-size: 11px; padding: 8px 4px; }
      }

      @media (max-width: 380px) {
        .nav { gap: 8px; }
      }

      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }
    `;
  }
}

class CameraDashboardEditor extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };

  setConfig(config) {
    this._config = config;
  }

  _schema = [
    { name: "camera_entity", label: "Primary Camera Entity", selector: { entity: { domain: "camera" } } },
    { name: "frigate_client_id", label: "Frigate Integration ID", selector: { text: {} } },
    { name: "frigate_camera_entity", label: "Frigate Camera Entity", selector: { entity: { domain: "camera" } } },
    { name: "title", label: "Title Override", selector: { text: {} } },
    { name: "clip_pre_capture", label: "Clip Pre-Capture (seconds)", selector: { number: { min: 0, max: 60, step: 1, mode: "box" } } },
    { name: "clip_post_capture", label: "Clip Post-Capture (seconds)", selector: { number: { min: 0, max: 120, step: 1, mode: "box" } } },
    { name: "talk_stream_suffix", label: "Two-Way Talk Stream Suffix", selector: { text: {} } },
    { name: "use_frigate_badges", label: "Use Frigate Sensors for Badges", selector: { boolean: {} } },
    { name: "hide_ptz", label: "Hide PTZ Controls", selector: { boolean: {} } },
    { name: "hide_zoom", label: "Hide Zoom Slider", selector: { boolean: {} } },
    { name: "hide_mic", label: "Hide Microphone Button", selector: { boolean: {} } },
  ];

  _valueChanged(ev) {
    if (!this._config || !this.hass) return;
    const value = ev.detail ? ev.detail.value : null;
    if (!value) return;
    this._config = { ...this._config, ...value };
    const event = new CustomEvent("config-changed", {
      detail: { config: this._config },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
  }

  render() {
    if (!this.hass || !this._config) return html``;
    return html`
      <div class="editor-container">
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${this._schema}
          .computeLabel=${(s) => s.label || s.name}
          @value-changed=${this._valueChanged}
        ></ha-form>
      </div>
    `;
  }

  static get styles() {
    return css`
      .editor-container {
        padding: 12px 0;
        color: var(--md-sys-color-on-surface, var(--primary-text-color));
        font-family: var(--ha-font-family-body, var(--font-family, inherit));
      }
      ha-form {
        display: block;
        width: 100%;
      }
    `;
  }
}

if (!customElements.get("passable-camera-card-editor")) {
  customElements.define("passable-camera-card-editor", CameraDashboardEditor);
}
if (!customElements.get("camera-card-editor")) {
  class LegacyCameraCardEditor extends CameraDashboardEditor {}
  customElements.define("camera-card-editor", LegacyCameraCardEditor);
}

CameraDashboardCard.getConfigElement = () => document.createElement("passable-camera-card-editor");

CameraDashboardCard.getStubConfig = (hass, entities, entitiesFallback) => {
  let cameraEntity = "";
  if (entities && entities.length > 0) {
    cameraEntity = entities.find((e) => e.startsWith("camera.")) || "";
  }
  if (!cameraEntity && hass && hass.states) {
    cameraEntity = Object.keys(hass.states).find((e) => e.startsWith("camera.")) || "";
  }
  return {
    type: "custom:passable-camera-card",
    camera_entity: cameraEntity,
    frigate_client_id: "frigate",
    frigate_camera_entity: "",
    clip_pre_capture: 5,
    clip_post_capture: 30,
    talk_stream_suffix: "_talk",
    use_frigate_badges: true,
    hide_ptz: false,
    hide_zoom: false,
    hide_mic: false,
  };
};

if (!customElements.get("passable-camera-card")) {
  customElements.define("passable-camera-card", CameraDashboardCard);
}
if (!customElements.get("camera-card")) {
  class LegacyCameraCard extends CameraDashboardCard {}
  customElements.define("camera-card", LegacyCameraCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "passable-camera-card",
  name: "Passable Camera Card",
  preview: true,
  documentationURL: "https://github.com/GBear09/passable-camera-card",
  description: "A comprehensive LitElement dashboard card for cameras featuring live stream, WebRTC, PTZ controls, Frigate event history, and timeline playback.",
});
