document.getElementById('saveBtn').addEventListener('click', () => {
  const notionKey = document.getElementById('notionKey').value;
  const databaseId = document.getElementById('databaseId').value;

  chrome.storage.local.set({ notionKey, databaseId }, () => {
    alert('APIキーとデータベースIDを保存しました！');
  });
});

// ページを開いた時に既存の設定を表示
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get(['notionKey', 'databaseId'], (result) => {
    if (result.notionKey) document.getElementById('notionKey').value = result.notionKey;
    if (result.databaseId) document.getElementById('databaseId').value = result.databaseId;
  });
});
