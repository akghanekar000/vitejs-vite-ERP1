export async function getInvoices() {
  const res = await fetch('/api/invoices');
  return res.json();
}

export async function createInvoice(invoice: any) {
  const res = await fetch('/api/invoices', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoice),
  });
  return res.json();
}
