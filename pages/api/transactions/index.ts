// pages/api/transactions/index.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import clientPromise from '../../../lib/mongodb';
import { ObjectId } from 'mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { userId, assetId } = req.body;
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    // 1. สร้าง Transaction ใหม่
    const newTransaction = {
      user_id: new ObjectId(userId),
      asset_id: new ObjectId(assetId),
      borrow_date: new Date(),
      due_date: new Date(new Date().setDate(new Date().getDate() + 7)), // กำหนดคืน +7 วัน
      return_date: null,
      status: 'Borrowed',
    };
    await db.collection('transactions').insertOne(newTransaction);

    // 2. อัปเดตสถานะ Asset
    await db.collection('assets').updateOne(
      { _id: new ObjectId(assetId) },
      { $set: { status: 'Borrowed' } }
    );

    res.status(201).json({ message: 'Borrowing successful!' });

  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
}