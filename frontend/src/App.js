import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

function App() {
  const [productId, setProductId] = useState('');
  const [productName, setProductName] = useState('');
  const [products, setProducts] = useState([]);

  const addProduct = () => {
    if (!productId || !productName) return;
    const newProduct = { id: productId, name: productName };
    setProducts([...products, newProduct]);
    setProductId('');
    setProductName('');
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Kuzenler Ticaret - Tedarik Zinciri</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        />
        <input
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <button onClick={addProduct}>Ürün Ekle</button>
      </div>

      <h2>Ürün Listesi</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.id} - {p.name} <QRCodeCanvas value={p.id} size={64} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;