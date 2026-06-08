document.addEventListener("DOMContentLoaded", () => {
  // ページ読み込み時に保存されたキーを復元
  chrome.storage.sync.get(["googleApiKey", "pixabayApiKey"], (items) => {
    if (items.googleApiKey) {
      document.getElementById("googleApiKey").value = items.googleApiKey;
    }
    if (items.pixabayApiKey) {
      document.getElementById("pixabayApiKey").value = items.pixabayApiKey;
    }
  });

  // 保存ボタンクリック時
  document.getElementById("saveBtn").addEventListener("click", () => {
    const googleApiKey = document.getElementById("googleApiKey").value.trim();
    const pixabayApiKey = document.getElementById("pixabayApiKey").value.trim();

    chrome.storage.sync.set({ googleApiKey, pixabayApiKey }, () => {
      const status = document.getElementById("statusMsg");
      status.textContent = "設定を保存しました！";
      setTimeout(() => {
        status.textContent = "";
      }, 3000);
    });
  });
});
