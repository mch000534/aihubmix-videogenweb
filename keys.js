(() => {
  "use strict";

  const API_BASE = "https://aihubmix.com";
  const QUOTA_PER_USD = 500000;
  const TOKEN_STORAGE_KEY = "aihubmix_dev_access_token";
  const LIST_DEFAULT_NUM = 100;
  const BATCH_MAX_COUNT = 100;
  const BATCH_CONCURRENCY = 2;
  const BATCH_DELAY_MS = 120;
  const TOKEN_STATUS_ENABLED = 1;
  const TOKEN_STATUS_DISABLED = 2;

  const state = {
    token: "",
    connected: false,
    connectBusy: false,
    account: null,
    keys: [],
    editingKey: null,
    reveal: new Set(),
    selected: new Set(),
    batchDeleting: false,
    asyncStatus: "unchecked",
    asyncCheckBusy: false,
    batch: {
      running: false,
      abort: false,
      items: [],
      progress: { done: 0, total: 0 },
    },
  };

  const el = {
    accessTokenInput: document.getElementById("accessTokenInput"),
    toggleTokenBtn: document.getElementById("toggleTokenBtn"),
    rememberTokenCheckbox: document.getElementById("rememberTokenCheckbox"),
    connectBtn: document.getElementById("connectBtn"),
    statusBanner: document.getElementById("statusBanner"),
    accountBar: document.getElementById("accountBar"),
    accountWho: document.getElementById("accountWho"),
    accountBalance: document.getElementById("accountBalance"),
    accountUsed: document.getElementById("accountUsed"),
    accountKeys: document.getElementById("accountKeys"),
    asyncTaskStatus: document.getElementById("asyncTaskStatus"),
    checkAsyncTaskBtn: document.getElementById("checkAsyncTaskBtn"),

    asyncDialog: document.getElementById("asyncDialog"),
    asyncQuickKeyRow: document.getElementById("asyncQuickKeyRow"),
    asyncQuickKeySelect: document.getElementById("asyncQuickKeySelect"),
    asyncApiKeyInput: document.getElementById("asyncApiKeyInput"),
    asyncError: document.getElementById("asyncError"),
    asyncResult: document.getElementById("asyncResult"),
    asyncResultPill: document.getElementById("asyncResultPill"),
    asyncResultText: document.getElementById("asyncResultText"),
    asyncResultLink: document.getElementById("asyncResultLink"),
    asyncDialogCloseBtn: document.getElementById("asyncDialogCloseBtn"),
    asyncCheckBtn: document.getElementById("asyncCheckBtn"),

    batchNameTemplate: document.getElementById("batchNameTemplate"),
    batchStart: document.getElementById("batchStart"),
    batchCount: document.getElementById("batchCount"),
    batchPad: document.getElementById("batchPad"),
    batchNamePreview: document.getElementById("batchNamePreview"),
    batchQuotaLimited: document.getElementById("batchQuotaLimited"),
    batchQuotaUnlimited: document.getElementById("batchQuotaUnlimited"),
    batchQuotaUsd: document.getElementById("batchQuotaUsd"),
    batchExpireNever: document.getElementById("batchExpireNever"),
    batchExpireDays: document.getElementById("batchExpireDays"),
    batchExpireDaysInput: document.getElementById("batchExpireDaysInput"),
    batchModels: document.getElementById("batchModels"),
    batchSubnet: document.getElementById("batchSubnet"),
    batchSummary: document.getElementById("batchSummary"),
    createBatchBtn: document.getElementById("createBatchBtn"),
    stopBatchBtn: document.getElementById("stopBatchBtn"),

    batchStats: document.getElementById("batchStats"),
    progressWrap: document.getElementById("progressWrap"),
    progressFill: document.getElementById("progressFill"),
    copyAllKeysBtn: document.getElementById("copyAllKeysBtn"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    exportXlsxBtn: document.getElementById("exportXlsxBtn"),
    retryFailedBtn: document.getElementById("retryFailedBtn"),
    batchResultWrap: document.getElementById("batchResultWrap"),
    batchResultBody: document.getElementById("batchResultBody"),
    batchResultEmpty: document.getElementById("batchResultEmpty"),

    keySearchInput: document.getElementById("keySearchInput"),
    refreshKeysBtn: document.getElementById("refreshKeysBtn"),
    keysCountLabel: document.getElementById("keysCountLabel"),
    keysTableBody: document.getElementById("keysTableBody"),
    selectAllKeysCheckbox: document.getElementById("selectAllKeysCheckbox"),
    selectedCountLabel: document.getElementById("selectedCountLabel"),
    batchDeleteBtn: document.getElementById("batchDeleteBtn"),
    clearSelectionBtn: document.getElementById("clearSelectionBtn"),
    exportKeysXlsxBtn: document.getElementById("exportKeysXlsxBtn"),

    editDialog: document.getElementById("editDialog"),
    editForm: document.getElementById("editForm"),
    editDialogTitle: document.getElementById("editDialogTitle"),
    editName: document.getElementById("editName"),
    editQuotaLimited: document.getElementById("editQuotaLimited"),
    editQuotaUnlimited: document.getElementById("editQuotaUnlimited"),
    editQuotaUsd: document.getElementById("editQuotaUsd"),
    editCurrentExpiry: document.getElementById("editCurrentExpiry"),
    editExpireKeep: document.getElementById("editExpireKeep"),
    editExpireNever: document.getElementById("editExpireNever"),
    editExpireDays: document.getElementById("editExpireDays"),
    editExpireDaysInput: document.getElementById("editExpireDaysInput"),
    editModels: document.getElementById("editModels"),
    editSubnet: document.getElementById("editSubnet"),
    editError: document.getElementById("editError"),
    editCancelBtn: document.getElementById("editCancelBtn"),
    editSaveBtn: document.getElementById("editSaveBtn"),

    confirmDialog: document.getElementById("confirmDialog"),
    confirmTitle: document.getElementById("confirmTitle"),
    confirmMessage: document.getElementById("confirmMessage"),
    confirmCancelBtn: document.getElementById("confirmCancelBtn"),
    confirmOkBtn: document.getElementById("confirmOkBtn"),
  };

  // ---------- 小工具 ----------

  function showStatus(message, type = "info") {
    el.statusBanner.textContent = message;
    el.statusBanner.className = `status-banner ${type}`;
  }

  function hideStatus() {
    el.statusBanner.className = "status-banner hidden";
    el.statusBanner.textContent = "";
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function sanitizeToken(value) {
    return value.trim().replace(/^bearer\s+/i, "").trim();
  }

  function usdToQuota(usd) {
    return Math.round(usd * QUOTA_PER_USD);
  }

  function formatUsd(usd) {
    const abs = Math.abs(usd);
    const opts =
      abs >= 1
        ? { minimumFractionDigits: 2, maximumFractionDigits: 2 }
        : { minimumFractionDigits: 0, maximumFractionDigits: abs >= 0.01 ? 4 : 6 };
    return `US$${usd.toLocaleString("en-US", opts)}`;
  }

  const dateTimeFmt = new Intl.DateTimeFormat("zh-HK", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  function formatUnixTime(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return "永不過期";
    return dateTimeFmt.format(new Date(sec * 1000));
  }

  function formatDateTimeMs(ms) {
    return dateTimeFmt.format(new Date(ms));
  }

  function todayDateStr() {
    const d = new Date();
    return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  }

  function timestampForFile() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  }

  function toInt(value, fallback) {
    if (typeof value === "number") return Number.isFinite(value) ? Math.trunc(value) : fallback;
    const n = parseInt(String(value ?? ""), 10);
    return Number.isFinite(n) ? n : fallback;
  }

  function toBool(value) {
    return value === true || value === 1 || value === "true" || value === "1";
  }

  function normalizeCsv(text) {
    return String(text || "")
      .split(/[,，\n]/)
      .map((part) => part.trim())
      .filter(Boolean)
      .join(",");
  }

  function normalizeKey(raw) {
    const r = raw && typeof raw === "object" ? raw : {};
    return {
      id: toInt(r.id, 0),
      name: typeof r.name === "string" ? r.name : "",
      key: typeof r.key === "string" ? r.key : "",
      full_key: typeof r.full_key === "string" ? r.full_key : "",
      status: toInt(r.status, 0),
      created_time: toInt(r.created_time, 0),
      accessed_time: toInt(r.accessed_time, 0),
      expired_time: toInt(r.expired_time, -1),
      remain_quota: toInt(r.remain_quota, 0),
      used_quota: toInt(r.used_quota, 0),
      unlimited_quota: toBool(r.unlimited_quota),
      models: typeof r.models === "string" ? r.models : "",
      subnet: typeof r.subnet === "string" ? r.subnet : "",
    };
  }

  function maskKey(fullKey) {
    if (!fullKey) return "";
    if (fullKey.length <= 12) return "••••••";
    return `${fullKey.slice(0, 7)}…${fullKey.slice(-4)}`;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        /* 改用 execCommand 後備方案 */
      }
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  function flashButton(btn, label) {
    if (!btn.dataset.originalText) btn.dataset.originalText = btn.textContent;
    btn.textContent = label;
    clearTimeout(btn._flashTimer);
    btn._flashTimer = setTimeout(() => {
      btn.textContent = btn.dataset.originalText;
    }, 1200);
  }

  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ---------- API ----------

  class ApiError extends Error {
    constructor(message, status = 0) {
      super(message);
      this.name = "ApiError";
      this.status = status;
    }
  }

  async function apiRequest(path, { method = "GET", body, query } = {}) {
    let url = `${API_BASE}${path}`;
    if (query) {
      const qs = new URLSearchParams(query).toString();
      if (qs) url += `?${qs}`;
    }
    const headers = { Authorization: state.token, Accept: "application/json" };
    const init = { method, headers };
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(body);
    }

    let res;
    try {
      res = await fetch(url, init);
    } catch (err) {
      throw new ApiError(`網絡連線失敗（${err.message}）`);
    }

    const raw = await res.text();
    let json = null;
    try {
      json = raw ? JSON.parse(raw) : null;
    } catch (_) {
      json = null;
    }
    const serverMessage = json && typeof json.message === "string" ? json.message.trim() : "";

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        throw new ApiError(serverMessage || "令牌無效或權限不足，請重新生成系統訪問令牌", res.status);
      }
      throw new ApiError(serverMessage ? `${serverMessage}（HTTP ${res.status}）` : `HTTP ${res.status}`, res.status);
    }
    if (!json || typeof json !== "object") throw new ApiError("伺服器回應不是有效 JSON", res.status);
    if (json.success === false) throw new ApiError(serverMessage || "操作失敗（success=false）", res.status);
    return json.data;
  }

  // ---------- 連線與帳戶 ----------

  async function loadAccount() {
    const user = await apiRequest("/api/user/self");
    state.account = user && typeof user === "object" ? user : {};
    renderAccountBar();
    return state.account;
  }

  function renderAccountBar() {
    if (!state.account) return;
    const u = state.account;
    el.accountBar.classList.remove("hidden");
    const who = u.display_name || u.username || "未知";
    el.accountWho.textContent =
      u.username && u.display_name && u.display_name !== u.username ? `${who}（${u.username}）` : who;
    el.accountBalance.textContent = formatUsd(Number(u.quota || 0) / QUOTA_PER_USD);
    el.accountUsed.textContent = formatUsd(Number(u.used_quota || 0) / QUOTA_PER_USD);
    el.accountKeys.textContent = state.connected ? `${state.keys.length} 個` : "—";
  }

  async function connect() {
    if (state.connectBusy) return;
    const token = sanitizeToken(el.accessTokenInput.value);
    if (!token) {
      showStatus("請先貼上系統訪問令牌（Access Token），可到 aihubmix.com/setting 生成。", "warning");
      el.accessTokenInput.focus();
      return;
    }

    state.connectBusy = true;
    state.token = token;
    state.connected = false;
    el.connectBtn.disabled = true;
    el.connectBtn.textContent = "驗證中...";
    hideStatus();

    try {
      await loadAccount();
      await loadKeys(el.keySearchInput.value.trim());
      state.connected = true;
      setAsyncTaskStatus("unchecked");
      renderAccountBar();
      if (el.rememberTokenCheckbox.checked) localStorage.setItem(TOKEN_STORAGE_KEY, token);
      else localStorage.removeItem(TOKEN_STORAGE_KEY);
      showStatus("已連線：帳戶資料與 Key 清單已載入。", "success");
    } catch (err) {
      state.connected = false;
      state.token = "";
      state.keys = [];
      state.account = null;
      el.accountBar.classList.add("hidden");
      renderKeysTable(el.keySearchInput.value.trim());
      showStatus(`連線失敗：${err.message}`, "error");
    } finally {
      state.connectBusy = false;
      el.connectBtn.disabled = false;
      el.connectBtn.textContent = "驗證並載入";
    }
  }

  async function refreshDataSilently() {
    if (!state.token) return;
    try {
      await loadKeys(el.keySearchInput.value.trim());
      await loadAccount();
    } catch (_) {
      /* 背景刷新失敗不影響主要操作結果 */
    }
  }

  // ---------- 檢查非同步任務開關 ----------

  // 用不存在的模型名探測影片端點：影片任務固定非同步，請求必定先過「非同步任務」閘門；
  // 未開啟回 403 async_not_enabled，已開啟則在模型驗證時回 404，兩種情況都不會建立任務或扣費。
  const ASYNC_PROBE_MODEL = "__aihubmix_async_probe__";

  function setAsyncTaskStatus(status, detail = "") {
    state.asyncStatus = status;
    const meta = {
      unchecked: ["未檢查", ""],
      checking: ["檢查中…", ""],
      enabled: ["已開啟", "is-on"],
      disabled: ["未開啟", "is-off"],
      unknown: ["未能確定", "is-unknown"],
    };
    const [label, cls] = meta[status] || meta.unchecked;
    el.asyncTaskStatus.textContent = label;
    el.asyncTaskStatus.className = `async-status${cls ? ` ${cls}` : ""}`;
    el.asyncTaskStatus.title =
      detail || (status === "unchecked" ? "撳「檢查」用 API Key 探測帳戶有否開啟非同步任務" : "");
  }

  function openAsyncDialog() {
    el.asyncError.textContent = "";
    el.asyncQuickKeySelect.replaceChildren();

    const keysWithFull = state.batch.items.filter((item) => item.status === "success" && item.fullKey);
    el.asyncQuickKeyRow.classList.toggle("hidden", keysWithFull.length === 0);
    if (keysWithFull.length > 0) {
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = `選擇今次建立的 Key（共 ${keysWithFull.length} 個）`;
      el.asyncQuickKeySelect.appendChild(placeholder);
      for (const item of keysWithFull) {
        const option = document.createElement("option");
        option.value = item.fullKey;
        option.textContent = `${item.name}（${maskKey(item.fullKey)}）`;
        el.asyncQuickKeySelect.appendChild(option);
      }
    }

    el.asyncResult.classList.add("hidden");
    el.asyncDialog.showModal();
    el.asyncApiKeyInput.focus();
  }

  function onAsyncQuickKeyChange() {
    const selectedKey = el.asyncQuickKeySelect.value;
    if (selectedKey) el.asyncApiKeyInput.value = selectedKey;
  }

  async function probeAsyncTaskStatus(apiKey) {
    let res;
    try {
      res = await fetch(`${API_BASE}/ai/v1/videos`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ model: ASYNC_PROBE_MODEL, prompt: "async task capability probe", duration: 5 }),
      });
    } catch (err) {
      throw new Error(`網絡連線失敗（${err.message}）`);
    }

    const raw = await res.text();
    let json = null;
    try {
      json = raw ? JSON.parse(raw) : null;
    } catch (_) {
      json = null;
    }
    const errObj = json && typeof json.error === "object" && json.error ? json.error : {};
    const code = typeof errObj.code === "string" ? errObj.code : "";
    const message =
      (typeof errObj.message === "string" && errObj.message) ||
      (json && typeof json.message === "string" && json.message) ||
      "";

    if (res.status === 403 && (code === "async_not_enabled" || /asynchronous tasks are not enabled/i.test(message))) {
      return { status: "disabled", code, http: res.status, message };
    }
    if (res.status === 401 || code === "authentication_failed") {
      throw new Error("API Key 無效（HTTP 401）。請確認貼上的是有效的 sk- Key。");
    }
    if (res.status === 402) {
      return { status: "unknown", code, http: res.status, message, detail: "帳戶額度不足（HTTP 402），未能完成探測。" };
    }
    if (res.status === 403) {
      return {
        status: "unknown",
        code,
        http: res.status,
        message,
        detail: `API Key 被拒絕（HTTP 403${code ? ` ${code}` : ""}）。可能受模型限制或 IP 白名單限制；請改用不限模型、不設 IP 限制的 Key 再試。`,
      };
    }
    if (res.status === 429) {
      return { status: "unknown", code, http: res.status, message, detail: "請求太頻繁（HTTP 429），請稍後再試。" };
    }
    if (res.ok || res.status === 400 || res.status === 404 || res.status === 422) {
      return {
        status: "enabled",
        code,
        http: res.status,
        message,
        detail: res.ok
          ? "探測請求已受理，帳戶已開啟非同步任務。"
          : `伺服器已通過非同步任務檢查（之後因探測用模型不存在而回 HTTP ${res.status}${code ? ` ${code}` : ""}，屬預期）。`,
      };
    }
    return {
      status: "unknown",
      code,
      http: res.status,
      message,
      detail: `伺服器回應 HTTP ${res.status}${code ? ` ${code}` : ""}，未能判斷。`,
    };
  }

  function renderAsyncResult(outcome) {
    el.asyncResult.classList.remove("hidden");
    const pill = el.asyncResultPill;
    const text = el.asyncResultText;
    const link = el.asyncResultLink;
    if (outcome.status === "enabled") {
      pill.className = "pill pill-success";
      pill.textContent = "已開啟";
      text.textContent = outcome.detail;
      link.classList.add("hidden");
    } else if (outcome.status === "disabled") {
      pill.className = "pill pill-danger";
      pill.textContent = "未開啟";
      text.textContent =
        "帳戶尚未開啟「非同步任務」，圖片與影片生成會回傳 403 async_not_enabled。請到控制台開啟後再重新檢查。";
      link.classList.remove("hidden");
    } else {
      pill.className = "pill pill-warning";
      pill.textContent = "未能確定";
      text.textContent = `${outcome.detail || "未能判斷。"}${outcome.message ? `（伺服器訊息：${outcome.message}）` : ""}`;
      link.classList.add("hidden");
    }
  }

  async function onAsyncCheckClick() {
    if (state.asyncCheckBusy) return;
    const apiKey = el.asyncApiKeyInput.value.trim().replace(/^bearer\s+/i, "").trim();
    if (!apiKey) {
      el.asyncError.textContent = "請貼上 API Key（sk-…）。";
      el.asyncApiKeyInput.focus();
      return;
    }

    const previousStatus = state.asyncStatus === "checking" ? "unchecked" : state.asyncStatus;
    state.asyncCheckBusy = true;
    el.asyncError.textContent = "";
    el.asyncCheckBtn.disabled = true;
    el.asyncCheckBtn.textContent = "檢查中…";
    setAsyncTaskStatus("checking");

    let outcome = null;
    try {
      outcome = await probeAsyncTaskStatus(apiKey);
    } catch (err) {
      el.asyncError.textContent = `檢查失敗：${err.message}`;
      setAsyncTaskStatus(previousStatus);
    }
    state.asyncCheckBusy = false;
    el.asyncCheckBtn.disabled = false;
    el.asyncCheckBtn.textContent = "開始檢查";
    if (!outcome) return;

    renderAsyncResult(outcome);
    setAsyncTaskStatus(outcome.status, outcome.detail || "");
  }

  // ---------- 批量建立：表單 ----------

  function syncBatchFieldStates() {
    el.batchQuotaUsd.disabled = !el.batchQuotaLimited.checked;
    el.batchExpireDaysInput.disabled = el.batchExpireNever.checked;
  }

  function validateBatchForm() {
    const template = el.batchNameTemplate.value.trim();
    if (!template) throw new Error("請填寫命名範本。");
    if (!template.includes("{n}")) throw new Error("命名範本必須包含 {n}（會替換成序號），避免重複名稱。");

    const start = Number(el.batchStart.value);
    if (!Number.isInteger(start) || start < 0 || start > 99999999) throw new Error("起始序號必須是 0 或以上的整數。");

    const count = Number(el.batchCount.value);
    if (!Number.isInteger(count) || count < 1 || count > BATCH_MAX_COUNT) {
      throw new Error(`數量必須是 1–${BATCH_MAX_COUNT} 的整數。`);
    }

    const pad = toInt(el.batchPad.value, 0);

    let unlimited = true;
    let quotaUsd = 0;
    let remainQuota = -1;
    if (el.batchQuotaLimited.checked) {
      quotaUsd = Number(el.batchQuotaUsd.value);
      if (!Number.isFinite(quotaUsd) || quotaUsd <= 0) throw new Error("額度上限必須是大於 0 的美元金額。");
      if (quotaUsd > 1000000) throw new Error("額度上限過大（最多 US$1,000,000）。");
      remainQuota = usdToQuota(quotaUsd);
      if (remainQuota < 1) throw new Error("額度太小，最少 US$0.000002。");
      unlimited = false;
    }

    let expiredTime = -1;
    let expireDays = 0;
    const expiresInDays = el.batchExpireDays.checked;
    if (expiresInDays) {
      expireDays = Number(el.batchExpireDaysInput.value);
      if (!Number.isInteger(expireDays) || expireDays < 1 || expireDays > 3650) {
        throw new Error("有效天數必須是 1–3650 的整數。");
      }
      expiredTime = Math.floor(Date.now() / 1000) + expireDays * 86400;
    }

    return {
      template,
      start,
      count,
      pad: [0, 2, 3, 4].includes(pad) ? pad : 0,
      unlimited,
      quotaUsd,
      remainQuota,
      expiresInDays,
      expireDays,
      expiredTime,
      models: normalizeCsv(el.batchModels.value),
      subnet: normalizeCsv(el.batchSubnet.value),
      dateStr: todayDateStr(),
    };
  }

  function buildName(template, seq, pad, dateStr) {
    const num = pad > 0 ? String(seq).padStart(pad, "0") : String(seq);
    return template.replaceAll("{date}", dateStr).replaceAll("{n}", num);
  }

  function describeQuota(params) {
    return params.unlimited ? "無上限" : formatUsd(params.quotaUsd);
  }

  function describeExpiry(expiredTime) {
    return expiredTime <= 0 ? "永不過期" : `${formatUnixTime(expiredTime)} 到期`;
  }

  function updateBatchPreview() {
    const template = el.batchNameTemplate.value.trim();
    const start = Math.max(0, toInt(el.batchStart.value, 0));
    const count = Math.min(BATCH_MAX_COUNT, Math.max(1, toInt(el.batchCount.value, 1)));
    const pad = toInt(el.batchPad.value, 0);
    const dateStr = todayDateStr();

    el.batchNamePreview.replaceChildren();
    if (!template) {
      el.batchNamePreview.appendChild(createEl("span", "preview-warn", "請填寫命名範本。"));
    } else if (!template.includes("{n}")) {
      el.batchNamePreview.appendChild(createEl("span", "preview-warn", "⚠ 命名範本必須包含 {n}（會替換成序號）。"));
    } else {
      const shown = Math.min(count, 3);
      const names = [];
      for (let i = 0; i < shown; i++) names.push(buildName(template, start + i, pad, dateStr));
      const tail = count > shown ? ` … ${buildName(template, start + count - 1, pad, dateStr)}` : "";
      el.batchNamePreview.appendChild(createEl("span", "", `命名預覽：${names.join("、")}${tail}（共 ${count} 個）`));
    }

    const limited = el.batchQuotaLimited.checked;
    const usd = Number(el.batchQuotaUsd.value);
    let quotaText;
    if (!limited) quotaText = "無上限";
    else if (!Number.isFinite(usd) || usd <= 0) quotaText = "請填寫有效金額";
    else quotaText = `${formatUsd(usd)}／個（合共 ${formatUsd(usd * count)}）`;

    let expiryText;
    if (el.batchExpireNever.checked) {
      expiryText = "永不過期";
    } else {
      const days = Number(el.batchExpireDaysInput.value);
      expiryText =
        Number.isInteger(days) && days >= 1 && days <= 3650
          ? `${days} 日後到期（約 ${formatDateTimeMs(Date.now() + days * 86400000)}）`
          : "請填寫有效天數（1–3650）";
    }

    el.batchSummary.textContent = `將建立 ${count} 個 Key；額度上限：${quotaText}；到期：${expiryText}。`;
  }

  // ---------- 批量建立：執行 ----------

  function makeBatchItems(params) {
    const items = [];
    for (let i = 0; i < params.count; i++) {
      const seq = params.start + i;
      items.push({
        order: i + 1,
        seq,
        name: buildName(params.template, seq, params.pad, params.dateStr),
        params,
        status: "idle",
        id: null,
        fullKey: "",
        maskedKey: "",
        error: "",
        createdAt: 0,
      });
    }
    return items;
  }

  function buildCreateBody(item) {
    const p = item.params;
    const body = {
      name: item.name,
      expired_time: p.expiredTime,
      unlimited_quota: p.unlimited,
      remain_quota: p.unlimited ? -1 : p.remainQuota,
    };
    if (p.models) body.models = p.models;
    if (p.subnet) body.subnet = p.subnet;
    return body;
  }

  function extractFullKey(data) {
    if (data && typeof data.full_key === "string" && data.full_key.trim()) return data.full_key.trim();
    const k = data && typeof data.key === "string" ? data.key.trim() : "";
    if (k && !k.includes("*") && !k.includes("…") && !k.includes("...")) return k;
    return "";
  }

  async function runBatch(pendingItems) {
    if (state.batch.running || pendingItems.length === 0) return;
    const batch = state.batch;
    batch.running = true;
    batch.abort = false;
    batch.progress = { done: 0, total: pendingItems.length };
    pendingItems.forEach((item) => {
      item.status = "idle";
      item.error = "";
      item.id = null;
      item.fullKey = "";
      item.maskedKey = "";
      item.createdAt = 0;
    });
    renderBatchResults();

    let cursor = 0;
    const worker = async () => {
      while (!batch.abort) {
        const idx = cursor;
        cursor += 1;
        if (idx >= pendingItems.length) return;
        const item = pendingItems[idx];
        item.status = "running";
        renderBatchResults();
        try {
          const data = await apiRequest("/api/token/", { method: "POST", body: buildCreateBody(item) });
          const norm = normalizeKey(data);
          const fullKey = extractFullKey(data);
          item.id = norm.id || null;
          item.maskedKey = norm.key || (fullKey ? maskKey(fullKey) : "");
          item.fullKey = fullKey;
          item.createdAt = Date.now();
          item.status = "success";
        } catch (err) {
          item.status = "failed";
          item.error = err.message;
        }
        batch.progress.done += 1;
        renderBatchResults();
        await sleep(BATCH_DELAY_MS);
      }
    };

    const workerCount = Math.min(BATCH_CONCURRENCY, pendingItems.length);
    await Promise.all(Array.from({ length: workerCount }, () => worker()));

    pendingItems.forEach((item) => {
      if (item.status === "idle") item.status = "skipped";
    });
    batch.running = false;
    batch.abort = false;
    renderBatchResults();

    const okCount = pendingItems.filter((item) => item.status === "success").length;
    const failCount = pendingItems.filter((item) => item.status === "failed").length;
    const skipCount = pendingItems.filter((item) => item.status === "skipped").length;
    if (skipCount > 0) {
      showStatus(
        `已停止：今次建立了 ${okCount} 個 Key，${skipCount} 個未執行${failCount ? `，${failCount} 個失敗` : ""}。`,
        "warning"
      );
    } else if (failCount > 0 && okCount > 0) {
      showStatus(`批量建立完成：成功 ${okCount} 個、失敗 ${failCount} 個。請查看失敗原因後按「重試失敗項目」。`, "warning");
    } else if (failCount > 0) {
      showStatus(`批量建立失敗：${failCount} 個全部失敗，請查看錯誤訊息。`, "error");
    } else if (okCount > 0) {
      showStatus(`批量建立完成：成功 ${okCount} 個 Key。完整 Key 只會顯示在右邊，請即時複製或匯出保存。`, "success");
    }

    if (okCount > 0) refreshDataSilently();
  }

  async function onCreateBatchClick() {
    if (state.batch.running) return;
    if (!state.token) {
      showStatus("請先貼上系統訪問令牌並按「驗證並載入」。", "warning");
      el.accessTokenInput.focus();
      return;
    }

    let params;
    try {
      params = validateBatchForm();
    } catch (err) {
      showStatus(err.message, "warning");
      return;
    }

    const items = makeBatchItems(params);
    const firstName = items[0].name;
    const lastName = items[items.length - 1].name;
    const lines = [
      `確定要建立以下 ${params.count} 個 API Key？`,
      "",
      `・命名：${items.length > 1 ? `${firstName} … ${lastName}（共 ${items.length} 個）` : firstName}`,
      `・額度上限：${
        params.unlimited
          ? "無上限"
          : `${items.length} × ${formatUsd(params.quotaUsd)}（合共 ${formatUsd(params.count * params.quotaUsd)}）`
      }`,
      `・到期：${params.expiresInDays ? `${params.expireDays} 日後到期（${formatUnixTime(params.expiredTime)}）` : "永不過期"}`,
      `・模型限制：${params.models || "不限"}`,
      `・IP 白名單：${params.subnet || "不限"}`,
      "",
      "注意：完整 Key 只會在建立成功時顯示一次。",
    ];
    const ok = await openConfirm({
      title: "確認批量建立",
      message: lines.join("\n"),
      confirmLabel: `建立 ${params.count} 個`,
    });
    if (!ok) return;

    state.reveal.clear();
    state.batch.items = items;
    renderBatchResults();
    await runBatch(items);
  }

  function onStopBatchClick() {
    if (!state.batch.running) return;
    state.batch.abort = true;
    el.stopBatchBtn.disabled = true;
    showStatus("正在停止：已送出的請求會先完成，未開始的項目不會建立。", "info");
  }

  function onRetryFailedClick() {
    if (state.batch.running) return;
    const failedItems = state.batch.items.filter((item) => item.status === "failed");
    if (failedItems.length === 0) return;
    runBatch(failedItems);
  }

  // ---------- 批量建立：結果表格 ----------

  function renderBatchResults() {
    const batch = state.batch;
    const items = batch.items;
    const running = batch.running;
    const success = items.filter((item) => item.status === "success");
    const failed = items.filter((item) => item.status === "failed");
    const skipped = items.filter((item) => item.status === "skipped");

    el.batchStats.textContent =
      items.length === 0
        ? "尚未建立"
        : `共 ${items.length} 個：成功 ${success.length}` +
          (failed.length ? `、失敗 ${failed.length}` : "") +
          (skipped.length ? `、未執行 ${skipped.length}` : "") +
          (running ? `（進行中 ${batch.progress.done}／${batch.progress.total}）` : "");

    el.progressWrap.classList.toggle("hidden", !running);
    if (running) {
      const pct = batch.progress.total ? Math.round((batch.progress.done / batch.progress.total) * 100) : 0;
      el.progressFill.style.width = `${pct}%`;
    }

    el.createBatchBtn.disabled = running;
    el.createBatchBtn.textContent = running ? "建立中…" : "批量建立 API Key";
    el.stopBatchBtn.classList.toggle("hidden", !running);
    el.stopBatchBtn.disabled = batch.abort;

    el.copyAllKeysBtn.disabled = success.filter((item) => item.fullKey).length === 0;
    el.exportCsvBtn.disabled = success.length === 0;
    el.exportJsonBtn.disabled = success.length === 0;
    el.exportXlsxBtn.disabled = success.length === 0;
    el.retryFailedBtn.classList.toggle("hidden", running || failed.length === 0);

    el.batchResultEmpty.classList.toggle("hidden", items.length > 0);
    el.batchResultWrap.classList.toggle("hidden", items.length === 0);
    el.batchResultBody.replaceChildren();

    const sorted = [...items].sort((a, b) => a.order - b.order);
    for (const item of sorted) {
      el.batchResultBody.appendChild(buildBatchRow(item));
    }
  }

  function buildBatchRow(item) {
    const tr = document.createElement("tr");

    tr.appendChild(createEl("td", "muted-text", String(item.order)));
    tr.appendChild(createEl("td", "", item.name));

    // Key 欄
    const keyTd = document.createElement("td");
    if (item.status === "success") {
      if (item.fullKey) {
        const revealed = state.reveal.has(item.order);
        const keyNode = document.createElement(revealed ? "code" : "span");
        keyNode.className = `mono${revealed ? "" : " key-masked"}`;
        keyNode.textContent = revealed ? item.fullKey : maskKey(item.fullKey);

        const toggleBtn = createEl("button", "btn btn-secondary btn-xs", revealed ? "隱藏" : "顯示");
        toggleBtn.type = "button";
        toggleBtn.addEventListener("click", () => {
          if (state.reveal.has(item.order)) state.reveal.delete(item.order);
          else state.reveal.add(item.order);
          renderBatchResults();
        });

        const copyBtn = createEl("button", "btn btn-secondary btn-xs", "複製");
        copyBtn.type = "button";
        copyBtn.addEventListener("click", async () => {
          const ok = await copyText(item.fullKey);
          if (ok) flashButton(copyBtn, "已複製");
          else showStatus("複製失敗，請按「顯示」後手動選取 Key 複製。", "warning");
        });

        const actions = createEl("div", "key-actions");
        actions.appendChild(toggleBtn);
        actions.appendChild(copyBtn);

        keyTd.appendChild(keyNode);
        keyTd.appendChild(actions);
      } else {
        keyTd.appendChild(
          createEl(
            "span",
            "muted-text",
            item.maskedKey ? `只回傳掩碼：${item.maskedKey}` : "伺服器未回傳完整 Key，請到控制台查看。"
          )
        );
      }
    } else {
      keyTd.appendChild(createEl("span", "muted-text", "—"));
    }
    tr.appendChild(keyTd);

    tr.appendChild(createEl("td", "", describeQuota(item.params)));
    tr.appendChild(createEl("td", "", describeExpiry(item.params.expiredTime)));

    // 狀態欄
    const statusTd = document.createElement("td");
    const pillMap = {
      success: ["pill pill-success", "已建立"],
      failed: ["pill pill-danger", "失敗"],
      running: ["pill pill-warning", "建立中…"],
      idle: ["pill", "等待中"],
      skipped: ["pill", "未執行"],
    };
    const [pillClass, pillText] = pillMap[item.status] || ["pill", item.status];
    statusTd.appendChild(createEl("span", pillClass, pillText));
    if (item.status === "success" && item.id) {
      statusTd.appendChild(createEl("span", "cell-sub", `ID ${item.id}`));
    }
    if (item.status === "failed" && item.error) {
      statusTd.appendChild(createEl("span", "cell-sub error-text", item.error));
    }
    tr.appendChild(statusTd);

    return tr;
  }

  // ---------- 批量建立：複製與匯出 ----------

  async function onCopyAllKeysClick() {
    const items = state.batch.items.filter((item) => item.status === "success" && item.fullKey);
    if (items.length === 0) return;
    const ok = await copyText(items.map((item) => item.fullKey).join("\n"));
    if (ok) {
      flashButton(el.copyAllKeysBtn, "已複製");
      showStatus(`已複製 ${items.length} 個 Key 到剪貼板。`, "success");
    } else {
      showStatus("複製失敗，請用「匯出」下載檔案。", "warning");
    }
  }

  function csvEscape(value) {
    const s = String(value ?? "");
    return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
  }

  function onExportCsvClick() {
    const items = state.batch.items.filter((item) => item.status === "success");
    if (items.length === 0) return;
    const rows = [["名稱", "Key", "Key ID", "額度上限", "到期時間", "建立時間（本機）"]];
    for (const item of items) {
      rows.push([
        item.name,
        item.fullKey || item.maskedKey || "",
        item.id ?? "",
        item.params.unlimited ? "無上限" : item.params.quotaUsd,
        item.params.expiredTime <= 0 ? "永不過期" : new Date(item.params.expiredTime * 1000).toISOString(),
        item.createdAt ? formatDateTimeMs(item.createdAt) : "",
      ]);
    }
    const csv = "\ufeff" + rows.map((row) => row.map(csvEscape).join(",")).join("\r\n") + "\r\n";
    downloadBlob(`aihubmix-keys-${timestampForFile()}.csv`, new Blob([csv], { type: "text/csv;charset=utf-8" }));
    showStatus(`已匯出 CSV（${items.length} 個 Key），請妥善保存檔案。`, "success");
  }

  function onExportJsonClick() {
    const items = state.batch.items.filter((item) => item.status === "success");
    if (items.length === 0) return;
    const payload = {
      exportedAt: new Date().toISOString(),
      count: items.length,
      keys: items.map((item) => ({
        name: item.name,
        key: item.fullKey || "",
        id: item.id ?? null,
        quotaUsd: item.params.unlimited ? null : item.params.quotaUsd,
        unlimitedQuota: Boolean(item.params.unlimited),
        expiresAt: item.params.expiredTime <= 0 ? null : new Date(item.params.expiredTime * 1000).toISOString(),
        createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : null,
      })),
    };
    downloadBlob(
      `aihubmix-keys-${timestampForFile()}.json`,
      new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" })
    );
    showStatus(`已匯出 JSON（${items.length} 個 Key），請妥善保存檔案。`, "success");
  }

  // ---------- 迷你 XLSX 產生器（無外部依賴） ----------

  const CRC32_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[i] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  function buildZip(files) {
    const encoder = new TextEncoder();
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const file of files) {
      const nameBytes = encoder.encode(file.name);
      const data = typeof file.data === "string" ? encoder.encode(file.data) : file.data;
      const crc = crc32(data);

      const localHead = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHead.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHead.set(nameBytes, 30);
      localParts.push(localHead, data);

      const centralHead = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHead.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHead.set(nameBytes, 46);
      centralParts.push(centralHead);

      offset += localHead.length + data.length;
    }

    const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, end], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
  }

  function xmlEscape(value) {
    return String(value)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&apos;");
  }

  function columnLetter(index) {
    let n = index + 1;
    let out = "";
    while (n > 0) {
      const rem = (n - 1) % 26;
      out = String.fromCharCode(65 + rem) + out;
      n = Math.floor((n - 1) / 26);
    }
    return out;
  }

  function buildSheetXml(headers, rows, colWidths) {
    const cols = (colWidths || [])
      .map((width, index) => `<col min="${index + 1}" max="${index + 1}" width="${width}" customWidth="1"/>`)
      .join("");
    const xmlRows = [];
    const allRows = [headers, ...rows];
    for (let r = 0; r < allRows.length; r++) {
      const cells = [];
      const row = allRows[r];
      for (let c = 0; c < row.length; c++) {
        const ref = `${columnLetter(c)}${r + 1}`;
        const value = row[c];
        const style = r === 0 ? ' s="1"' : "";
        if (typeof value === "number" && Number.isFinite(value)) {
          cells.push(`<c r="${ref}"${style}><v>${value}</v></c>`);
        } else if (value === null || value === undefined || value === "") {
          cells.push(`<c r="${ref}"${style}/>`);
        } else {
          cells.push(`<c r="${ref}"${style} t="inlineStr"><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`);
        }
      }
      xmlRows.push(`<row r="${r + 1}">${cells.join("")}</row>`);
    }
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>${cols}</cols><sheetData>${xmlRows.join("")}</sheetData></worksheet>`;
  }

  function buildXlsxBlob(sheetName, headers, rows, colWidths) {
    const files = [
      {
        name: "[Content_Types].xml",
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
      },
      {
        name: "_rels/.rels",
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      },
      {
        name: "xl/workbook.xml",
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xmlEscape(sheetName)}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      },
      {
        name: "xl/_rels/workbook.xml.rels",
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
      },
      {
        name: "xl/styles.xml",
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
      },
      { name: "xl/worksheets/sheet1.xml", data: buildSheetXml(headers, rows, colWidths) },
    ];
    return buildZip(files);
  }

  function onExportXlsxClick() {
    const items = state.batch.items.filter((item) => item.status === "success");
    if (items.length === 0) return;
    const headers = ["名稱", "Key", "Key ID", "額度上限", "到期時間", "建立時間（本機）"];
    const rows = items.map((item) => [
      item.name,
      item.fullKey || item.maskedKey || "",
      item.id ?? "",
      item.params.unlimited ? "無上限" : item.params.quotaUsd,
      item.params.expiredTime <= 0 ? "永不過期" : formatUnixTime(item.params.expiredTime),
      item.createdAt ? formatDateTimeMs(item.createdAt) : "",
    ]);
    downloadBlob(`aihubmix-keys-${timestampForFile()}.xlsx`, buildXlsxBlob("API Keys", headers, rows, [24, 44, 10, 14, 20, 20]));
    showStatus(`已匯出 XLSX（${items.length} 個 Key），請妥善保存檔案。`, "success");
  }

  function onExportKeysXlsxClick() {
    const selectedKeys = state.keys.filter((key) => state.selected.has(key.id));
    const keys = selectedKeys.length > 0 ? selectedKeys : state.keys;
    if (keys.length === 0) return;

    const headers = ["名稱", "Key ID", "Key（掩碼）", "狀態", "剩餘額度（USD）", "已用額度（USD）", "到期時間", "建立時間", "限定模型", "IP 白名單"];
    const rows = keys.map((key) => {
      const unlimited = key.unlimited_quota || key.remain_quota < 0;
      return [
        key.name || "（未命名）",
        key.id,
        key.key || "",
        key.status === TOKEN_STATUS_ENABLED ? "啟用" : "停用",
        unlimited ? "無上限" : Math.round((key.remain_quota / QUOTA_PER_USD) * 1e6) / 1e6,
        Math.round((key.used_quota / QUOTA_PER_USD) * 1e6) / 1e6,
        key.expired_time <= 0 ? "永不過期" : formatUnixTime(key.expired_time),
        key.created_time > 0 ? formatUnixTime(key.created_time) : "",
        key.models || "",
        key.subnet || "",
      ];
    });
    const suffix = selectedKeys.length > 0 ? "selected" : "all";
    downloadBlob(
      `aihubmix-key-list-${suffix}-${timestampForFile()}.xlsx`,
      buildXlsxBlob("API Keys", headers, rows, [22, 10, 26, 8, 16, 16, 20, 20, 24, 20])
    );
    showStatus(`已匯出 XLSX：${keys.length} 個 Key（${selectedKeys.length > 0 ? "已選取" : "全部清單"}）。`, "success");
  }

  // ---------- 現有 Key 管理 ----------

  async function loadKeys(keyword = "") {
    const kw = String(keyword || "").trim();
    el.refreshKeysBtn.disabled = true;
    try {
      const data = kw
        ? await apiRequest("/api/token/search", { query: { keyword: kw } })
        : await apiRequest("/api/token/", { query: { num: String(LIST_DEFAULT_NUM) } });
      const list = Array.isArray(data) ? data : data && Array.isArray(data.data) ? data.data : [];
      state.keys = list.map(normalizeKey);
      renderKeysTable(kw);
      renderAccountBar();
    } finally {
      el.refreshKeysBtn.disabled = false;
    }
  }

  async function reloadKeysSafe(keyword) {
    if (!state.connected) return;
    try {
      await loadKeys(keyword);
    } catch (err) {
      showStatus(`載入 Key 清單失敗：${err.message}`, "error");
    }
  }

  function reloadManagement() {
    if (!state.connected) {
      showStatus("請先輸入 Access Token 並按「驗證並載入」。", "warning");
      return;
    }
    (async () => {
      try {
        await loadKeys(el.keySearchInput.value.trim());
        await loadAccount();
      } catch (err) {
        showStatus(`重新載入失敗：${err.message}`, "error");
      }
    })();
  }

  function renderKeysTable(keyword = "") {
    const kw = String(keyword || "").trim();
    const visibleIds = new Set(state.keys.map((key) => key.id));
    for (const id of [...state.selected]) {
      if (!visibleIds.has(id)) state.selected.delete(id);
    }
    el.keysTableBody.replaceChildren();

    if (!state.connected) {
      el.keysCountLabel.textContent = "未連線";
    } else if (kw) {
      el.keysCountLabel.textContent = `搜尋「${kw}」：${state.keys.length} 個結果`;
    } else {
      el.keysCountLabel.textContent = `最近 ${state.keys.length} 個 Key（最多載入 ${LIST_DEFAULT_NUM} 個）`;
    }

    if (state.keys.length === 0) {
      const tr = document.createElement("tr");
      const td = createEl(
        "td",
        "empty-cell",
        state.connected ? (kw ? "找不到符合的 Key。" : "尚未建立任何 Key。") : "請先輸入 Access Token 並按「驗證並載入」。"
      );
      td.colSpan = 8;
      tr.appendChild(td);
      el.keysTableBody.appendChild(tr);
      updateSelectionUi();
      return;
    }

    for (const key of state.keys) {
      el.keysTableBody.appendChild(buildKeyRow(key));
    }
    updateSelectionUi();
  }

  function updateSelectionUi() {
    const total = state.keys.length;
    const selectedCount = state.keys.filter((key) => state.selected.has(key.id)).length;
    const busy = state.batchDeleting;

    el.selectedCountLabel.textContent = `已選 ${selectedCount} 個`;
    el.batchDeleteBtn.disabled = selectedCount === 0 || busy || !state.connected;
    el.batchDeleteBtn.textContent = busy ? "刪除中…" : "批量刪除";
    el.clearSelectionBtn.classList.toggle("hidden", selectedCount === 0 || busy);

    el.selectAllKeysCheckbox.disabled = total === 0 || busy || !state.connected;
    el.selectAllKeysCheckbox.checked = total > 0 && selectedCount === total;
    el.selectAllKeysCheckbox.indeterminate = selectedCount > 0 && selectedCount < total;

    el.exportKeysXlsxBtn.disabled = total === 0 || busy || !state.connected;
    el.exportKeysXlsxBtn.textContent =
      selectedCount > 0 ? `匯出所選 XLSX（${selectedCount}）` : `匯出全部 XLSX（${total}）`;

    el.keysTableBody.querySelectorAll(".key-select-checkbox").forEach((checkbox) => {
      checkbox.disabled = busy;
      const id = toInt(checkbox.dataset.id, 0);
      checkbox.checked = state.selected.has(id);
    });
  }

  function buildKeyRow(key) {
    const tr = document.createElement("tr");

    // 選取框
    const checkTd = document.createElement("td");
    checkTd.className = "col-check";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "key-select-checkbox";
    checkbox.dataset.id = String(key.id);
    checkbox.checked = state.selected.has(key.id);
    checkbox.setAttribute("aria-label", `選取 Key ${key.name || key.id}`);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) state.selected.add(key.id);
      else state.selected.delete(key.id);
      updateSelectionUi();
    });
    checkTd.appendChild(checkbox);
    tr.appendChild(checkTd);

    // 名稱
    const nameTd = document.createElement("td");
    nameTd.appendChild(createEl("span", "", key.name || "（未命名）"));
    nameTd.appendChild(createEl("span", "cell-sub", `ID ${key.id}`));
    tr.appendChild(nameTd);

    // Key（掩碼）
    tr.appendChild(createEl("td", "mono key-masked", key.key || "—"));

    // 狀態
    const statusTd = document.createElement("td");
    if (key.status === TOKEN_STATUS_ENABLED) statusTd.appendChild(createEl("span", "pill pill-success", "啟用"));
    else statusTd.appendChild(createEl("span", "pill", "停用"));
    tr.appendChild(statusTd);

    // 額度
    const quotaTd = document.createElement("td");
    const unlimited = key.unlimited_quota || key.remain_quota < 0;
    if (unlimited) quotaTd.appendChild(createEl("span", "", "無上限"));
    else quotaTd.appendChild(createEl("span", "", `剩 ${formatUsd(key.remain_quota / QUOTA_PER_USD)}`));
    quotaTd.appendChild(createEl("span", "cell-sub", `已用 ${formatUsd(key.used_quota / QUOTA_PER_USD)}`));
    tr.appendChild(quotaTd);

    // 到期
    const expiryTd = document.createElement("td");
    const expired = key.expired_time > 0 && key.expired_time * 1000 <= Date.now();
    if (key.expired_time <= 0) {
      expiryTd.appendChild(createEl("span", "", "永不過期"));
    } else if (expired) {
      expiryTd.appendChild(createEl("span", "pill pill-danger", "已過期"));
      expiryTd.appendChild(createEl("span", "cell-sub", formatUnixTime(key.expired_time)));
    } else {
      expiryTd.appendChild(createEl("span", "", formatUnixTime(key.expired_time)));
    }
    tr.appendChild(expiryTd);

    // 建立時間
    tr.appendChild(createEl("td", "", key.created_time > 0 ? formatUnixTime(key.created_time) : "—"));

    // 操作
    const actionTd = document.createElement("td");
    const actions = createEl("div", "row-actions");

    const editBtn = createEl("button", "btn btn-secondary btn-xs", "編輯");
    editBtn.type = "button";
    editBtn.addEventListener("click", () => {
      openEditDialog(key, editBtn);
    });

    const isEnabled = key.status === TOKEN_STATUS_ENABLED;
    const toggleBtn = createEl("button", "btn btn-secondary btn-xs", isEnabled ? "停用" : "啟用");
    toggleBtn.type = "button";
    toggleBtn.addEventListener("click", () => {
      toggleKeyStatus(key, toggleBtn);
    });

    const deleteBtn = createEl("button", "btn btn-outline-danger btn-xs", "刪除");
    deleteBtn.type = "button";
    deleteBtn.addEventListener("click", () => {
      deleteKey(key, deleteBtn);
    });

    actions.appendChild(editBtn);
    actions.appendChild(toggleBtn);
    actions.appendChild(deleteBtn);
    actionTd.appendChild(actions);
    tr.appendChild(actionTd);

    return tr;
  }

  async function toggleKeyStatus(key, btn) {
    const target = key.status === TOKEN_STATUS_ENABLED ? TOKEN_STATUS_DISABLED : TOKEN_STATUS_ENABLED;
    const verb = target === TOKEN_STATUS_ENABLED ? "啟用" : "停用";
    btn.disabled = true;
    try {
      await apiRequest("/api/token/", {
        method: "PUT",
        query: { status_only: "true" },
        body: { id: key.id, status: target },
      });
      showStatus(`已${verb} Key「${key.name || key.id}」。`, "success");
      await reloadKeysSafe(el.keySearchInput.value.trim());
    } catch (err) {
      showStatus(`操作失敗：${err.message}`, "error");
      btn.disabled = false;
    }
  }

  async function deleteKey(key, btn) {
    const ok = await openConfirm({
      title: "刪除 API Key",
      message: `確定要刪除「${key.name || "（未命名）"}」（ID ${key.id}）？\n\n刪除後無法復原，使用這個 Key 的應用會立即失效。`,
      confirmLabel: "刪除",
      danger: true,
    });
    if (!ok) return;
    btn.disabled = true;
    try {
      await apiRequest(`/api/token/${encodeURIComponent(key.id)}`, { method: "DELETE" });
      state.selected.delete(key.id);
      showStatus(`已刪除 Key「${key.name || key.id}」。`, "success");
      state.reveal.clear();
      await refreshDataSilently();
    } catch (err) {
      showStatus(`刪除失敗：${err.message}`, "error");
      btn.disabled = false;
    }
  }

  function onSelectAllChange() {
    const checked = el.selectAllKeysCheckbox.checked;
    state.keys.forEach((key) => {
      if (checked) state.selected.add(key.id);
      else state.selected.delete(key.id);
    });
    updateSelectionUi();
  }

  function onClearSelectionClick() {
    state.selected.clear();
    updateSelectionUi();
  }

  async function onBatchDeleteClick() {
    if (state.batchDeleting) return;
    const keys = state.keys.filter((key) => state.selected.has(key.id));
    if (keys.length === 0) return;

    const previewLines = keys.slice(0, 12).map((key) => `・${key.name || "（未命名）"}（ID ${key.id}）`);
    if (keys.length > 12) previewLines.push(`… 以及其他 ${keys.length - 12} 個`);
    const ok = await openConfirm({
      title: "批量刪除 API Key",
      message: `確定要刪除以下 ${keys.length} 個 API Key？\n\n${previewLines.join("\n")}\n\n刪除後無法復原，使用這些 Key 的應用會立即失效。`,
      confirmLabel: `刪除 ${keys.length} 個`,
      danger: true,
    });
    if (!ok) return;

    state.batchDeleting = true;
    updateSelectionUi();
    const failed = [];
    let succeeded = 0;
    let cursor = 0;
    const worker = async () => {
      while (true) {
        const idx = cursor;
        cursor += 1;
        if (idx >= keys.length) return;
        const key = keys[idx];
        try {
          await apiRequest(`/api/token/${encodeURIComponent(key.id)}`, { method: "DELETE" });
          succeeded += 1;
          state.selected.delete(key.id);
        } catch (err) {
          failed.push({ key, message: err.message });
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(2, keys.length) }, () => worker()));
    state.batchDeleting = false;

    if (failed.length > 0) {
      const detail = failed
        .slice(0, 3)
        .map((item) => `${item.key.name || item.key.id}：${item.message}`)
        .join("；");
      showStatus(
        `批量刪除：成功 ${succeeded} 個、失敗 ${failed.length} 個（${detail}${failed.length > 3 ? "…" : ""}）。失敗項目已保留選取，可再按「批量刪除」重試。`,
        "warning"
      );
    } else {
      showStatus(`已刪除 ${succeeded} 個 Key。`, "success");
    }

    await refreshDataSilently();
    updateSelectionUi();
  }

  // ---------- 編輯 Key ----------

  function syncEditFieldStates() {
    el.editQuotaUsd.disabled = !el.editQuotaLimited.checked;
    el.editExpireDaysInput.disabled = !el.editExpireDays.checked;
  }

  async function openEditDialog(key, btn) {
    btn.disabled = true;
    try {
      const data = await apiRequest(`/api/token/${encodeURIComponent(key.id)}`);
      const fresh = normalizeKey(data && typeof data === "object" ? data : key);
      state.editingKey = fresh;

      el.editDialogTitle.textContent = `編輯 API Key：${fresh.name || `ID ${fresh.id}`}`;
      el.editName.value = fresh.name;

      const unlimited = fresh.unlimited_quota || fresh.remain_quota < 0;
      el.editQuotaUnlimited.checked = unlimited;
      el.editQuotaLimited.checked = !unlimited;
      const remainUsd = Math.max(0, fresh.remain_quota / QUOTA_PER_USD);
      el.editQuotaUsd.value = String(Math.round(remainUsd * 1e6) / 1e6);

      el.editExpireKeep.checked = true;
      el.editCurrentExpiry.textContent =
        fresh.expired_time <= 0 ? "現時：永不過期" : `現時：${formatUnixTime(fresh.expired_time)}`;
      el.editExpireDaysInput.value = "30";

      el.editModels.value = fresh.models || "";
      el.editSubnet.value = fresh.subnet || "";
      el.editError.textContent = "";
      syncEditFieldStates();
      el.editDialog.showModal();
      el.editName.focus();
    } catch (err) {
      showStatus(`無法讀取 Key 詳情：${err.message}`, "error");
    } finally {
      btn.disabled = false;
    }
  }

  async function onEditSubmit(event) {
    event.preventDefault();
    const fresh = state.editingKey;
    if (!fresh) return;
    el.editError.textContent = "";

    const name = el.editName.value.trim();
    if (!name) {
      el.editError.textContent = "名稱不能留空。";
      el.editName.focus();
      return;
    }

    let unlimited = true;
    let remainQuota = -1;
    if (el.editQuotaLimited.checked) {
      const usd = Number(el.editQuotaUsd.value);
      if (!Number.isFinite(usd) || usd <= 0) {
        el.editError.textContent = "額度必須是大於 0 的美元金額。";
        el.editQuotaUsd.focus();
        return;
      }
      if (usd > 1000000) {
        el.editError.textContent = "額度過大（最多 US$1,000,000）。";
        return;
      }
      remainQuota = usdToQuota(usd);
      if (remainQuota < 1) {
        el.editError.textContent = "額度太小，最少 US$0.000002。";
        return;
      }
      unlimited = false;
    }

    let expiredTime;
    if (el.editExpireKeep.checked) {
      expiredTime = fresh.expired_time;
    } else if (el.editExpireNever.checked) {
      expiredTime = -1;
    } else {
      const days = Number(el.editExpireDaysInput.value);
      if (!Number.isInteger(days) || days < 1 || days > 3650) {
        el.editError.textContent = "有效天數必須是 1–3650 的整數。";
        el.editExpireDaysInput.focus();
        return;
      }
      expiredTime = Math.floor(Date.now() / 1000) + days * 86400;
    }

    // PUT /api/token/ 係整條記錄覆寫，所以全部欄位都要帶齊；status 要另外用 status_only=true 更新。
    const body = {
      id: fresh.id,
      name,
      expired_time: expiredTime,
      unlimited_quota: unlimited,
      remain_quota: unlimited ? -1 : remainQuota,
      models: normalizeCsv(el.editModels.value),
      subnet: normalizeCsv(el.editSubnet.value),
    };

    el.editSaveBtn.disabled = true;
    el.editSaveBtn.textContent = "儲存中...";
    try {
      await apiRequest("/api/token/", { method: "PUT", body });
      el.editDialog.close();
      state.editingKey = null;
      showStatus(`已更新 Key「${name}」。`, "success");
      await refreshDataSilently();
    } catch (err) {
      el.editError.textContent = `儲存失敗：${err.message}`;
    } finally {
      el.editSaveBtn.disabled = false;
      el.editSaveBtn.textContent = "儲存變更";
    }
  }

  // ---------- 通用確認對話框 ----------

  function openConfirm({ title, message, confirmLabel = "確定", danger = false }) {
    return new Promise((resolve) => {
      el.confirmTitle.textContent = title;
      el.confirmMessage.textContent = message;
      el.confirmOkBtn.textContent = confirmLabel;
      el.confirmOkBtn.className = `btn ${danger ? "btn-danger" : "btn-primary"}`;

      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        cleanup();
        if (el.confirmDialog.open) el.confirmDialog.close();
        resolve(value);
      };
      const onOk = () => finish(true);
      const onCancel = () => finish(false);
      const onClose = () => finish(false);
      const cleanup = () => {
        el.confirmOkBtn.removeEventListener("click", onOk);
        el.confirmCancelBtn.removeEventListener("click", onCancel);
        el.confirmDialog.removeEventListener("close", onClose);
      };

      el.confirmOkBtn.addEventListener("click", onOk);
      el.confirmCancelBtn.addEventListener("click", onCancel);
      el.confirmDialog.addEventListener("close", onClose);
      el.confirmDialog.showModal();
    });
  }

  // ---------- 初始化 ----------

  function initEvents() {
    el.connectBtn.addEventListener("click", connect);
    el.accessTokenInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        connect();
      }
    });
    el.toggleTokenBtn.addEventListener("click", () => {
      el.accessTokenInput.type = el.accessTokenInput.type === "password" ? "text" : "password";
    });
    el.rememberTokenCheckbox.addEventListener("change", () => {
      if (el.rememberTokenCheckbox.checked) {
        if (state.token) localStorage.setItem(TOKEN_STORAGE_KEY, state.token);
      } else {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      }
    });

    // 批量表單：任何改動都即時更新預覽與摘要
    const batchInputs = [
      el.batchNameTemplate,
      el.batchStart,
      el.batchCount,
      el.batchPad,
      el.batchQuotaLimited,
      el.batchQuotaUnlimited,
      el.batchQuotaUsd,
      el.batchExpireNever,
      el.batchExpireDays,
      el.batchExpireDaysInput,
      el.batchModels,
      el.batchSubnet,
    ];
    for (const input of batchInputs) {
      const onChange = () => {
        syncBatchFieldStates();
        updateBatchPreview();
      };
      input.addEventListener("input", onChange);
      input.addEventListener("change", onChange);
    }
    el.createBatchBtn.addEventListener("click", onCreateBatchClick);
    el.stopBatchBtn.addEventListener("click", onStopBatchClick);
    el.retryFailedBtn.addEventListener("click", onRetryFailedClick);
    el.copyAllKeysBtn.addEventListener("click", onCopyAllKeysClick);
    el.exportCsvBtn.addEventListener("click", onExportCsvClick);
    el.exportJsonBtn.addEventListener("click", onExportJsonClick);
    el.exportXlsxBtn.addEventListener("click", onExportXlsxClick);

    // 管理清單
    el.refreshKeysBtn.addEventListener("click", reloadManagement);
    el.selectAllKeysCheckbox.addEventListener("change", onSelectAllChange);
    el.batchDeleteBtn.addEventListener("click", onBatchDeleteClick);
    el.clearSelectionBtn.addEventListener("click", onClearSelectionClick);
    el.exportKeysXlsxBtn.addEventListener("click", onExportKeysXlsxClick);
    let searchTimer = 0;
    el.keySearchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        reloadKeysSafe(el.keySearchInput.value.trim());
      }, 400);
    });
    el.keySearchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        clearTimeout(searchTimer);
        reloadKeysSafe(el.keySearchInput.value.trim());
      }
    });

    // 非同步任務開關檢查
    el.checkAsyncTaskBtn.addEventListener("click", openAsyncDialog);
    el.asyncDialogCloseBtn.addEventListener("click", () => el.asyncDialog.close());
    el.asyncCheckBtn.addEventListener("click", onAsyncCheckClick);
    el.asyncQuickKeySelect.addEventListener("change", onAsyncQuickKeyChange);
    el.asyncApiKeyInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        onAsyncCheckClick();
      }
    });
    el.asyncDialog.addEventListener("close", () => {
      el.asyncApiKeyInput.value = "";
    });

    // 編輯對話框
    el.editQuotaLimited.addEventListener("change", syncEditFieldStates);
    el.editQuotaUnlimited.addEventListener("change", syncEditFieldStates);
    el.editExpireKeep.addEventListener("change", syncEditFieldStates);
    el.editExpireNever.addEventListener("change", syncEditFieldStates);
    el.editExpireDays.addEventListener("change", syncEditFieldStates);
    el.editForm.addEventListener("submit", onEditSubmit);
    el.editCancelBtn.addEventListener("click", () => el.editDialog.close());
    el.editDialog.addEventListener("close", () => {
      state.editingKey = null;
    });
  }

  function init() {
    initEvents();
    syncBatchFieldStates();
    updateBatchPreview();
    renderBatchResults();
    renderKeysTable();

    const saved = localStorage.getItem(TOKEN_STORAGE_KEY) || "";
    if (saved) {
      el.accessTokenInput.value = saved;
      connect();
    }
  }

  init();
})();
