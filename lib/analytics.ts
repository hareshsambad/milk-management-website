export function trackDownload(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("milk-management:download"));
  }
}
