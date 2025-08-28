// pages/profile.tsx
import { useState, useEffect } from 'react';
import { format } from 'date-fns';

interface Transaction {
  _id: string;
  borrow_date: string;
  due_date: string;
  return_date: string | null;
  status: 'Borrowed' | 'Returned' | 'Overdue';
  assetDetails: {
    name: string;
    asset_id: string;
  }
}

export default function ProfilePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // หมายเหตุ: เหมือนเดิม, userId ควรมาจากระบบ Login
  const mockUserId = "671e2c83e20e6a8e847c6a9b"; // ID ของ "สมชาย"

  useEffect(() => {
    if (mockUserId) {
      async function fetchTransactions() {
        try {
          const response = await fetch(`/api/users/${mockUserId}/transactions`);
          const data = await response.json();
          setTransactions(data);
        } catch (error) {
          console.error("Failed to fetch transactions:", error);
        } finally {
          setLoading(false);
        }
      }
      fetchTransactions();
    }
  }, [mockUserId]);
  
  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-cyan-400">ประวัติการยืมของฉัน</h1>
        <p className="text-gray-400">รายการอุปกรณ์ที่คุณเคยยืม</p>
      </header>
      
      {loading ? (
        <p>Loading history...</p>
      ) : (
        <div className="bg-gray-800 border border-gray-700 rounded-lg">
          <table className="w-full text-left">
            <thead className="border-b border-gray-700">
              <tr>
                <th className="p-4">อุปกรณ์</th>
                <th className="p-4">วันที่ยืม</th>
                <th className="p-4">กำหนดคืน</th>
                <th className="p-4">สถานะ</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx._id} className="border-b border-gray-700 last:border-b-0">
                  <td className="p-4">
                    <div className="font-bold">{tx.assetDetails.name}</div>
                    <div className="text-xs text-gray-500">{tx.assetDetails.asset_id}</div>
                  </td>
                  <td className="p-4">{format(new Date(tx.borrow_date), 'dd MMM yyyy')}</td>
                  <td className="p-4">{format(new Date(tx.due_date), 'dd MMM yyyy')}</td>
                  <td className="p-4">
                     <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                      tx.status === 'Borrowed' 
                      ? 'bg-yellow-500/20 text-yellow-400' 
                      : 'bg-green-500/20 text-green-400'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}