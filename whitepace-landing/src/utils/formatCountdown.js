const pad = (n) => String(n).padStart(2, '0');

export function getTimeLeft(deadline) {
  return new Date(deadline).getTime() - Date.now();
}

export function formatCountdown(ms, daysLabel = 'd') {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${days} ${daysLabel} ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
