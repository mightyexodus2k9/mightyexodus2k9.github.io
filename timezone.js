function updateGMTTime() {
  const timeElement = document.getElementById('local-time');
  if (!timeElement) return;

  const now = new Date();
  const formattedTime = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'UTC'
  }).format(now);

  timeElement.textContent = `${formattedTime} GMT +0`;
}

updateGMTTime();
setInterval(updateGMTTime, 1000);
