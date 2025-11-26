function wait2sec() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("完成！"), 2000);
  });
}

async function test() {
  console.log("開始");
  const result = await wait2sec();
  console.log(result);
  console.log("結束");
}

test();