async function getTodos(id = 1) {
  try {
    const res = await fetch(`/todos/${id}`);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.error("抓取待辦失敗：", err.message);
    return { error: true, message: err.message };
  } finally {
    console.log("getTodos() 完成執行");
  }
}

(async () => {
  const todo = await getTodos(1);
  console.log("取得結果：", todo);
})();
