// Use elapsed seconds so timezone offsets and calendar months never wrap the display.
function remaining(milliseconds) {
  const total = Math.max(0, Math.floor(milliseconds / 1000));
  const pad = n => String(n).padStart(2, '0');
  return {
    days: String(Math.floor(total / 86400)),
    hours: pad(Math.floor(total / 3600) % 24),
    minutes: pad(Math.floor(total / 60) % 60),
    seconds: pad(total % 60),
  };
}

module.exports = remaining;
