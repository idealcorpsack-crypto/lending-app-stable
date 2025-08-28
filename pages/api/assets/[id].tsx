// pages/asset/[id].tsx
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface AssetDetail {
  _id: string;
  asset_id: string;
  name: string;
  category: string;
  serial_number: string;
  description: string;
  status: 'Available' | 'Borrowed';
}

export default function AssetDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [asset, setAsset] = useState<AssetDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [borrowing, setBorrowing] = useState(false);

  useEffect(() => {
    if (id) {
      async function fetchAsset() {
        try {
          const response = await fetch(`/api/assets/${id}`);
          if (response.ok) {
            const data = await response.json();
            setAsset(data);
          }
        } catch (error) {
          console.error("Failed to fetch asset details:", error);
        } finally {
          setLoading(false);
        }
      }
      fetchAsset();
    }
  }, [id]);

  const handleBorrow = async () => {
    if (!asset) return;
    setBorrowing(true);
    try {
      // หมายเหตุ: ในระบบจริง userId ควรมาจากระบบ Login
      // ในตัวอย่างนี้ เราจะ Hardcode ไปก่อน
      const mockUserId = "671e2c83e20e6a8e847c6a9b"; // ID ของ "สมชาย" จาก DB ตัวอย่าง

      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: mockUserId, assetId: asset._id }),
      });

      if (response.ok) {
        alert('ยืมอุปกรณ์สำเร็จ!');
        router.push('/'); // กลับไปหน้าหลัก
      } else {
        const errorData = await response.json();
        alert(`เกิดข้อผิดพลาด: ${errorData.message}`);
      }
    } catch (error) {
      console.error("Failed to borrow:", error);
      alert('เกิดข้อผิดพลาดในการเชื่อมต่อ');
    } finally {
      setBorrowing(false);
    }
  };

  if (loading) return <div className="bg-gray-900 min-h-screen text-white p-8">Loading...</div>;
  if (!asset) return <div className="bg-gray-900 min-h-screen text-white p-8">Asset not found.</div>;

  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      <Link href="/" className="text-cyan-400 hover:text-cyan-300 mb-8 inline-block">
        &larr; กลับหน้าหลัก
      </Link>
      
      <div className="bg-gray-800 rounded-lg p-8 max-w-2xl mx-auto border border-gray-700">
        <p className="text-sm font-semibold text-cyan-400">{asset.category}</p>
        <h1 className="text-3xl font-bold mt-2">{asset.name}</h1>
        <div className="mt-4 space-y-2 text-gray-300">
          <p><strong>Asset ID:</strong> {asset.asset_id}</p>
          <p><strong>Serial Number:</strong> {asset.serial_number}</p>
          <p><strong>Description:</strong> {asset.description}</p>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-6">
          <h3 className="text-lg font-bold">สถานะ:</h3>
          <p className={`mt-2 text-xl font-bold ${
            asset.status === 'Available' ? 'text-green-400' : 'text-yellow-400'
          }`}>
            {asset.status}
          </p>
          {asset.status === 'Available' ? (
            <button 
              onClick={handleBorrow}
              disabled={borrowing}
              className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed">
              {borrowing ? 'กำลังดำเนินการ...' : 'ยืนยันการยืม'}
            </button>
          ) : (
            <p className="mt-4 text-gray-400">อุปกรณ์ชิ้นนี้ถูกยืมไปแล้ว</p>
          )}
        </div>
      </div>
    </div>
  );
}