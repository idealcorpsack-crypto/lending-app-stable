// pages/api/users/[id]/transactions.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import clientPromise from '../../../../lib/mongodb';
import { ObjectId } from 'mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { id } = req.query;
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    // ใช้ $lookup (คล้าย JOIN ใน SQL) เพื่อดึงข้อมูล Asset เข้ามาด้วย
    const transactions = await db.collection('transactions').aggregate([
      { $match: { user_id: new ObjectId(id as string) } },
      { $sort: { borrow_date: -1 } },
      {
        $lookup: {
          from: 'assets',
          localField: 'asset_id',
          foreignField: '_id',
          as: 'assetDetails'
        }
      },
      { $unwind: '$assetDetails' } // แปลง array ที่ได้จาก lookup เป็น object
    ]).toArray();

    res.status(200).json(transactions);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Unable to fetch user transactions' });
  }
}