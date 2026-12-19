export type Row = Record<string, unknown>;

export async function query(sql: string, params: unknown[] = []): Promise<Row[]> {
  // Stand-in for a real database driver.
  void sql;
  void params;
  return [];
}
