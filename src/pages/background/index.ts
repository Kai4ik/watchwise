// Background Service Worker (Manifest V3)
import browser from "webextension-polyfill";
import { supabase } from "../../lib/supabase";

// Listen for extension installation
browser.runtime.onInstalled.addListener(
  (details: browser.Runtime.OnInstalledDetailsType) => {
    if (details.reason === "install") {
      console.log("WatchWise extension installed");
    } else if (details.reason === "update") {
      console.log("WatchWise extension updated");
    }
  }
);

// Listen for messages from content scripts or popup
browser.runtime.onMessage.addListener(
  (
    message: unknown,
    _sender: browser.Runtime.MessageSender,
    sendResponse: (response: unknown) => void
  ) => {
    console.log("Background received message:", message);

    // Handle different message types
    if (typeof message === "object" && message !== null && "type" in message) {
      const msg = message as { type: string; payload?: unknown };

      if (msg.type === "GREETING") {
        sendResponse({ response: "Hello from background script!" });
      }

      // Example: Database query
      if (msg.type === "DB_QUERY") {
        // Handle async database operations
        (async () => {
          try {
            // Example query - replace with your actual table name
            const { data, error } = await supabase
              .from("your_table_name")
              .select("*")
              .limit(10);

            if (error) {
              console.error("Supabase error:", error);
              sendResponse({ success: false, error: error.message });
            } else {
              console.log("Query results:", data);
              sendResponse({ success: true, data });
            }
          } catch (err) {
            console.error("Database query failed:", err);
            sendResponse({ success: false, error: String(err) });
          }
        })();

        // Return true to indicate async response
        return true;
      }
    }

    // Return true to indicate we will send a response asynchronously
    return true;
  }
);

// Example: Listen for tab updates
browser.tabs.onUpdated.addListener(
  (
    _tabId: number,
    changeInfo: browser.Tabs.OnUpdatedChangeInfoType,
    tab: browser.Tabs.Tab
  ) => {
    if (changeInfo.status === "complete" && tab.url) {
      console.log("Tab updated:", tab.url);
    }
  }
);
