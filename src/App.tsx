import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useInventory } from './hooks/useInventory';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';

function App() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory();

  return (
    <BrowserRouter>
      <nav className="bg-blue-600 text-white px-6 py-4 flex gap-6">
        <Link to="/" className="font-bold hover:underline">Dashboard</Link>
        <Link to="/products" className="font-bold hover:underline">จัดการสินค้า</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard products={products} />} />
        <Route
          path="/products"
          element={
            <Products
              products={products}
              addProduct={addProduct}
              updateQuantity={updateQuantity}
              deleteProduct={deleteProduct}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;