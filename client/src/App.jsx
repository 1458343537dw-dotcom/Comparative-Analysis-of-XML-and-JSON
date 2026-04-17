import { useState } from 'react';

function App() {
  const [data, setData] = useState([]);
  const [loadTime, setLoadTime] = useState(null);
  const [format, setFormat] = useState('');

  // 获取 JSON 的函数
  const fetchJSON = async () => {
    setData([]); // 清空旧数据
    const startTime = performance.now(); // 开始计时

    try {
      const response = await fetch('http://localhost:3000/api/json');
      const jsonData = await response.json();
      
      const endTime = performance.now(); // 结束计时
      setLoadTime((endTime - startTime).toFixed(2)); // 保留2位小数
      setData(jsonData);
      setFormat('JSON');
    } catch (error) {
      alert("Error fetching JSON");
    }
  };

  // 获取 XML 的函数
  const fetchXML = async () => {
    setData([]); 
    const startTime = performance.now();

    try {
      const response = await fetch('http://localhost:3000/api/xml');
      const textData = await response.text(); // XML 是纯文本
      
      // 解析 XML (重点：这里代码比 JSON 复杂)
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(textData, "text/xml");
      
      // 把 XML 变成我们能用的数组 (为了显示在表格里)
      const items = xmlDoc.getElementsByTagName("product");
      const parsedData = [];
      for (let i = 0; i < items.length; i++) {
        parsedData.push({
          id: items[i].getElementsByTagName("id")[0].textContent,
          name: items[i].getElementsByTagName("name")[0].textContent,
          price: items[i].getElementsByTagName("price")[0].textContent
        });
      }

      const endTime = performance.now();
      setLoadTime((endTime - startTime).toFixed(2));
      setData(parsedData);
      setFormat('XML');
    } catch (error) {
      alert("Error fetching XML");
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>XML vs JSON Comparison</h1>
      
      {/* 按钮区域 */}
      <div style={{ marginBottom: '20px' }}>
        <button onClick={fetchJSON} style={{ padding: '10px 20px', marginRight: '10px', fontSize: '16px' }}>
          Fetch JSON Data
        </button>
        <button onClick={fetchXML} style={{ padding: '10px 20px', fontSize: '16px' }}>
          Fetch XML Data
        </button>
      </div>

      {/* 结果显示区域 */}
      {loadTime && (
        <div style={{ background: '#f0f0f0', padding: '10px', marginBottom: '20px' }}>
          <h3>Results:</h3>
          <p><strong>Format:</strong> {format}</p>
          <p><strong>Parsing Time:</strong> {loadTime} milliseconds</p>
          <p><strong>Total Items:</strong> {data.length}</p>
        </div>
      )}

      {/* 表格区域 */}
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;