async function syncState(isEnabled) {
  await chrome.declarativeNetRequest.updateEnabledRulesets(
    isEnabled
      ? { enableRulesetIds: ["ad_redirect_rules"] }
      : { disableRulesetIds: ["ad_redirect_rules"] }
  );
  await chrome.action.setBadgeText({ text: isEnabled ? "" : "OFF" });
  await chrome.action.setBadgeBackgroundColor({ color: isEnabled ? "#059669" : "#475569" });
}

chrome.runtime.onInstalled.addListener(async () => {
  const { isEnabled = true } = await chrome.storage.local.get("isEnabled");
  await chrome.storage.local.set({ isEnabled });
  await syncState(isEnabled);
});

chrome.runtime.onStartup.addListener(async () => {
  const { isEnabled = true } = await chrome.storage.local.get("isEnabled");
  await syncState(isEnabled);
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "GET_STATE") {
    chrome.storage.local.get("isEnabled", ({ isEnabled = true }) => sendResponse({ isEnabled }));
    return true;
  }
  if (msg?.type === "TOGGLE") {
    chrome.storage.local.get("isEnabled", async ({ isEnabled = true }) => {
      const next = !isEnabled;
      await chrome.storage.local.set({ isEnabled: next });
      await syncState(next);
      sendResponse({ isEnabled: next });
    });
    return true;
  }
});
