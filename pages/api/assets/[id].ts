// pages/api/assets/[id].ts
import type { NextApiRequest, NextApiResponse } from 'next';
import clientPromise from '../../../lib/mongodb';
import { ObjectId } from 'mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { id } = req.query;
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const asset = await db.collection('assets').findOne({ _id: new ObjectId(id as string) });

    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    res.status(200).json(asset);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Unable to fetch asset details' });
  }
}