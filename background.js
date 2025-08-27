chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "saveToNotion") {
    (async () => {
      try {
        const response = await fetch("https://api.notion.com/v1/pages", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${message.notionKey}`,
            "Content-Type": "application/json",
            "Notion-Version": "2022-06-28"
          },
          body: JSON.stringify({
            parent: { database_id: message.databaseId },
            icon: { emoji: "☘" },
            properties: {
              名前: { title: [{ text: { content: message.title }}] },
              URL: { url: message.url },
              テキスト: { rich_text: [{ text: { content: message.text }}] }
            }
          })
        });

        const result = await response.json();
        sendResponse({ success: response.ok, result });
      } catch (error) {
        sendResponse({ success: false, error: error.message });
      }
    })();

    // 非同期応答を許可
    return true;
  }
});
