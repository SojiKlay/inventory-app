import type { Product } from '../types';

interface Props {
  products: Product[];
}

function Dashboard({ products }: Props) {
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const outOfStock = products.filter(p => p.quantity === 0).length;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-100 rounded-xl p-4 text-center">
          <p className="text-gray-500">สินค้าทั้งหมด</p>
          <p className="text-3xl font-bold text-blue-600">{totalProducts} ชนิด</p>
        </div>

        <div className="bg-green-100 rounded-xl p-4 text-center">
          <p className="text-gray-500">มูลค่ารวม</p>
          <p className="text-3xl font-bold text-green-600">
            ฿{totalValue.toLocaleString()}
          </p>
        </div>

        <div className="bg-red-100 rounded-xl p-4 text-center">
          <p className="text-gray-500">สินค้าหมด</p>
          <p className="text-3xl font-bold text-red-600">{outOfStock} รายการ</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;