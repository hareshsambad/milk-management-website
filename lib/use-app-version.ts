"use client";

import { useEffect, useState } from "react";
import { APP_CONFIG } from "@/config/app";

export interface AppVersionData {
  latestVersion: string;
  buildNumber: number;
  downloadUrl: string;
  apkSize: string;
  releaseNotes: string[];
  publishedAt?: string;
  isAvailable: boolean;
  isLoading: boolean;
}

const defaultData: AppVersionData = {
  latestVersion: APP_CONFIG.version,
  buildNumber: APP_CONFIG.buildNumber || 41,
  downloadUrl: APP_CONFIG.apkUrl,
  apkSize: APP_CONFIG.fileSize,
  releaseNotes: APP_CONFIG.releaseNotes,
  isAvailable: APP_CONFIG.apkAvailable,
  isLoading: false,
};

let cachedData: AppVersionData | null = null;

export function useAppVersion(): AppVersionData {
  const [data, setData] = useState<AppVersionData>(cachedData || defaultData);

  useEffect(() => {
    let active = true;

    async function fetchVersion() {
      try {
        const apiUrl = APP_CONFIG.apiBaseUrl.replace(/\/+$/, "");
        const res = await fetch(`${apiUrl}/app/version`, {
          cache: "no-store",
          headers: { Accept: "application/json" },
        });
        if (!res.ok) return;
        const json = await res.json();
        if (active && json && json.latestVersion) {
          const rawNotes = json.releaseNotes;
          let parsedNotes: string[] = [];
          if (typeof rawNotes === "string") {
            parsedNotes = rawNotes
              .split("\n")
              .map((s: string) => s.replace(/^[•\-\*]\s*/, "").trim())
              .filter(Boolean);
          } else if (Array.isArray(rawNotes)) {
            parsedNotes = rawNotes;
          }

          const resolvedDownloadUrl =
            json.downloadUrl && json.downloadUrl.startsWith("http")
              ? json.downloadUrl
              : `${apiUrl}/app/download-latest`;

          const updated: AppVersionData = {
            latestVersion: json.latestVersion,
            buildNumber: Number(json.buildNumber) || defaultData.buildNumber,
            downloadUrl: resolvedDownloadUrl,
            apkSize: json.apkSize || defaultData.apkSize,
            releaseNotes: parsedNotes.length > 0 ? parsedNotes : defaultData.releaseNotes,
            publishedAt: json.publishedAt,
            isAvailable: true,
            isLoading: false,
          };

          cachedData = updated;
          setData(updated);
        }
      } catch (err) {
        console.warn("Could not fetch remote app version, fallback active:", err);
      }
    }

    fetchVersion();

    return () => {
      active = false;
    };
  }, []);

  return data;
}
