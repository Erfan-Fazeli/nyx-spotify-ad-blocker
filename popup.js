function render(isEnabled) {
  document.getElementById("status").textContent = isEnabled ? "Active" : "Paused";
  const btn = document.getElementById("toggle");
  btn.textContent = isEnabled ? "Pause" : "Resume";
  btn.className = isEnabled ? "on" : "off";
}

chrome.runtime.sendMessage({ type: "GET_STATE" }, (res) => {
  if (!chrome.runtime.lastError && res) render(res.isEnabled);
});

document.getElementById("toggle").addEventListener("click", () => {
  chrome.runtime.sendMessage({ type: "TOGGLE" }, (res) => {
    if (!chrome.runtime.lastError && res) render(res.isEnabled);
  });
});
