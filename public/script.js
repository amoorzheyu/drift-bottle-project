// 放瓶子功能
document.getElementById('putBottleBtn').addEventListener('click', async () => {
  const content = document.getElementById('bottleContent').value;
  const user = document.getElementById('userName').value;

  if (content && user) {
    // 发送请求到后端，放置漂流瓶
    try {
      const response = await fetch('/api/bottle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content, user }),
      });
      const data = await response.json();
      alert(data.message);
    } catch (err) {
      alert('放瓶子失败');
    }
  } else {
    alert('请输入内容和名字');
  }
});

// 获取随机漂流瓶功能
document.getElementById('fetchBottlesBtn').addEventListener('click', async () => {
  try {
    const response = await fetch('/api/bottles');
    const bottle = await response.json();

    if(bottle.message=="没有漂流瓶") {
      alert(bottle.message);
      return;
    }
    
    const bottleItemsContainer = document.getElementById('bottleItems');
    bottleItemsContainer.innerHTML = '';  // 清空当前瓶子显示

    const bottleItem = document.createElement('div');
    bottleItem.className = 'bottle-item';
    bottleItem.innerHTML = `<strong>${bottle.user}</strong>: ${bottle.content}`;
    bottleItemsContainer.appendChild(bottleItem);
  } catch (err) {
    alert('捞瓶子失败');
  }
});
