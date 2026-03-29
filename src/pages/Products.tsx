import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  products: Product[];
  addProduct: (name: string, price: number, quantity: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  deleteProduct: (id: number) => void;
}

function Products({ products, addProduct, updateQuantity, deleteProduct }: Props) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    if (!name || !price || !quantity) return;
    addProduct(name, parseFloat(price), parseInt(quantity));
    setName('');
    setPrice('');
    setQuantity('');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">จัดการสินค้า</h1>

      <div className="bg-white border rounded-xl p-4 mb-4 flex gap-3 flex-wrap">
        <input
          className="border rounded px-3 py-2 flex-1"
          placeholder="ชื่อสินค้า"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="border rounded px-3 py-2 w-32"
          placeholder="ราคา"
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
        <input
          className="border rounded px-3 py-2 w-32"
          placeholder="จำนวน"
          type="number"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          เพิ่มสินค้า
        </button>
      </div>

      <input
        className="border rounded px-3 py-2 w-full mb-4"
        placeholder="🔍 ค้นหาสินค้า..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="flex flex-col gap-3">
        {filteredProducts.map(product => (
          <div
            key={product.id}
            className={`flex items-center justify-between p-4 rounded-xl border ${
              product.quantity === 0 ? 'bg-red-50 border-red-300' : 'bg-white'
            }`}
          >
            <div>
              <p className="font-semibold">{product.name}</p>
              <p className="text-gray-500 text-sm">฿{product.price.toLocaleString()}</p>
              {product.quantity === 0 && (
                <span className="text-red-500 text-xs font-bold">สินค้าหมด</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(product.id, -1)}
                className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 font-bold"
              >
                −
              </button>
              <span className="w-8 text-center font-bold">{product.quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, 1)}
                className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 font-bold"
              >
                +
              </button>
              <button
                onClick={() => deleteProduct(product.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 ml-2"
              >
                ลบ
              </button>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-400 py-10">ไม่พบสินค้า</p>
        )}
      </div>
    </div>
  );
}

export default Products;