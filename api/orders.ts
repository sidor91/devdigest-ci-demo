import { getOrder } from '../service/orders';

export async function handleGetOrder(userId: string, orderId: string) {
  const order = await getOrder(userId, orderId);
  return order ? { status: 200, body: order } : { status: 404, body: null };
}
