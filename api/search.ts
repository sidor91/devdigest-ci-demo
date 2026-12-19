import { searchOrders } from '../service/search';

export async function handleSearchOrders(userId: string, url: URL) {
  const text = url.searchParams.get('q') ?? '';
  const orders = await searchOrders(userId, text);
  return { status: 200, body: orders };
}
