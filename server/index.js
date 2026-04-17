const express = require('express');
const cors = require('cors');
const xml2js = require('xml2js');

const app = express();
app.use(cors()); // 允许前端访问

// 1. 造数据：生成 100 条假产品数据 (不用数据库)
const products = [];
for (let i = 1; i <= 100; i++) {
    products.push({
        id: i,
        name: `Product Item ${i}`,
        description: `This is a description for product ${i}. It creates some payload size.`,
        price: (Math.random() * 100).toFixed(2),
        category: i % 2 === 0 ? "Electronics" : "Books"
    });
}

// 2. JSON 接口
app.get('/api/json', (req, res) => {
    // 这里的 console.log 是为了证明服务器收到了请求
    console.log('JSON Request Received'); 
    res.json(products);
});

// 3. XML 接口
app.get('/api/xml', (req, res) => {
    console.log('XML Request Received');
    
    // 把数据转换成 XML
    const builder = new xml2js.Builder({ rootName: 'catalog' });
    const xml = builder.buildObject({ product: products });

    res.set('Content-Type', 'application/xml'); // 告诉浏览器这是 XML
    res.send(xml);
});

// 启动服务器
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});