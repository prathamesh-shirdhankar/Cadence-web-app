export const MAX_FOCUS_MINS = 240;

// Null unless the text is a whole number of minutes from 1 to the maximum.
export const parseFocusMins = (text) => {
  const mins = Number(text);
  return Number.isInteger(mins) && mins >= 1 && mins <= MAX_FOCUS_MINS
    ? mins
    : null;
};

// A saved timer is running (endsAt), paused (left > 0), done (left = 0) or
// untouched (left = null). Anything unreadable falls back to a fresh timer.
export const readTimer = (saved, defaultMins) => {
  const mins = parseFocusMins(saved?.mins) ?? defaultMins;
  const endsAt =
    Number.isFinite(saved?.endsAt) && saved.endsAt > 0 ? saved.endsAt : null;
  const left =
    endsAt === null && Number.isFinite(saved?.left) && saved.left >= 0
      ? Math.min(saved.left, mins * 60000)
      : null;
  return { mins, endsAt, left };
};

export const msLeft = ({ mins, endsAt, left }, now) =>
  endsAt ? Math.max(0, endsAt - now) : (left ?? mins * 60000);

// MM:SS, or H:MM:SS from one hour up.
export const formatTimer = (secs) => {
  const hours = Math.floor(secs / 3600);
  const rest = [Math.floor(secs / 60) % 60, secs % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return hours ? `${hours}:${rest}` : rest;
};
