import { query, type Row } from '../db/client';

/** Finds a user's orders whose note contains the search text. */
export async function searchOrders(userId: string, text: string): Promise<Row[]> {
  return query(`select * from orders where user_id = '${userId}' and note like '%${text}%'`);
}
