const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs'); // 导入 fs 模块
const cors = require('cors'); // 导入 CORS 中间件

const app = express();

// 启用 CORS
app.use(cors());

// 使用 body-parser 中间件解析请求体
app.use(bodyParser.json());

// 读取 bottles.json 文件的内容
function readBottles() {
  try {
    const data = fs.readFileSync('bottles.json', 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return []; // 如果文件不存在或读取出错，返回一个空数组
  }
}

// 将新的漂流瓶内容写入到 bottles.json 文件中
function writeBottles(bottles) {
  try {
    fs.writeFileSync('bottles.json', JSON.stringify(bottles, null, 2), 'utf8');
  } catch (err) {
    console.error('写入文件失败:', err);
  }
}

// 公开 'public' 文件夹作为静态资源
app.use(express.static('public'));

// 放瓶子的接口
app.post('/api/bottle', (req, res) => {
  const { content, user } = req.body;
  if (content && user) {
    const bottles = readBottles(); // 读取当前的漂流瓶内容
    bottles.push({ content, user, date: new Date() }); // 添加新瓶子
    writeBottles(bottles); // 保存新的漂流瓶内容到文件
    res.status(201).send({ message: '瓶子已放入成功！' });
  } else {
    res.status(400).send({ message: '内容和名字不能为空！' });
  }
});

// 获取随机一个漂流瓶的接口
app.get('/api/bottles', (req, res) => {
  const bottles = readBottles(); // 从文件读取漂流瓶数据
  if (bottles.length > 0) {
    const randomIndex = Math.floor(Math.random() * bottles.length); // 随机选取一个瓶子
    const bottle = bottles[randomIndex];
    
    // 从数组中删除该瓶子
    bottles.splice(randomIndex, 1);

    // 保存更新后的瓶子列表
    writeBottles(bottles);

    res.status(200).json(bottle); // 返回捞到的瓶子
  } else {
    res.status(404).send({ message: '没有漂流瓶' });
  }
});

// 启动服务器
app.listen(3000, () => {
  console.log('服务器已启动，监听端口 3000');
});
