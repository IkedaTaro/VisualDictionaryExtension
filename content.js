let tooltip = null;

document.addEventListener("mouseup", async (e) => {
  const selection = window.getSelection().toString().trim();

  // ツールチップの外部をクリックした場合は非表示にする
  if (tooltip && !tooltip.contains(e.target)) {
    tooltip.remove();
    tooltip = null;
  }

  // テキストが選択されていて、英字が含まれている場合のみ処理
  if (selection.length > 0 && /^[a-zA-Z\s]+$/.test(selection)) {
    // ツールチップが既にあれば削除
    if (tooltip) {
      tooltip.remove();
    }

    // ツールチップを作成 (「検索中...」表示)
    tooltip = document.createElement("div");
    tooltip.className = "visual-dictionary-tooltip";
    tooltip.style.left = `${e.pageX + 10}px`;
    tooltip.style.top = `${e.pageY + 10}px`;
    tooltip.innerHTML = "<p>検索中...</p>";
    document.body.appendChild(tooltip);

    try {
      // バックグラウンドにリクエスト送信
      const response = await chrome.runtime.sendMessage({ action: "translateAndFetchImage", text: selection });
      
      if (response.error) {
        tooltip.innerHTML = `<p class="error-msg">${response.error}</p>`;
      } else {
        // 結果を表示
        tooltip.innerHTML = `
          <div class="vd-header">
            <strong>${selection}</strong>
            <span>${response.translatedText}</span>
          </div>
          ${response.imageUrl ? `<img src="${response.imageUrl}" alt="${selection}" class="vd-image" />` : '<p class="no-img">画像が見つかりませんでした</p>'}
        `;
      }
    } catch (err) {
      tooltip.innerHTML = `<p class="error-msg">通信エラーが発生しました</p>`;
    }
  }
});
