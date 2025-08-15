import React, { useMemo, useState } from 'react';
import Table from '@components/Table';
import Button from '@components/Button';
import Input from '@components/Input';
import { Link } from 'react-router-dom';
import { listProducts, removeProduct } from '@services/products.service';

export default function ProductList() {
  const [q, setQ] = useState('');
  const [tick, setTick] = useState(0);
  const products = useMemo(() => listProducts(), [tick]);
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <div className="toolbar">
        <h2>Products</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          <Input
            placeholder="Search..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <Link to="/products/new" className="btn primary">
            Add Product
          </Link>
        </div>
      </div>
      <Table
        headers={['Name', 'Price', 'Stock', 'Actions']}
        rows={filtered.map((p) => [
          p.name,
          p.price.toFixed(2),
          p.stock ?? '-',
          <div key={p.id} className="row">
            <Button
              variant="danger"
              onClick={() => {
                removeProduct(p.id);
                setTick((x) => x + 1);
              }}
            >
              Delete
            </Button>
          </div>,
        ])}
      />
    </div>
  );
}
