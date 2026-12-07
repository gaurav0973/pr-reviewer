/** Maps a pull request or sync status to a ChaiUI Chip tone (text and stroke only). */
export function getStatusTone(status: string) {
  if (status === "reviewed" || status === "synced") return "success";
  if (status === "processing" || status === "syncing") return "warning";
  if (status === "rate_limited" || status === "failed") return "danger";
  return "default";
}

export function getStatusLabel(status: string) {
  const text = status.replace("_", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}
