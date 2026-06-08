chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "translateAndFetchImage") {
    handleRequest(request.text).then(sendResponse).catch(error => {
      sendResponse({ error: error.message });
    });
    return true; // 非同期レスポンスのためにtrueを返す
  }
});

async function handleRequest(text) {
  // 1. StorageからAPIキーを取得
  const keys = await chrome.storage.sync.get(["googleApiKey", "pixabayApiKey"]);
  
  if (!keys.googleApiKey || !keys.pixabayApiKey) {
    throw new Error("APIキーが設定されていません。オプションページから設定してください。");
  }

  // 2. Google翻訳APIで翻訳を取得
  const translateUrl = `https://translation.googleapis.com/language/translate/v2?key=${keys.googleApiKey}`;
  const translateRes = await fetch(translateUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      q: text,
      target: "ja"
    })
  });
  
  const translateData = await translateRes.json();
  if (translateData.error) {
    throw new Error("翻訳エラー: " + translateData.error.message);
  }
  const translatedText = translateData.data.translations[0].translatedText;

  // 3. Pixabay APIで画像を取得
  const pixabayUrl = `https://pixabay.com/api/?key=${keys.pixabayApiKey}&q=${encodeURIComponent(text)}&image_type=photo&per_page=3`;
  const imageRes = await fetch(pixabayUrl);
  const imageData = await imageRes.json();
  
  let imageUrl = null;
  if (imageData.hits && imageData.hits.length > 0) {
    imageUrl = imageData.hits[0].webformatURL;
  }

  return { translatedText, imageUrl };
}
