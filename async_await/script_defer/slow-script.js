// 模擬一支「下載/執行很久」的阻塞腳本。
console.log("slow-script.js 開始阻塞主緒");
const start = performance.now();
const blockForMs = 9000;

// 忙碌迴圈：會卡住 UI thread，觀察 defer 對渲染的影響。
while (performance.now() - start < blockForMs) {
  // no-op
}

console.log(`slow-script.js 完成，耗時約 ${Math.round(performance.now() - start)}ms`);
