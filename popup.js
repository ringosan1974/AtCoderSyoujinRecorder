document.addEventListener("DOMContentLoaded", () => {
  const titleInput = document.getElementById("titleInput");
  const urlInput = document.getElementById("urlInput");
  const textInput = document.getElementById("textInput")
  const saveBtn = document.getElementById("saveBtn");

  // 現在のタブ情報を取得
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const currentTab = tabs[0];
    if (currentTab) {
      titleInput.value = currentTab.title || "Untitled";
      urlInput.value = currentTab.url;
    }
  });

  saveBtn.addEventListener("click", () => {
    saveBtn.disabled = true;
    chrome.storage.local.get(['notionKey', 'databaseId'], (result) => {
      if (!result.notionKey || !result.databaseId) {
        alert("APIキーまたはデータベースIDが設定されていません。");
        return;
      }

      chrome.runtime.sendMessage({
        action: "saveToNotion",
        notionKey: result.notionKey,
        databaseId: result.databaseId,
        title: titleInput.value,
        url: urlInput.value,
        text: textInput.value
      }, (response) => {
        if (chrome.runtime.lastError) {
          console.error("Message Error:", chrome.runtime.lastError.message);
          alert("メッセージ送信に失敗しました。");
          return;
        }

        if (response?.success) {
          alert("Notionに保存しました！");
          window.close();
        } else {
          console.error("Notion API Error:", response?.error || response?.result);
          alert("エラーが発生しました。詳細はコンソールを確認してください。");
        }
      });
    });
  });
});
