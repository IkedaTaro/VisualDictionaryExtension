document.getElementById("searchBtn").addEventListener("click", async () => {
  const word = document.getElementById("wordInput").value.trim();
  const resultArea = document.getElementById("resultArea");

  if (!word) {
    resultArea.innerHTML = "<p class='error'>単語を入力してください。</p>";
    return;
  }

  resultArea.innerHTML = "<p>検索中...</p>";

  try {
    const response = await chrome.runtime.sendMessage({ action: "translateAndFetchImage", text: word });
    
    if (response.error) {
      resultArea.innerHTML = `<p class='error'>${response.error}</p>`;
    } else {
      resultArea.innerHTML = `
        <div class="result-box">
          <p class="word">${word}</p>
          <p class="translated">${response.translatedText}</p>
          ${response.imageUrl ? `<img src="${response.imageUrl}" alt="${word}">` : '<p class="no-img">画像なし</p>'}
        </div>
      `;
    }
  } catch (err) {
    resultArea.innerHTML = "<p class='error'>通信エラーが発生しました。</p>";
  }
});
