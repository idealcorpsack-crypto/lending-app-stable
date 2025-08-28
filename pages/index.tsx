// pages/index.tsx
import { useState, useEffect } from 'react';
import Link from 'next/link';

// สร้าง Type เพื่อความปลอดภัยของข้อมูล
interface Asset {
  _id: string;
  asset_id: string;
  name: string;
  category: string;
  status: 'Available' | 'Borrowed';
}

export default function HomePage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAssets() {
      try {
        const response = await fetch('/api/assets');
        const data = await response.json();
        setAssets(data);
      } catch (error) {
        console.error("Failed to fetch assets:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAssets();
  }, []);

  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-cyan-400">ระบบยืม-คืนอุปกรณ์</h1>
        <p className="text-gray-400">เลือกอุปกรณ์ที่ต้องการยืมจากรายการด้านล่าง</p>
      </header>
      
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assets.map((asset) => (
            <Link href={`/asset/${asset._id}`} key={asset._id}>
              <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-all duration-300 cursor-pointer border border-gray-700 hover:border-cyan-500">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-semibold text-cyan-400">{asset.category}</p>
                    <h2 className="text-xl font-bold mt-1">{asset.name}</h2>
                    <p className="text-sm text-gray-500">{asset.asset_id}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                      asset.status === 'Available' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {asset.status}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}