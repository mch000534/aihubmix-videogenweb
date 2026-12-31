#!/usr/bin/env node
// 重新擷取 AIHubMix 的圖片／影片模型目錄與每個模型的請求 Schema，產生 models-data.js。
// 用法：node scripts/fetch-models.mjs

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE = "https://aihubmix.com";
const OUT_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "models-data.js");

const MODEL_TYPES = [
  { key: "imageModels", type: "image_generation", endpointPath: "/ai/v1/images/generations" },
  { key: "videoModels", type: "video", endpointPath: "/ai/v1/videos" },
];

async function getJson(url) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`);
  return res.json();
}

function slimPricing(lines) {
  if (!Array.isArray(lines)) return [];
  const seen = new Set();
  const out = [];
  for (const line of lines) {
    if (typeof line?.cost_usd !== "number") continue;
    const key = `${line.billable}|${line.unit}|${line.cost_usd}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ billable: line.billable, unit: line.unit, cost_usd: line.cost_usd });
  }
  return out;
}

async function main() {
  const data = {
    generatedAt: new Date().toISOString(),
    source: `${BASE} /api/v1/models + /call/schema/models/{id}/endpoints`,
    imageModels: [],
    videoModels: [],
  };

  for (const { key, type, endpointPath } of MODEL_TYPES) {
    const listUrl = `${BASE}/api/v1/models?type=${type}&schema_checked=true&sort_by=order`;
    const directory = await getJson(listUrl);
    const items = Array.isArray(directory?.data) ? directory.data : [];

    for (const item of items) {
      let schema = null;
      try {
        const schemaRes = await getJson(
          `${BASE}/call/schema/models/${encodeURIComponent(item.model_id)}/endpoints`
        );
        const endpoint = (schemaRes?.endpoints || []).find((e) => e.path === endpointPath);
        schema = endpoint?.request?.schema || null;
      } catch (err) {
        console.warn(`無法取得 ${item.model_id} 的 schema：${err.message}`);
      }

      data[key].push({
        id: item.model_id,
        name: item.model_name || item.model_id,
        description: item.desc || "",
        inputModalities: String(item.input_modalities || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        pricingLines: slimPricing(item.pricing_lines),
        schema,
      });
      console.log(`${key}: ${item.model_id}${schema ? "" : "（無 schema）"}`);
    }
  }

  const banner = `// AIHubMix 模型清單與請求 Schema（來源：${BASE} 公開模型目錄與 /call/schema；擷取時間：${data.generatedAt}）\n`;
  await fs.writeFile(
    OUT_FILE,
    `${banner}window.AIHUBMIX_MODELS_DATA = ${JSON.stringify(data, null, 2)};\n`,
    "utf8"
  );
  console.log(`已寫入 ${OUT_FILE}：圖片 ${data.imageModels.length} 個、影片 ${data.videoModels.length} 個`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
