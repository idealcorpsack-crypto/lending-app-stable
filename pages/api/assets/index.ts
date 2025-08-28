// pages/api/assets/index.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import clientPromise from '../../../lib/mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const assets = await db
      .collection('assets')
      .find({})
      .sort({ name: 1 })
      .toArray();

    res.status(200).json(assets);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Unable to fetch assets' });
  }
}