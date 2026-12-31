(() => {
  "use strict";

  const API_BASE = "https://aihubmix.com";
  const IMAGE_MODELS_URL = `${API_BASE}/api/v1/models?type=image_generation&schema_checked=true&sort_by=order`;
  const VIDEO_MODELS_URL = `${API_BASE}/api/v1/models?type=video&schema_checked=true&sort_by=order`;
  const IMAGE_GEN_URL = `${API_BASE}/ai/v1/images/generations`;
  const VIDEO_GEN_URL = `${API_BASE}/ai/v1/videos`;
  const TRANSCRIBE_URL = `${API_BASE}/v1/audio/transcriptions`;
  const TRANSCRIBE_MODEL = "whisper-large-v3";
  const TRANSCRIBE_MAX_BYTES = 25 * 1024 * 1024;
  const STORAGE_KEY = "aihubmix_studio_api_key";
  const HISTORY_DB_NAME = "aihubmix_studio_db";
  const HISTORY_STORE_NAME = "history";
  const HISTORY_MAX_ITEMS = 50;
  const POLL_INTERVAL_MS = 15000;
  const IMAGE_POLL_INTERVAL_MS = 3000;
  const IMAGE_POLL_MAX_TRIES = 200;

  // 未載入 models-data.js 時的備用清單（沒有 schema，介面會用通用參數）
  const FALLBACK_IMAGE_MODELS = [
    {
      id: "doubao-seedream-5-5",
      name: "Doubao Seedream 5.5",
      inputModalities: ["text", "image"],
      pricingLines: [],
      schema: null,
    },
  ];
  const FALLBACK_VIDEO_MODELS = [
    {
      id: "doubao-seedance-2-0-260128",
      name: "Doubao Seedance 2.0",
      inputModalities: ["text", "image", "audio"],
      pricingLines: [],
      schema: null,
    },
  ];

  const IMAGE_MODE_DEFAULT_RATIOS = ["1:1", "16:9", "9:16", "4:3", "3:4"];
  const IMAGE_MODE_DEFAULT_RESOLUTIONS = ["1K", "2K", "4K"];
  const VIDEO_MODE_DEFAULT_RATIOS = ["16:9", "9:16", "1:1"];
  const VIDEO_MODE_DEFAULT_RESOLUTIONS = ["720p", "1080p"];
  const VIDEO_MODE_DEFAULT_DURATIONS = [4, 5, 6, 8, 10];

  const BUNDLED_DATA = window.AIHUBMIX_MODELS_DATA || {};
  const HAS_BUNDLED_IMAGE = Array.isArray(BUNDLED_DATA.imageModels) && BUNDLED_DATA.imageModels.length > 0;
  const HAS_BUNDLED_VIDEO = Array.isArray(BUNDLED_DATA.videoModels) && BUNDLED_DATA.videoModels.length > 0;

  // 狀態管理
  const state = {
    mode: "image", // "image" | "video"
    imageModels: [...(HAS_BUNDLED_IMAGE ? BUNDLED_DATA.imageModels : FALLBACK_IMAGE_MODELS)],
    videoModels: [...(HAS_BUNDLED_VIDEO ? BUNDLED_DATA.videoModels : FALLBACK_VIDEO_MODELS)],
    modelSources: {
      image: HAS_BUNDLED_IMAGE ? "bundled" : "fallback",
      video: HAS_BUNDLED_VIDEO ? "bundled" : "fallback",
    },
    modelSelection: { image: null, video: null },
    images: [], // { id, name, url, isDataUrl, frameType }
    audios: [], // { id, name, url, format, isDataUrl }
    history: [], // { id, mode, model, prompt, items, createdAt }
    isGenerating: false,
    pollingTimer: null,
    activeJob: null, // { id, pollUrl, model, prompt }
    pollStartTime: 0,
    pollInFlight: false,
    mediaRecorder: null,
    recordingChunks: [],
    isRecording: false,
  };

  // DOM 參考
  const el = {
    apiKeyInput: document.getElementById("apiKeyInput"),
    toggleKeyBtn: document.getElementById("toggleKeyBtn"),
    rememberKeyCheckbox: document.getElementById("rememberKeyCheckbox"),
    loadModelsBtn: document.getElementById("loadModelsBtn"),
    statusBanner: document.getElementById("statusBanner"),

    modeImageBtn: document.getElementById("modeImageBtn"),
    modeVideoBtn: document.getElementById("modeVideoBtn"),

    modelCountBadge: document.getElementById("modelCountBadge"),
    modelSearchInput: document.getElementById("modelSearchInput"),
    modelSelect: document.getElementById("modelSelect"),
    useCustomModelCheckbox: document.getElementById("useCustomModelCheckbox"),
    customModelInput: document.getElementById("customModelInput"),
    modelMeta: document.getElementById("modelMeta"),

    promptInput: document.getElementById("promptInput"),
    clearPromptBtn: document.getElementById("clearPromptBtn"),

    videoImageRoleRow: document.getElementById("videoImageRoleRow"),
    imageDropZone: document.getElementById("imageDropZone"),
    imageFileInput: document.getElementById("imageFileInput"),
    imageUrlInput: document.getElementById("imageUrlInput"),
    addImageUrlBtn: document.getElementById("addImageUrlBtn"),
    imageCountLabel: document.getElementById("imageCountLabel"),
    imagePreviewList: document.getElementById("imagePreviewList"),

    uploadAudioBtn: document.getElementById("uploadAudioBtn"),
    audioFileInput: document.getElementById("audioFileInput"),
    recordAudioBtn: document.getElementById("recordAudioBtn"),
    recordStatus: document.getElementById("recordStatus"),
    audioUrlInput: document.getElementById("audioUrlInput"),
    addAudioUrlBtn: document.getElementById("addAudioUrlBtn"),
    audioPreviewList: document.getElementById("audioPreviewList"),
    transcribeAudioBtn: document.getElementById("transcribeAudioBtn"),
    audioHint: document.getElementById("audioHint"),

    aspectRatioParam: document.getElementById("aspectRatioParam"),
    aspectRatioSelect: document.getElementById("aspectRatioSelect"),
    resolutionParam: document.getElementById("resolutionParam"),
    resolutionSelect: document.getElementById("resolutionSelect"),
    sizeParam: document.getElementById("sizeParam"),
    sizeSelect: document.getElementById("sizeSelect"),
    sizeInput: document.getElementById("sizeInput"),
    imageCountParam: document.getElementById("imageCountParam"),
    outputCountSelect: document.getElementById("outputCountSelect"),
    videoDurationParam: document.getElementById("videoDurationParam"),
    durationSelect: document.getElementById("durationSelect"),
    videoAudioParam: document.getElementById("videoAudioParam"),
    generateAudioCheckbox: document.getElementById("generateAudioCheckbox"),

    generateBtn: document.getElementById("generateBtn"),
    pollingActions: document.getElementById("pollingActions"),
    pollNowBtn: document.getElementById("pollNowBtn"),
    stopPollBtn: document.getElementById("stopPollBtn"),
    outputStage: document.getElementById("outputStage"),

    historyList: document.getElementById("historyList"),
    clearHistoryBtn: document.getElementById("clearHistoryBtn"),

    debugRequest: document.getElementById("debugRequest"),
    debugResponse: document.getElementById("debugResponse"),

    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightboxImg"),
    closeLightboxBtn: document.getElementById("closeLightboxBtn"),
  };

  // 工具函式
  function uid() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function showStatus(message, type = "info") {
    el.statusBanner.textContent = message;
    el.statusBanner.className = `status-banner ${type}`;
  }

  function clearStatus() {
    el.statusBanner.className = "status-banner hidden";
    el.statusBanner.textContent = "";
  }

  function getApiKey() {
    return el.apiKeyInput.value.trim();
  }

  function getCurrentModels() {
    return state.mode === "image" ? state.imageModels : state.videoModels;
  }

  function getSelectedModelId() {
    if (el.useCustomModelCheckbox.checked) {
      return el.customModelInput.value.trim();
    }
    return el.modelSelect.value;
  }

  function getSelectedModelObject() {
    const id = getSelectedModelId();
    return getCurrentModels().find((m) => m.id === id) || null;
  }

  function setDebug(reqObj, resObj) {
    if (reqObj !== undefined) {
      el.debugRequest.textContent = formatJsonForDebug(reqObj);
    }
    if (resObj !== undefined) {
      el.debugResponse.textContent = formatJsonForDebug(resObj);
    }
  }

  function formatJsonForDebug(data) {
    try {
      return JSON.stringify(
        data,
        (key, value) => {
          if (
            typeof value === "string" &&
            value.length > 260 &&
            (value.startsWith("data:") || key === "b64_json" || key === "data")
          ) {
            return `${value.slice(0, 80)}...（已省略，共 ${value.length} 字元）`;
          }
          return value;
        },
        2
      );
    } catch {
      return String(data);
    }
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error(`無法讀取檔案：${file.name}`));
      reader.readAsDataURL(file);
    });
  }

  function dataUrlToBlob(dataUrl) {
    return fetch(dataUrl).then((res) => res.blob());
  }

  function guessAudioFormat(nameOrMime) {
    const s = String(nameOrMime || "").toLowerCase();
    if (s.includes("wav")) return "wav";
    if (s.includes("mp3") || s.includes("mpeg")) return "mp3";
    if (s.includes("ogg")) return "ogg";
    if (s.includes("m4a") || s.includes("mp4")) return "m4a";
    if (s.includes("webm")) return "webm";
    if (s.includes("flac")) return "flac";
    return "mp3";
  }

  function extFromMime(mime, fallback = "bin") {
    const m = String(mime || "").toLowerCase();
    if (m.includes("png")) return "png";
    if (m.includes("jpeg") || m.includes("jpg")) return "jpg";
    if (m.includes("webp")) return "webp";
    if (m.includes("gif")) return "gif";
    if (m.includes("svg")) return "svg";
    if (m.includes("mp4")) return "mp4";
    if (m.includes("webm")) return "webm";
    return fallback;
  }

  function parseApiError(status, payload) {
    const err = payload?.error && typeof payload.error === "object" ? payload.error : {};
    const code = typeof err.code === "string" ? err.code : "";
    const rawMsg =
      err.message ||
      payload?.message ||
      (typeof payload === "string" ? payload : "");
    const detail = rawMsg
      ? `\n詳細：${rawMsg}${code ? ` [${code}]` : ""}${err.tid ? `（tid：${err.tid}）` : ""}`
      : code
      ? `\n錯誤代碼：${code}`
      : "";

    if (status === 401) {
      return `AIHubMix API Key 無效或已過期（HTTP 401）。請檢查你貼上的 Key。${detail}`;
    }
    if (status === 402) {
      return `AIHubMix 帳戶額度不足（HTTP 402）。請先到 aihubmix.com 儲值後再試。${detail}`;
    }
    if (status === 403 && code === "async_not_enabled") {
      return `此帳戶尚未開啟 AIHubMix 的「非同步任務」功能（HTTP 403）。請先到 https://console.aihubmix.com/async-tasks 開啟後再試。${detail}`;
    }
    if (status === 403) {
      return `無權存取（HTTP 403）。請檢查 API Key 權限或 IP 限制。${detail}`;
    }
    if (status === 404 && code === "model_not_found") {
      return `找不到模型（HTTP 404）。請確認模型 ID 是否正確。${detail}`;
    }
    if (status === 404) {
      return `找不到資源（HTTP 404）。${detail}`;
    }
    if (status === 409) {
      return `結果尚未就緒（HTTP 409），請稍後再試。${detail}`;
    }
    if (status === 410) {
      return `結果已過期（HTTP 410），無法再下載，需要重新生成。${detail}`;
    }
    if (status === 413) {
      const hint = code === "request_too_large" ? "整個請求上限為 32 MiB，請縮小圖片或音訊。" : "請縮小圖片或音訊後再試。";
      return `請求或媒體太大（HTTP 413）。${hint}${detail}`;
    }
    if (status === 422) {
      return `生成內容被模型廠商攔截（HTTP 422）。請修改提示詞或輸入內容後再試。${detail}`;
    }
    if (status === 429) {
      return `請求過於頻繁或超出限流（HTTP 429），請稍後再試。${detail}`;
    }
    if (status === 504 && code === "sync_timeout") {
      return `生成未在等待時間內完成（HTTP 504 sync_timeout）。可稍後再試，或減少張數／降低解析度。${detail}`;
    }
    if (status === 400) {
      const fallback = "請嘗試調整長寬比、解析度、尺寸或時長，或移除不支援的參考素材。";
      return `請求參數不符此模型要求（HTTP 400）。${rawMsg || fallback}${code ? ` [${code}]` : ""}${err.tid ? `（tid：${err.tid}）` : ""}`;
    }
    return `AIHubMix API 錯誤（HTTP ${status}）：${rawMsg || "未知錯誤"}${code ? ` [${code}]` : ""}${err.tid ? `（tid：${err.tid}）` : ""}`;
  }

  function taskErrorMessage(task) {
    const err = task?.error;
    if (err) {
      return `${err.message || "生成失敗"}${err.code ? `（${err.code}）` : ""}`;
    }
    return `任務狀態：${task?.status || "未知"}`;
  }

  function authHeaders(extra = {}) {
    const key = getApiKey();
    const headers = {
      ...extra,
    };
    if (key) {
      headers["Authorization"] = `Bearer ${key}`;
    }
    return headers;
  }

  // 初始化 API Key
  function initApiKey() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      el.apiKeyInput.value = saved;
      el.rememberKeyCheckbox.checked = true;
    }

    el.apiKeyInput.addEventListener("input", () => {
      if (el.rememberKeyCheckbox.checked) {
        const val = getApiKey();
        if (val) localStorage.setItem(STORAGE_KEY, val);
        else localStorage.removeItem(STORAGE_KEY);
      }
    });

    el.rememberKeyCheckbox.addEventListener("change", () => {
      if (el.rememberKeyCheckbox.checked && getApiKey()) {
        localStorage.setItem(STORAGE_KEY, getApiKey());
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    });

    el.toggleKeyBtn.addEventListener("click", () => {
      const isPassword = el.apiKeyInput.type === "password";
      el.apiKeyInput.type = isPassword ? "text" : "password";
    });
  }

  // 載入 AIHubMix 線上模型目錄（公開介面，不需 Key；schema 沿用內建版本）
  function normalizeDirectoryList(items, mode) {
    if (!Array.isArray(items)) return [];
    const bundled = mode === "image" ? BUNDLED_DATA.imageModels || [] : BUNDLED_DATA.videoModels || [];
    const schemaById = new Map(bundled.map((m) => [m.id, m.schema]));
    return items
      .map((item) => ({
        id: item.model_id,
        name: item.model_name || item.model_id,
        description: item.desc || "",
        inputModalities: String(item.input_modalities || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        pricingLines: Array.isArray(item.pricing_lines)
          ? item.pricing_lines
              .filter((l) => typeof l?.cost_usd === "number")
              .map((l) => ({ billable: l.billable, unit: l.unit, cost_usd: l.cost_usd }))
          : [],
        schema: schemaById.get(item.model_id) || null,
      }))
      .filter((m) => m.id);
  }

  async function loadModelsFromApi() {
    el.loadModelsBtn.disabled = true;
    el.loadModelsBtn.textContent = "載入中...";
    showStatus("正在從 AIHubMix 載入最新的圖片與影片模型清單...", "info");

    try {
      const [imgRes, vidRes] = await Promise.allSettled([
        fetch(IMAGE_MODELS_URL, { headers: { Accept: "application/json" } }),
        fetch(VIDEO_MODELS_URL, { headers: { Accept: "application/json" } }),
      ]);

      let loadedCount = 0;

      if (imgRes.status === "fulfilled" && imgRes.value.ok) {
        const data = await imgRes.value.json();
        const list = normalizeDirectoryList(data?.data, "image");
        if (list.length > 0) {
          state.imageModels = list;
          state.modelSources.image = "online";
          loadedCount += list.length;
        }
      }

      if (vidRes.status === "fulfilled" && vidRes.value.ok) {
        const data = await vidRes.value.json();
        const list = normalizeDirectoryList(data?.data, "video");
        if (list.length > 0) {
          state.videoModels = list;
          state.modelSources.video = "online";
          loadedCount += list.length;
        }
      }

      renderModelOptions();
      updateParamsUI();

      if (loadedCount > 0) {
        showStatus(
          `已載入最新 AIHubMix 模型清單：圖片 ${state.imageModels.length} 個、影片 ${state.videoModels.length} 個。`,
          "success"
        );
      } else {
        showStatus(
          "無法取得 AIHubMix 線上模型清單，已保留內建清單；你也可以勾選「手動輸入模型 ID」。",
          "warning"
        );
      }
    } catch (err) {
      showStatus(`載入模型失敗：${err.message}`, "error");
    } finally {
      el.loadModelsBtn.disabled = false;
      el.loadModelsBtn.textContent = "載入模型";
    }
  }

  // 模型 Schema 解析（AIHubMix /call/schema 的請求 JSON Schema）
  function getSchema(model) {
    return model && model.schema && typeof model.schema === "object" ? model.schema : null;
  }

  function propOf(model, name) {
    const schema = getSchema(model);
    return (schema && schema.properties && schema.properties[name]) || null;
  }

  function supportsField(model, name) {
    const schema = getSchema(model);
    if (!schema) return true; // 沒有 schema（自訂模型）時採盡力而為
    return Boolean(schema.properties && schema.properties[name]);
  }

  function isFieldRequired(model, name) {
    const schema = getSchema(model);
    if (!schema) return name === "prompt";
    return Array.isArray(schema.required) && schema.required.includes(name);
  }

  function collectEnumValues(prop) {
    const values = [];
    if (!prop || typeof prop !== "object") return values;
    const push = (v) => {
      if (v !== null && v !== undefined && !values.includes(v)) values.push(v);
    };
    if (Array.isArray(prop.enum)) prop.enum.forEach(push);
    if (prop.const !== undefined) push(prop.const);
    for (const key of ["anyOf", "oneOf", "allOf"]) {
      if (Array.isArray(prop[key])) {
        prop[key].forEach((sub) => collectEnumValues(sub).forEach(push));
      }
    }
    return values;
  }

  function collectIntegerRange(prop) {
    if (!prop || typeof prop !== "object") return null;
    const topMin = typeof prop.minimum === "number" ? prop.minimum : null;
    const topMax = typeof prop.maximum === "number" ? prop.maximum : null;
    if (topMin !== null || topMax !== null) return { min: topMin, max: topMax };
    for (const key of ["anyOf", "oneOf", "allOf"]) {
      if (Array.isArray(prop[key])) {
        for (const sub of prop[key]) {
          const range = collectIntegerRange(sub);
          if (range) return range;
        }
      }
    }
    const types = Array.isArray(prop.type) ? prop.type : [prop.type];
    if (types.includes("integer")) return { min: null, max: null };
    return null;
  }

  function getDurationOptions(model) {
    if (!getSchema(model)) return { values: VIDEO_MODE_DEFAULT_DURATIONS, hasAuto: false };
    const prop = propOf(model, "duration");
    if (!prop) return null;
    const allEnums = collectEnumValues(prop);
    const hasAuto = allEnums.includes(-1);
    const values = allEnums.filter((v) => typeof v === "number" && v > 0).sort((a, b) => a - b);
    if (values.length > 0) return { values, hasAuto };
    const range = collectIntegerRange(prop);
    if (range && range.min !== null && range.max !== null && range.max >= range.min) {
      const out = [];
      for (let v = Math.max(1, range.min); v <= Math.min(range.max, 120); v += 1) out.push(v);
      return { values: out, hasAuto };
    }
    return null;
  }

  function getImageCountOptions(model) {
    if (!getSchema(model)) return [1, 2, 3, 4];
    const prop = propOf(model, "n");
    if (!prop) return [];
    const range = collectIntegerRange(prop);
    const min = Math.max(1, range?.min ?? 1);
    const max = Math.min(range?.max ?? 4, 10);
    const out = [];
    for (let i = min; i <= Math.max(min, max); i += 1) out.push(i);
    return out;
  }

  function getVideoAudioCapability(model) {
    if (!getSchema(model)) return { supports: true, allowsFalse: true, defaultOn: false };
    const prop = propOf(model, "generate_audio");
    if (!prop) return { supports: false, allowsFalse: false, defaultOn: true };
    const enumVals = Array.isArray(prop.enum) ? prop.enum : null;
    const types = Array.isArray(prop.type) ? prop.type : prop.type ? [prop.type] : [];
    const allowsFalse = enumVals ? enumVals.includes(false) : types.includes("boolean");
    return { supports: true, allowsFalse, defaultOn: prop.default !== false };
  }

  function getVideoImageRoleCapabilities(model) {
    const schema = getSchema(model);
    if (!schema) return { frames: true, refs: true };
    const props = schema.properties || {};
    return { frames: "frame_images" in props, refs: "input_references" in props };
  }

  function getVideoImageRole() {
    const checked = document.querySelector('input[name="videoImageRole"]:checked');
    return checked ? checked.value : "frame_images";
  }

  function getEffectiveVideoImageRole(model) {
    const caps = getVideoImageRoleCapabilities(model);
    if (caps.frames && caps.refs) return getVideoImageRole();
    if (caps.frames) return "frame_images";
    if (caps.refs) return "input_references";
    return "none";
  }

  function modelSupportsInput(model, kind) {
    const mods = model?.inputModalities;
    if (!Array.isArray(mods) || mods.length === 0) return true;
    return mods.includes(kind);
  }

  function getPriceSummary(model) {
    const lines = Array.isArray(model?.pricingLines) ? model.pricingLines : [];
    const pick = (names) => lines.filter((l) => names.includes(l.billable) && typeof l.cost_usd === "number");
    let arr = pick(["video_generation"]);
    if (arr.length === 0) arr = pick(["image_generation"]);
    if (arr.length === 0) arr = pick(["upstream_cost"]);
    if (arr.length === 0) arr = pick(["output_image_tokens"]);
    if (arr.length === 0) arr = pick(["input_image_tokens"]);
    if (arr.length === 0) return "";

    const costs = [...new Set(arr.map((l) => l.cost_usd))].sort((a, b) => a - b);
    const unitLabel =
      { second: "秒", image: "張", million_tokens: "百萬 tokens", request: "次", usd: "" }[arr[0].unit] ??
      arr[0].unit ??
      "";
    const range = costs.length === 1 ? `$${costs[0]}` : `$${costs[0]}–$${costs[costs.length - 1]}`;
    return unitLabel ? `${range} / ${unitLabel}` : range;
  }

  // 模式切換
  function switchMode(newMode) {
    state.mode = newMode;
    el.modeImageBtn.classList.toggle("active", newMode === "image");
    el.modeImageBtn.setAttribute("aria-selected", String(newMode === "image"));
    el.modeVideoBtn.classList.toggle("active", newMode === "video");
    el.modeVideoBtn.setAttribute("aria-selected", String(newMode === "video"));

    el.generateBtn.textContent = newMode === "image" ? "開始生成圖片" : "開始生成影片";
    el.modelSearchInput.value = "";
    renderModelOptions();
    updateAudioHint();
    updateParamsUI();
  }

  // 渲染模型下拉選單
  function renderModelOptions() {
    const models = getCurrentModels();
    const source = state.modelSources[state.mode];
    const query = el.modelSearchInput.value.trim().toLowerCase();

    const filtered = query
      ? models.filter(
          (m) =>
            (m.id || "").toLowerCase().includes(query) ||
            (m.name || "").toLowerCase().includes(query)
        )
      : models;

    el.modelCountBadge.textContent =
      source === "online"
        ? `AIHubMix 線上 ${models.length} 個`
        : source === "bundled"
        ? `內建 ${models.length} 個`
        : `預設 ${models.length} 個`;

    const previousValue = state.modelSelection[state.mode] || el.modelSelect.value;
    el.modelSelect.innerHTML = "";

    if (filtered.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "找不到符合的模型，請清除搜尋或手動輸入 ID";
      el.modelSelect.appendChild(opt);
      updateModelMeta();
      return;
    }

    for (const model of filtered) {
      const opt = document.createElement("option");
      opt.value = model.id;
      opt.textContent = model.name ? `${model.name} (${model.id})` : model.id;
      el.modelSelect.appendChild(opt);
    }

    if (filtered.some((m) => m.id === previousValue)) {
      el.modelSelect.value = previousValue;
    }

    updateModelMeta();
  }

  function updateModelMeta() {
    const model = getSelectedModelObject();
    el.modelMeta.innerHTML = "";

    if (el.useCustomModelCheckbox.checked) {
      const chip = document.createElement("span");
      chip.className = "meta-chip";
      chip.textContent = "自訂模型模式（參數介面為通用選項）";
      el.modelMeta.appendChild(chip);
      return;
    }

    if (!model) return;

    const chip = (text) => {
      const span = document.createElement("span");
      span.className = "meta-chip";
      span.textContent = text;
      el.modelMeta.appendChild(span);
    };

    const inputs = Array.isArray(model.inputModalities) ? model.inputModalities : [];
    if (inputs.length > 0) {
      const map = { text: "文字", image: "圖片", audio: "聲音", video: "影片", pdf: "PDF", document: "文件", link: "連結" };
      chip(`支援輸入：${inputs.map((i) => map[i] || i).join(" / ")}`);
    }

    if (state.mode === "video") {
      const roleCaps = getVideoImageRoleCapabilities(model);
      if (roleCaps.frames) chip("幀控制：首幀 / 尾幀");
      const audioCap = getVideoAudioCapability(model);
      if (audioCap.supports) chip(audioCap.allowsFalse ? "可選是否生成聲音" : "預設生成聲音");
    }

    const price = getPriceSummary(model);
    if (price) chip(`參考價：${price}`);

    if (model.description) {
      const desc = document.createElement("div");
      desc.className = "model-desc";
      desc.textContent = model.description;
      el.modelMeta.appendChild(desc);
    }
  }

  function fillSelect(selectEl, options, includeDefault = true) {
    const prev = selectEl.value;
    selectEl.innerHTML = "";
    if (includeDefault) {
      const def = document.createElement("option");
      def.value = "";
      def.textContent = "模型預設";
      selectEl.appendChild(def);
    }
    for (const val of options) {
      const opt = document.createElement("option");
      opt.value = String(val);
      opt.textContent = String(val);
      selectEl.appendChild(opt);
    }
    if (Array.from(selectEl.options).some((o) => o.value === prev)) {
      selectEl.value = prev;
    }
  }

  function fillDurationSelect(selectEl, { values, hasAuto }) {
    const prev = selectEl.value;
    selectEl.innerHTML = "";
    const def = document.createElement("option");
    def.value = "";
    def.textContent = "模型預設";
    selectEl.appendChild(def);
    if (hasAuto) {
      const auto = document.createElement("option");
      auto.value = "-1";
      auto.textContent = "自動（由模型決定）";
      selectEl.appendChild(auto);
    }
    for (const val of values) {
      const opt = document.createElement("option");
      opt.value = String(val);
      opt.textContent = `${val} 秒`;
      selectEl.appendChild(opt);
    }
    if (Array.from(selectEl.options).some((o) => o.value === prev)) {
      selectEl.value = prev;
    }
  }

  function getSelectedSizeValue() {
    if (el.sizeParam.classList.contains("hidden")) return "";
    if (!el.sizeInput.classList.contains("hidden")) return el.sizeInput.value.trim();
    return el.sizeSelect.value;
  }

  // size 屬性有實際 enum 選項時用下拉選單，否則（自由輸入寬高或只有 auto）用文字輸入
  function getSizeControl(model) {
    const prop = propOf(model, "size");
    if (!prop) return null;
    const values = collectEnumValues(prop).filter((v) => typeof v === "string");
    const meaningful = values.filter((v) => v !== "auto");
    return meaningful.length > 0 ? { kind: "select", values } : { kind: "input" };
  }

  // 依模型 Schema 動態調整可控參數
  function updateParamsUI() {
    const model = getSelectedModelObject();
    const hasSchema = Boolean(getSchema(model));

    // 長寬比
    const arValues = hasSchema
      ? collectEnumValues(propOf(model, "aspect_ratio")).filter((v) => typeof v === "string")
      : state.mode === "image"
      ? IMAGE_MODE_DEFAULT_RATIOS
      : VIDEO_MODE_DEFAULT_RATIOS;
    el.aspectRatioParam.classList.toggle("hidden", arValues.length === 0);
    if (arValues.length > 0) fillSelect(el.aspectRatioSelect, arValues, true);

    // 解析度
    const resValues = hasSchema
      ? collectEnumValues(propOf(model, "resolution")).filter((v) => typeof v === "string")
      : state.mode === "image"
      ? IMAGE_MODE_DEFAULT_RESOLUTIONS
      : VIDEO_MODE_DEFAULT_RESOLUTIONS;
    el.resolutionParam.classList.toggle("hidden", resValues.length === 0);
    if (resValues.length > 0) fillSelect(el.resolutionSelect, resValues, true);

    if (state.mode === "image") {
      el.videoDurationParam.classList.add("hidden");
      el.videoAudioParam.classList.add("hidden");
      el.videoImageRoleRow.classList.add("hidden");

      // 生成張數
      const countOptions = getImageCountOptions(model);
      const showCount = countOptions.length > 1;
      el.imageCountParam.classList.toggle("hidden", !showCount);
      if (showCount) fillSelect(el.outputCountSelect, countOptions, false);

      // 尺寸（size）
      const sizeControl = hasSchema ? getSizeControl(model) : null;
      const showSize = Boolean(sizeControl);
      el.sizeParam.classList.toggle("hidden", !showSize);
      if (showSize) {
        const useSelect = sizeControl.kind === "select";
        el.sizeSelect.classList.toggle("hidden", !useSelect);
        el.sizeInput.classList.toggle("hidden", useSelect);
        if (useSelect) {
          fillSelect(el.sizeSelect, sizeControl.values, true);
        } else {
          el.sizeInput.placeholder = "例如 1024x1024 或 auto（留空＝模型預設）";
        }
      }
    } else {
      el.imageCountParam.classList.add("hidden");
      el.sizeParam.classList.add("hidden");

      // 影片長度
      const duration = getDurationOptions(model);
      const showDuration = Boolean(duration);
      el.videoDurationParam.classList.toggle("hidden", !showDuration);
      if (showDuration) fillDurationSelect(el.durationSelect, duration);

      // 生成聲音
      const audioCap = getVideoAudioCapability(model);
      const showAudio = audioCap.supports && audioCap.allowsFalse;
      el.videoAudioParam.classList.toggle("hidden", !showAudio);
      if (showAudio) el.generateAudioCheckbox.checked = audioCap.defaultOn;

      // 圖片用途（首尾幀 / 參考圖）
      const roleCaps = getVideoImageRoleCapabilities(model);
      el.videoImageRoleRow.classList.toggle("hidden", !(roleCaps.frames && roleCaps.refs));
    }

    renderImagePreviews();
  }

  // 圖片輸入處理
  async function addImageFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) return;

    for (const file of files) {
      try {
        const dataUrl = await fileToDataUrl(file);
        const defaultFrame = state.images.length === 0 ? "first_frame" : "last_frame";
        state.images.push({
          id: uid(),
          name: file.name,
          url: dataUrl,
          isDataUrl: true,
          frameType: defaultFrame,
        });
      } catch (err) {
        showStatus(err.message, "error");
      }
    }
    renderImagePreviews();
  }

  function addImageUrl() {
    const url = el.imageUrlInput.value.trim();
    if (!url) return;
    try {
      new URL(url);
    } catch {
      showStatus("請輸入有效的圖片網址（需包含 https:// 或 http://）。", "warning");
      return;
    }
    const defaultFrame = state.images.length === 0 ? "first_frame" : "last_frame";
    state.images.push({
      id: uid(),
      name: url.split("/").pop()?.split("?")[0] || "網路圖片",
      url,
      isDataUrl: false,
      frameType: defaultFrame,
    });
    el.imageUrlInput.value = "";
    renderImagePreviews();
  }

  function renderImagePreviews() {
    el.imageCountLabel.textContent = `${state.images.length} 張`;
    el.imagePreviewList.innerHTML = "";
    const model = getSelectedModelObject();
    const showFrameSelect = state.mode === "video" && getEffectiveVideoImageRole(model) === "frame_images";

    state.images.forEach((img) => {
      const card = document.createElement("div");
      card.className = "preview-card";

      const imageEl = document.createElement("img");
      imageEl.src = img.url;
      imageEl.alt = img.name;
      imageEl.addEventListener("click", () => openLightbox(img.url));

      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "remove-btn";
      rmBtn.textContent = "✕";
      rmBtn.title = "移除圖片";
      rmBtn.addEventListener("click", () => {
        state.images = state.images.filter((x) => x.id !== img.id);
        renderImagePreviews();
      });

      const footer = document.createElement("div");
      footer.className = "card-footer";

      if (showFrameSelect) {
        const sel = document.createElement("select");
        [
          { value: "first_frame", label: "首幀" },
          { value: "last_frame", label: "尾幀" },
        ].forEach((optData) => {
          const opt = document.createElement("option");
          opt.value = optData.value;
          opt.textContent = optData.label;
          sel.appendChild(opt);
        });
        sel.value = img.frameType || "first_frame";
        sel.addEventListener("change", () => {
          img.frameType = sel.value;
        });
        footer.appendChild(sel);
      } else {
        const span = document.createElement("span");
        span.textContent = img.name.length > 14 ? `${img.name.slice(0, 12)}…` : img.name;
        span.title = img.name;
        footer.appendChild(span);
      }

      card.appendChild(imageEl);
      card.appendChild(rmBtn);
      card.appendChild(footer);
      el.imagePreviewList.appendChild(card);
    });
  }

  // 聲音輸入處理
  async function addAudioFiles(fileList) {
    const files = Array.from(fileList || []).filter(
      (f) => f.type.startsWith("audio/") || /\.(mp3|wav|m4a|ogg|webm|flac)$/i.test(f.name)
    );
    if (files.length === 0) return;

    for (const file of files) {
      try {
        const dataUrl = await fileToDataUrl(file);
        state.audios.push({
          id: uid(),
          name: file.name,
          url: dataUrl,
          format: guessAudioFormat(file.type || file.name),
          isDataUrl: true,
        });
      } catch (err) {
        showStatus(err.message, "error");
      }
    }
    renderAudioPreviews();
  }

  function addAudioUrl() {
    const url = el.audioUrlInput.value.trim();
    if (!url) return;
    try {
      new URL(url);
    } catch {
      showStatus("請輸入有效的音訊網址（需包含 https:// 或 http://）。", "warning");
      return;
    }
    state.audios.push({
      id: uid(),
      name: url.split("/").pop()?.split("?")[0] || "網路音訊",
      url,
      format: guessAudioFormat(url),
      isDataUrl: false,
    });
    el.audioUrlInput.value = "";
    renderAudioPreviews();
  }

  function renderAudioPreviews() {
    el.audioPreviewList.innerHTML = "";
    const hasLocalAudio = state.audios.some((a) => a.isDataUrl);
    el.transcribeAudioBtn.classList.toggle("hidden", !hasLocalAudio);

    state.audios.forEach((aud) => {
      const item = document.createElement("div");
      item.className = "audio-item";

      const top = document.createElement("div");
      top.className = "audio-item-top";

      const name = document.createElement("span");
      name.className = "audio-item-name";
      name.textContent = aud.name;
      name.title = aud.name;

      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "text-btn";
      rmBtn.textContent = "移除";
      rmBtn.addEventListener("click", () => {
        state.audios = state.audios.filter((x) => x.id !== aud.id);
        renderAudioPreviews();
      });

      const player = document.createElement("audio");
      player.controls = true;
      player.src = aud.url;

      top.appendChild(name);
      top.appendChild(rmBtn);
      item.appendChild(top);
      item.appendChild(player);
      el.audioPreviewList.appendChild(item);
    });

    updateAudioHint();
  }

  function updateAudioHint() {
    if (state.mode === "image" && state.audios.length > 0) {
      el.audioHint.textContent =
        "提醒：AIHubMix 圖片生成模型不接收音訊檔。建議按上方「轉成文字提示詞」用 Whisper 將聲音轉成文字，再交由圖片模型使用。";
    } else if (state.mode === "video") {
      el.audioHint.textContent =
        "提示：影片生成時，聲音會以 audio_url 加入 input_references（需選擇支援音訊的影片模型，例如 Seedance／Muse／Happywan 等）；模型不支援時聲音會被忽略。也可先按「轉成文字提示詞」。";
    } else {
      el.audioHint.textContent =
        "提示：你可以上傳音訊、直接錄音，或貼上公開音訊 URL；按「轉成文字提示詞」可使用 AIHubMix Whisper 將聲音轉成文字。";
    }
  }

  // 麥克風錄音
  async function toggleRecording() {
    if (state.isRecording && state.mediaRecorder) {
      state.mediaRecorder.stop();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showStatus("此瀏覽器不支援錄音功能，請改用上傳音訊檔。", "warning");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      state.recordingChunks = [];
      state.mediaRecorder = recorder;
      state.isRecording = true;

      el.recordAudioBtn.textContent = "停止錄音";
      el.recordAudioBtn.classList.add("btn-danger");
      el.recordAudioBtn.classList.remove("btn-secondary");
      el.recordStatus.textContent = "錄音中...";

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) state.recordingChunks.push(event.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        state.isRecording = false;
        el.recordAudioBtn.textContent = "開始錄音";
        el.recordAudioBtn.classList.remove("btn-danger");
        el.recordAudioBtn.classList.add("btn-secondary");
        el.recordStatus.textContent = "";

        const blob = new Blob(state.recordingChunks, { type: recorder.mimeType || "audio/webm" });
        const ext = guessAudioFormat(blob.type);
        const file = new File(
          [blob],
          `錄音-${new Date().toLocaleTimeString("zh-HK", { hour12: false }).replace(/:/g, "")}.${ext}`,
          { type: blob.type }
        );
        await addAudioFiles([file]);
      };

      recorder.start();
    } catch (err) {
      showStatus(`無法存取麥克風：${err.message}`, "error");
    }
  }

  // 語音轉文字（AIHubMix /v1/audio/transcriptions，Whisper）
  async function transcribeAudioToPrompt() {
    const key = getApiKey();
    if (!key) {
      showStatus("請先填入 AIHubMix API Key 才能轉換聲音。", "warning");
      return;
    }
    const localAudio = state.audios.find((a) => a.isDataUrl && a.url);
    if (!localAudio) {
      showStatus("「轉成文字提示詞」目前支援上傳或錄製的本機音訊檔。", "warning");
      return;
    }

    el.transcribeAudioBtn.disabled = true;
    el.transcribeAudioBtn.textContent = "轉換中...";

    try {
      const blob = await dataUrlToBlob(localAudio.url);
      if (blob.size > TRANSCRIBE_MAX_BYTES) {
        throw new Error(
          `音訊檔超過 Whisper 的 25MB 上限（目前約 ${(blob.size / 1024 / 1024).toFixed(1)}MB），請縮短或壓縮後再試。`
        );
      }

      const form = new FormData();
      form.append("file", blob, localAudio.name || "audio.webm");
      form.append("model", TRANSCRIBE_MODEL);
      form.append("response_format", "text");
      form.append("temperature", "0.2");

      showStatus(`正在透過 AIHubMix 語音轉文字（${TRANSCRIBE_MODEL}）將聲音轉成文字...`, "info");
      setDebug(
        {
          endpoint: TRANSCRIBE_URL,
          method: "POST",
          body: {
            model: TRANSCRIBE_MODEL,
            response_format: "text",
            temperature: 0.2,
            file: `${localAudio.name || "audio"}（${blob.type || "audio"}，${blob.size} bytes）`,
          },
        },
        undefined
      );

      const res = await fetch(TRANSCRIBE_URL, {
        method: "POST",
        headers: authHeaders(),
        body: form,
      });

      const contentType = res.headers.get("content-type") || "";
      let text = "";

      if (contentType.includes("json")) {
        const payload = await res.json().catch(() => null);
        setDebug(undefined, payload);
        if (!res.ok) throw new Error(parseApiError(res.status, payload));
        text = typeof payload?.text === "string" ? payload.text : "";
      } else {
        const raw = await res.text();
        setDebug(undefined, raw.length > 2000 ? `${raw.slice(0, 2000)}...（共 ${raw.length} 字元）` : raw);
        if (!res.ok) {
          let parsed = null;
          try {
            parsed = JSON.parse(raw);
          } catch {
            parsed = raw;
          }
          throw new Error(parseApiError(res.status, parsed));
        }
        text = raw;
      }

      if (text.trim()) {
        el.promptInput.value = el.promptInput.value.trim()
          ? `${el.promptInput.value.trim()}\n${text.trim()}`
          : text.trim();
        showStatus("已將聲音內容轉成文字並填入提示詞！", "success");
      } else {
        showStatus("Whisper 未回傳文字內容，請檢視下方除錯資訊。", "warning");
      }
    } catch (err) {
      showStatus(`聲音轉換失敗：${err.message}`, "error");
    } finally {
      el.transcribeAudioBtn.disabled = false;
      el.transcribeAudioBtn.textContent = "轉成文字提示詞";
    }
  }

  // 主生成流程
  async function handleGenerate() {
    clearStatus();
    const key = getApiKey();
    if (!key) {
      showStatus("請先在右上角填入你的 AIHubMix API Key。", "warning");
      el.apiKeyInput.focus();
      return;
    }

    const modelId = getSelectedModelId();
    if (!modelId) {
      showStatus("請選擇或手動輸入一個模型 ID。", "warning");
      return;
    }

    const modelObj = getSelectedModelObject();
    const prompt = el.promptInput.value.trim();

    if (!prompt && isFieldRequired(modelObj, "prompt")) {
      showStatus("此模型必須填寫提示詞（prompt）。", "warning");
      el.promptInput.focus();
      return;
    }
    if (!prompt && state.images.length === 0 && state.audios.length === 0) {
      showStatus("請至少輸入文字提示詞、圖片或聲音其中一項。", "warning");
      return;
    }

    stopPolling();

    if (state.mode === "image") {
      await generateImage(modelId, modelObj, prompt);
    } else {
      await generateVideo(modelId, modelObj, prompt);
    }
  }

  function setLoadingStage(title, subtitle) {
    el.outputStage.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "loading-state";

    const spinner = document.createElement("div");
    spinner.className = "spinner";

    const t = document.createElement("p");
    t.className = "loading-title";
    t.textContent = title;

    const s = document.createElement("p");
    s.className = "loading-sub";
    s.id = "loadingSubText";
    s.textContent = subtitle;

    wrap.appendChild(spinner);
    wrap.appendChild(t);
    wrap.appendChild(s);
    el.outputStage.appendChild(wrap);
  }

  function setGeneratingUI(active) {
    state.isGenerating = active;
    el.generateBtn.disabled = active;
    el.generateBtn.textContent = active
      ? "生成中..."
      : state.mode === "image"
      ? "開始生成圖片"
      : "開始生成影片";
  }

  // 圖片生成：POST /ai/v1/images/generations（同步；必要時輪詢 /ai/v1/images/{id}）
  function buildImageRequestBody(modelId, modelObj, prompt) {
    const body = { model: modelId };
    const warnings = [];

    if (prompt) body.prompt = prompt;

    const aspectRatio = el.aspectRatioSelect.value;
    if (aspectRatio && supportsField(modelObj, "aspect_ratio")) body.aspect_ratio = aspectRatio;

    const resolution = el.resolutionSelect.value;
    if (resolution && supportsField(modelObj, "resolution")) body.resolution = resolution;

    const size = getSelectedSizeValue();
    if (size && supportsField(modelObj, "size")) body.size = size;

    const n = Number(el.outputCountSelect.value);
    if (Number.isFinite(n) && n >= 1 && supportsField(modelObj, "n")) body.n = n;

    if (state.images.length > 0) {
      if (!modelSupportsInput(modelObj, "image")) {
        warnings.push("所選模型不接受圖片輸入，已忽略你加入的圖片。");
      } else if (supportsField(modelObj, "images")) {
        body.images = state.images.map((img) => img.url);
      } else if (supportsField(modelObj, "image")) {
        body.image = state.images[0].url;
        if (state.images.length > 1) warnings.push("此模型只接受單張輸入圖片，已使用第一張。");
      } else {
        warnings.push("所選模型不支援參考圖片，已忽略你加入的圖片。");
      }
    }

    if (state.audios.length > 0) {
      warnings.push("圖片模型不接收音訊檔，本次已自動以文字及圖片送出。如需使用聲音，請先按「轉成文字提示詞」。");
    }

    return { body, warnings };
  }

  function isTerminalTaskStatus(status) {
    return ["completed", "failed", "cancelled"].includes(String(status || "").toLowerCase());
  }

  async function waitForImageTask(taskId) {
    const pollUrl = `${API_BASE}/ai/v1/images/${taskId}`;
    for (let i = 0; i < IMAGE_POLL_MAX_TRIES; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, IMAGE_POLL_INTERVAL_MS));
      const res = await fetch(pollUrl, { headers: authHeaders() });
      const payload = await res.json().catch(() => null);
      setDebug(undefined, payload);
      if (!res.ok) throw new Error(parseApiError(res.status, payload));
      if (isTerminalTaskStatus(payload?.status)) return payload;
    }
    throw new Error(`等待圖片任務超時（任務 ID：${taskId}），請查看除錯資訊。`);
  }

  async function downloadImageItems(task) {
    const outputs = (Array.isArray(task?.output) ? task.output : [])
      .slice()
      .sort((a, b) => (a?.index ?? 0) - (b?.index ?? 0));
    const items = [];

    for (let i = 0; i < outputs.length; i += 1) {
      const out = outputs[i] || {};
      let blob = null;
      let src = null;

      if (out.b64_json) {
        const mime = out.content_type || "image/png";
        src = `data:${mime};base64,${out.b64_json}`;
        try {
          blob = await dataUrlToBlob(src);
        } catch {
          blob = null;
        }
      } else if (out.content_url) {
        const res = await fetch(out.content_url, { headers: authHeaders() });
        if (!res.ok) {
          const errPayload = await res.json().catch(() => null);
          throw new Error(`下載生成圖片失敗：${parseApiError(res.status, errPayload)}`);
        }
        blob = await res.blob();
        src = URL.createObjectURL(blob);
      }

      if (!src) continue;
      const ext = blob ? extFromMime(blob.type, "png") : "png";
      items.push({
        type: "image",
        src,
        blob,
        revisedPrompt: "",
        filename: `aihubmix-image-${Date.now()}-${i + 1}.${ext}`,
      });
    }
    return items;
  }

  async function generateImage(modelId, modelObj, prompt) {
    setGeneratingUI(true);
    setLoadingStage("正在生成圖片...", `模型：${modelId}`);

    const { body, warnings } = buildImageRequestBody(modelId, modelObj, prompt);
    if (warnings.length > 0) showStatus(warnings.join(" "), "warning");

    setDebug({ endpoint: IMAGE_GEN_URL, method: "POST", body }, undefined);

    try {
      const res = await fetch(IMAGE_GEN_URL, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(body),
      });

      const payload = await res.json().catch(() => null);
      setDebug(undefined, payload);

      if (!res.ok) {
        throw new Error(parseApiError(res.status, payload));
      }

      let task = payload;
      if (!isTerminalTaskStatus(task?.status)) {
        const taskId = task?.id;
        if (!taskId) {
          throw new Error("API 回應缺少任務資料，請展開下方「除錯資訊」查看回應內容。");
        }
        task = await waitForImageTask(taskId);
      }

      if (String(task?.status || "").toLowerCase() !== "completed") {
        throw new Error(`圖片生成失敗：${taskErrorMessage(task)}`);
      }

      const items = await downloadImageItems(task);
      if (items.length === 0) {
        throw new Error("API 已成功回應，但找不到圖片結果，請展開下方「除錯資訊」查看回應內容。");
      }

      renderResults(items);
      addToHistory({
        id: uid(),
        mode: "image",
        model: modelId,
        prompt: prompt || "（以參考圖生成）",
        items,
        createdAt: new Date(),
      });
      showStatus(`圖片生成完成（共 ${items.length} 張）！`, "success");
    } catch (err) {
      showErrorStage(err.message);
      showStatus(err.message, "error");
    } finally {
      setGeneratingUI(false);
    }
  }

  // 影片生成：POST /ai/v1/videos + 輪詢 GET /ai/v1/videos/{id}，完成後下載 /content
  function buildVideoRequestBody(modelId, modelObj, prompt) {
    const body = { model: modelId };
    const warnings = [];

    if (prompt) body.prompt = prompt;

    const aspectRatio = el.aspectRatioSelect.value;
    if (aspectRatio && supportsField(modelObj, "aspect_ratio")) body.aspect_ratio = aspectRatio;

    const resolution = el.resolutionSelect.value;
    if (resolution && supportsField(modelObj, "resolution")) body.resolution = resolution;

    const durationRaw = el.durationSelect.value;
    if (durationRaw !== "" && supportsField(modelObj, "duration")) {
      const duration = Number(durationRaw);
      if (Number.isFinite(duration) && duration !== 0) body.duration = duration;
    }

    const audioCap = getVideoAudioCapability(modelObj);
    if (audioCap.supports && audioCap.allowsFalse) {
      if (el.generateAudioCheckbox.checked) {
        body.generate_audio = true;
      } else if (getSchema(modelObj)) {
        body.generate_audio = false;
      }
    }

    const refs = [];
    const role = getEffectiveVideoImageRole(modelObj);
    const roleCaps = getVideoImageRoleCapabilities(modelObj);

    if (state.images.length > 0) {
      if (!modelSupportsInput(modelObj, "image") || (!roleCaps.frames && !roleCaps.refs)) {
        warnings.push("所選模型不接受圖片輸入，已忽略你加入的圖片。");
      } else if (role === "frame_images" && roleCaps.frames) {
        body.frame_images = state.images.map((img) => ({
          frame_type: img.frameType || "first_frame",
          image_url: { url: img.url },
        }));
      } else if (roleCaps.refs) {
        for (const img of state.images) {
          refs.push({ type: "image_url", url: img.url });
        }
      }
    }

    if (state.audios.length > 0) {
      if (roleCaps.refs && modelSupportsInput(modelObj, "audio")) {
        for (const aud of state.audios) {
          refs.push({ type: "audio_url", url: aud.url });
        }
      } else {
        warnings.push("所選模型不支援聲音參考，已忽略聲音輸入。");
      }
    }

    if (refs.length > 0) body.input_references = refs;

    return { body, warnings };
  }

  async function generateVideo(modelId, modelObj, prompt) {
    setGeneratingUI(true);
    setLoadingStage("正在提交影片生成任務...", `模型：${modelId}`);

    const { body, warnings } = buildVideoRequestBody(modelId, modelObj, prompt);
    if (warnings.length > 0) showStatus(warnings.join(" "), "warning");

    setDebug({ endpoint: VIDEO_GEN_URL, method: "POST", body }, undefined);

    try {
      const res = await fetch(VIDEO_GEN_URL, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(body),
      });

      const payload = await res.json().catch(() => null);
      setDebug(undefined, payload);

      if (!res.ok) {
        throw new Error(parseApiError(res.status, payload));
      }

      const taskId = payload?.id;
      if (!taskId) {
        throw new Error("未取得影片任務 ID，請查看除錯資訊。");
      }

      state.activeJob = {
        id: taskId,
        pollUrl: `${API_BASE}/ai/v1/videos/${taskId}`,
        model: modelId,
        prompt,
      };
      state.pollStartTime = Date.now();

      el.pollingActions.classList.remove("hidden");
      setLoadingStage(
        `影片生成中（${payload?.status || "pending"}）`,
        `任務 ID：${taskId} — 通常需要 30 秒至數分鐘，系統會自動每 15 秒查詢一次。`
      );

      if (String(payload?.status || "").toLowerCase() === "completed") {
        const job = state.activeJob;
        stopPolling(false);
        await finalizeVideoResult(payload, job);
        return;
      }

      showStatus("影片任務已提交，正在背景輪詢進度...", "info");
      scheduleNextPoll(POLL_INTERVAL_MS);
    } catch (err) {
      stopPolling();
      showErrorStage(err.message);
      showStatus(err.message, "error");
    }
  }

  function scheduleNextPoll(delayMs) {
    if (state.pollingTimer) clearTimeout(state.pollingTimer);
    state.pollingTimer = setTimeout(() => {
      state.pollingTimer = null;
      pollVideoStatus();
    }, delayMs);
  }

  function stopPolling(resetGenerating = true) {
    if (state.pollingTimer) {
      clearTimeout(state.pollingTimer);
      state.pollingTimer = null;
    }
    state.activeJob = null;
    el.pollingActions.classList.add("hidden");
    if (resetGenerating && state.isGenerating) setGeneratingUI(false);
  }

  async function pollVideoStatus() {
    const job = state.activeJob;
    if (!job || state.pollInFlight) return;
    state.pollInFlight = true;

    const elapsedSec = Math.round((Date.now() - state.pollStartTime) / 1000);

    try {
      const res = await fetch(job.pollUrl, { headers: authHeaders() });
      const payload = await res.json().catch(() => null);
      setDebug(undefined, payload);

      if (!res.ok) {
        throw new Error(parseApiError(res.status, payload));
      }
      if (state.activeJob !== job) return;

      const status = String(payload?.status || "").toLowerCase();

      if (status === "completed") {
        stopPolling(false);
        await finalizeVideoResult(payload, job);
        return;
      }

      if (status === "failed" || status === "cancelled") {
        stopPolling(false);
        const message = `影片生成失敗：${taskErrorMessage(payload)}`;
        showErrorStage(message);
        showStatus(message, "error");
        setGeneratingUI(false);
        return;
      }

      const sub = document.getElementById("loadingSubText");
      if (sub) {
        const progressText = typeof payload?.progress === "number" ? `（${payload.progress}%）` : "";
        sub.textContent = `任務 ID：${job.id} | 目前狀態：${status || "processing"}${progressText} | 已等待 ${elapsedSec} 秒`;
      }
      scheduleNextPoll(POLL_INTERVAL_MS);
    } catch (err) {
      if (state.activeJob !== job) return; // 已停止或已被新任務取代
      stopPolling(false);
      showErrorStage(err.message);
      showStatus(err.message, "error");
      setGeneratingUI(false);
    } finally {
      state.pollInFlight = false;
    }
  }

  async function finalizeVideoResult(payload, job) {
    const outputs = Array.isArray(payload?.output) ? payload.output : [];
    const contentUrl =
      outputs.find((o) => o && typeof o.content_url === "string")?.content_url ||
      `${API_BASE}/ai/v1/videos/${job.id}/content`;

    let blob = null;
    let fetchError = null;
    try {
      const res = await fetch(contentUrl, { headers: authHeaders() });
      if (res.ok) {
        blob = await res.blob();
      } else {
        const errPayload = await res.json().catch(() => null);
        fetchError = new Error(parseApiError(res.status, errPayload));
      }
    } catch (err) {
      fetchError = err;
    }

    if (!blob) {
      throw new Error(`影片已生成，但下載影片內容失敗：${fetchError ? fetchError.message : "未知錯誤"}`);
    }

    const ext = extFromMime(blob.type, "mp4");
    const items = [
      {
        type: "video",
        src: URL.createObjectURL(blob),
        blob,
        jobId: job.id,
        remoteUrl: contentUrl,
        filename: `aihubmix-video-${job.id}.${ext}`,
      },
    ];

    renderResults(items);
    addToHistory({
      id: uid(),
      mode: "video",
      model: job.model,
      prompt: job.prompt || "（以參考素材生成）",
      items,
      createdAt: new Date(),
    });
    setGeneratingUI(false);
    showStatus("影片生成完成！", "success");
  }

  function showErrorStage(message) {
    el.outputStage.innerHTML = "";
    const box = document.createElement("div");
    box.className = "empty-state";

    const title = document.createElement("p");
    title.style.color = "#ff9ea1";
    title.textContent = "生成未完成";

    const desc = document.createElement("span");
    desc.textContent = message;

    box.appendChild(title);
    box.appendChild(desc);
    el.outputStage.appendChild(box);
  }

  function renderResults(items) {
    el.outputStage.innerHTML = "";
    const grid = document.createElement("div");
    grid.className = "result-grid";

    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "result-card";

      if (item.type === "image") {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.revisedPrompt || "生成的圖片";
        img.addEventListener("click", () => openLightbox(item.src));
        card.appendChild(img);
      } else {
        const video = document.createElement("video");
        video.src = item.src;
        video.controls = true;
        video.autoplay = true;
        video.loop = true;
        video.playsInline = true;
        card.appendChild(video);
      }

      const body = document.createElement("div");
      body.className = "result-card-body";

      if (item.revisedPrompt) {
        const meta = document.createElement("div");
        meta.className = "result-meta";
        meta.textContent = `改寫後提示詞：${item.revisedPrompt}`;
        body.appendChild(meta);
      }

      const actions = document.createElement("div");
      actions.className = "result-actions";

      const dlBtn = document.createElement("a");
      dlBtn.className = "btn btn-secondary btn-sm";
      dlBtn.href = item.src;
      dlBtn.download = item.filename;
      dlBtn.target = "_blank";
      dlBtn.rel = "noopener";
      dlBtn.textContent = item.type === "image" ? "下載圖片" : "下載 / 開啟影片";
      actions.appendChild(dlBtn);

      if (item.type === "image") {
        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "btn btn-secondary btn-sm";
        zoomBtn.textContent = "放大檢視";
        zoomBtn.addEventListener("click", () => openLightbox(item.src));
        actions.appendChild(zoomBtn);
      }

      body.appendChild(actions);
      card.appendChild(body);
      grid.appendChild(card);
    });

    el.outputStage.appendChild(grid);
  }

  // IndexedDB 永久儲存生成紀錄（包含圖片與影片 Blob，重新整理也不會遺失）
  let historyDbPromise = null;

  function openHistoryDb() {
    if (historyDbPromise) return historyDbPromise;
    if (!("indexedDB" in window)) {
      return Promise.reject(new Error("此瀏覽器不支援 IndexedDB"));
    }
    historyDbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(HISTORY_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(HISTORY_STORE_NAME)) {
          db.createObjectStore(HISTORY_STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("開啟 IndexedDB 失敗"));
    }).catch((err) => {
      historyDbPromise = null;
      throw err;
    });
    return historyDbPromise;
  }

  async function fetchRemoteBlob(url, headers) {
    try {
      const res = await fetch(url, { headers });
      if (res.ok) return await res.blob();
    } catch {
      // 忽略，交由呼叫端處理
    }
    return null;
  }

  async function prepareEntryForStorage(entry) {
    const storedItems = [];
    for (const item of entry.items || []) {
      const remoteUrl = item.remoteUrl || (item.src && /^https?:\/\//i.test(item.src) ? item.src : "");
      let blob = item.blob instanceof Blob ? item.blob : null;

      if (!blob && item.src && item.src.startsWith("data:")) {
        try {
          blob = await dataUrlToBlob(item.src);
        } catch {
          blob = null;
        }
      }
      if (!blob && item.src && item.src.startsWith("blob:")) {
        blob = await fetchRemoteBlob(item.src, {});
      }
      if (!blob && item.jobId && getApiKey()) {
        blob = await fetchRemoteBlob(`${API_BASE}/ai/v1/videos/${item.jobId}/content`, authHeaders());
      }

      storedItems.push({
        type: item.type,
        src: blob ? "" : remoteUrl || item.src || "",
        remoteUrl,
        blob,
        jobId: item.jobId || "",
        revisedPrompt: item.revisedPrompt || "",
        filename: item.filename || "",
      });
    }
    return {
      id: entry.id,
      mode: entry.mode,
      model: entry.model,
      prompt: entry.prompt,
      createdAt: entry.createdAt instanceof Date ? entry.createdAt.toISOString() : String(entry.createdAt || new Date().toISOString()),
      items: storedItems,
    };
  }

  function hydrateEntryFromStorage(record) {
    const items = (record.items || []).map((item) => {
      let src = item.src || item.remoteUrl || "";
      if (item.blob instanceof Blob) {
        src = URL.createObjectURL(item.blob);
      }
      return {
        type: item.type,
        src,
        remoteUrl: item.remoteUrl || "",
        blob: item.blob || null,
        jobId: item.jobId || "",
        revisedPrompt: item.revisedPrompt || "",
        filename: item.filename || "",
      };
    });
    return {
      id: record.id,
      mode: record.mode,
      model: record.model,
      prompt: record.prompt,
      createdAt: record.createdAt ? new Date(record.createdAt) : new Date(),
      items,
    };
  }

  async function saveHistoryEntryToDb(entry, removeIds = []) {
    try {
      const db = await openHistoryDb();
      const record = await prepareEntryForStorage(entry);
      await new Promise((resolve, reject) => {
        const tx = db.transaction(HISTORY_STORE_NAME, "readwrite");
        tx.objectStore(HISTORY_STORE_NAME).put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      for (const oldId of removeIds) {
        if (oldId !== entry.id) await deleteHistoryEntryFromDb(oldId);
      }
    } catch (err) {
      console.warn("儲存歷史紀錄至 IndexedDB 失敗：", err);
    }
  }

  async function loadHistoryFromDb() {
    try {
      const db = await openHistoryDb();
      const records = await new Promise((resolve, reject) => {
        const tx = db.transaction(HISTORY_STORE_NAME, "readonly");
        const req = tx.objectStore(HISTORY_STORE_NAME).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      records.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

      let kept = records;
      if (records.length > HISTORY_MAX_ITEMS) {
        kept = records.slice(0, HISTORY_MAX_ITEMS);
        for (const old of records.slice(HISTORY_MAX_ITEMS)) {
          await deleteHistoryEntryFromDb(old.id);
        }
      }

      state.history = kept.map(hydrateEntryFromStorage);
      renderHistory();
    } catch (err) {
      console.warn("讀取歷史紀錄失敗：", err);
    }
  }

  async function deleteHistoryEntryFromDb(id) {
    try {
      const db = await openHistoryDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(HISTORY_STORE_NAME, "readwrite");
        tx.objectStore(HISTORY_STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (err) {
      console.warn("刪除歷史紀錄失敗：", err);
    }
  }

  async function clearHistoryDb() {
    try {
      const db = await openHistoryDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(HISTORY_STORE_NAME, "readwrite");
        tx.objectStore(HISTORY_STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (err) {
      console.warn("清空歷史紀錄失敗：", err);
    }
  }

  function revokeEntryBlobUrls(entry) {
    (entry?.items || []).forEach((item) => {
      if (item.src && item.src.startsWith("blob:")) {
        URL.revokeObjectURL(item.src);
      }
    });
  }

  function formatHistoryTime(dateValue) {
    const d = dateValue instanceof Date ? dateValue : new Date(dateValue);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleString("zh-HK", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }

  // 歷史紀錄
  function addToHistory(entry) {
    state.history.unshift(entry);
    const removedIds = [];
    while (state.history.length > HISTORY_MAX_ITEMS) {
      const removed = state.history.pop();
      removedIds.push(removed.id);
      revokeEntryBlobUrls(removed);
    }
    renderHistory();
    saveHistoryEntryToDb(entry, removedIds);
  }

  function renderHistory() {
    el.clearHistoryBtn.classList.toggle("hidden", state.history.length === 0);
    el.historyList.innerHTML = "";

    if (state.history.length === 0) {
      const p = document.createElement("p");
      p.className = "muted-text";
      p.textContent = "尚無生成紀錄";
      el.historyList.appendChild(p);
      return;
    }

    state.history.forEach((entry) => {
      const item = document.createElement("div");
      item.className = "history-item";
      item.addEventListener("click", () => renderResults(entry.items));

      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "remove-btn";
      rmBtn.textContent = "✕";
      rmBtn.title = "刪除此紀錄";
      rmBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        revokeEntryBlobUrls(entry);
        state.history = state.history.filter((x) => x.id !== entry.id);
        renderHistory();
        await deleteHistoryEntryFromDb(entry.id);
      });
      item.appendChild(rmBtn);

      const first = entry.items[0];
      if (first?.type === "image") {
        const img = document.createElement("img");
        img.className = "history-thumb";
        img.src = first.src;
        img.alt = entry.prompt;
        item.appendChild(img);
      } else {
        const vid = document.createElement("video");
        vid.className = "history-thumb";
        vid.src = first?.src || "";
        vid.muted = true;
        vid.playsInline = true;
        vid.preload = "metadata";
        item.appendChild(vid);
      }

      const info = document.createElement("div");
      info.className = "history-info";

      const title = document.createElement("div");
      title.className = "history-title";
      const timeLabel = formatHistoryTime(entry.createdAt);
      title.textContent = `${entry.mode === "image" ? "圖片" : "影片"} · ${String(entry.model || "").split("/").pop()}${timeLabel ? ` · ${timeLabel}` : ""}`;

      const sub = document.createElement("div");
      sub.className = "history-sub";
      sub.textContent = entry.prompt;

      info.appendChild(title);
      info.appendChild(sub);
      item.appendChild(info);
      el.historyList.appendChild(item);
    });
  }

  // 燈箱
  function openLightbox(src) {
    el.lightboxImg.src = src;
    el.lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    el.lightbox.classList.add("hidden");
    el.lightboxImg.src = "";
  }

  // 綁定事件
  function bindEvents() {
    el.loadModelsBtn.addEventListener("click", loadModelsFromApi);
    el.modeImageBtn.addEventListener("click", () => switchMode("image"));
    el.modeVideoBtn.addEventListener("click", () => switchMode("video"));

    el.modelSearchInput.addEventListener("input", () => {
      renderModelOptions();
      updateParamsUI();
    });
    el.modelSelect.addEventListener("change", () => {
      state.modelSelection[state.mode] = el.modelSelect.value;
      updateModelMeta();
      updateParamsUI();
    });

    el.useCustomModelCheckbox.addEventListener("change", () => {
      const custom = el.useCustomModelCheckbox.checked;
      el.customModelInput.classList.toggle("hidden", !custom);
      el.modelSelect.disabled = custom;
      el.modelSearchInput.disabled = custom;
      updateModelMeta();
      updateParamsUI();
    });

    el.clearPromptBtn.addEventListener("click", () => {
      el.promptInput.value = "";
      el.promptInput.focus();
    });

    document.querySelectorAll('input[name="videoImageRole"]').forEach((radio) => {
      radio.addEventListener("change", renderImagePreviews);
    });

    el.imageDropZone.addEventListener("click", () => el.imageFileInput.click());
    el.imageDropZone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        el.imageFileInput.click();
      }
    });
    el.imageFileInput.addEventListener("change", () => {
      addImageFiles(el.imageFileInput.files);
      el.imageFileInput.value = "";
    });
    ["dragenter", "dragover"].forEach((evt) => {
      el.imageDropZone.addEventListener(evt, (e) => {
        e.preventDefault();
        el.imageDropZone.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      el.imageDropZone.addEventListener(evt, (e) => {
        e.preventDefault();
        el.imageDropZone.classList.remove("dragover");
      });
    });
    el.imageDropZone.addEventListener("drop", (e) => {
      addImageFiles(e.dataTransfer?.files);
    });
    el.addImageUrlBtn.addEventListener("click", addImageUrl);
    el.imageUrlInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addImageUrl();
      }
    });

    el.uploadAudioBtn.addEventListener("click", () => el.audioFileInput.click());
    el.audioFileInput.addEventListener("change", () => {
      addAudioFiles(el.audioFileInput.files);
      el.audioFileInput.value = "";
    });
    el.recordAudioBtn.addEventListener("click", toggleRecording);
    el.addAudioUrlBtn.addEventListener("click", addAudioUrl);
    el.audioUrlInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addAudioUrl();
      }
    });
    el.transcribeAudioBtn.addEventListener("click", transcribeAudioToPrompt);

    el.generateBtn.addEventListener("click", handleGenerate);
    el.pollNowBtn.addEventListener("click", () => {
      if (!state.activeJob) return;
      if (state.pollingTimer) {
        clearTimeout(state.pollingTimer);
        state.pollingTimer = null;
      }
      pollVideoStatus();
    });
    el.stopPollBtn.addEventListener("click", () => {
      stopPolling();
      showStatus("已停止自動查詢；任務可能仍在 AIHubMix 背景執行中。", "warning");
    });

    el.clearHistoryBtn.addEventListener("click", async () => {
      state.history.forEach(revokeEntryBlobUrls);
      state.history = [];
      renderHistory();
      await clearHistoryDb();
    });

    el.closeLightboxBtn.addEventListener("click", closeLightbox);
    el.lightbox.addEventListener("click", (e) => {
      if (e.target === el.lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.lightbox.classList.contains("hidden")) {
        closeLightbox();
      }
    });
  }

  // 啟動
  initApiKey();
  bindEvents();
  switchMode("image");
  loadHistoryFromDb();
})();
