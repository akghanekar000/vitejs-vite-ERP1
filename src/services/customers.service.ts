export async function getCustomers() {
  const res = await fetch('/api/customers');
  return res.json();
}

export async function addCustomer(customer: any) {
  const res = await fetch('/api/customers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(customer),
  });
  return res.json();
}
