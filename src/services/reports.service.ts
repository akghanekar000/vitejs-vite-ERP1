export async function getSalesReport() {
  const res = await fetch('/api/reports/sales');
  return res.json();
}
