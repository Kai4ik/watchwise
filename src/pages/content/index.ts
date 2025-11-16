// Content Script
import browser from "webextension-polyfill";

console.log("WatchWise content script loaded");

// Example: Send message to background script
browser.runtime
  .sendMessage({ type: "GREETING", payload: "Hello from content script" })
  .then((response: unknown) => {
    console.log("Response from background:", response);
  })
  .catch((error: Error) => {
    console.error("Error sending message:", error);
  });

// Example: Add a badge to the page
const badge = document.createElement("div");
badge.id = "watchwise-badge";
badge.textContent = "WatchWise";
badge.style.cssText = `
  position: fixed;
  top: 10px;
  right: 10px;
  background: #646cff;
  color: white;
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 12px;
  z-index: 9999;
  font-family: system-ui, sans-serif;
`;
document.body.appendChild(badge);
