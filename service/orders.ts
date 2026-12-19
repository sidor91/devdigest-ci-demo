import { query, type Row } from '../db/client';

export async function getOrder(userId: string, orderId: string): Promise<Row | undefined> {
  const rows = await query('select * from orders where id = $1 and user_id = $2', [orderId, userId]);
  return rows[0];
}
