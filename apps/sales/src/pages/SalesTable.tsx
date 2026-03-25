import { useState, useMemo } from 'react';
import { Badge }  from 'components/Badge';
import { Button } from 'components/Button';
import { Input }  from 'components/Input';
import { Card }   from 'components/Card';
import { MOCK_SALES } from '../data/mockData';
import type { Sale, SaleStatus } from '../types';
import '../styles/sales.css';

const STATUS_BADGE: Record<SaleStatus, 'success' | 'warning' | 'danger' | 'default'> = {
  completed: 'success',
  pending:   'warning',
  cancelled: 'danger',
  refunded:  'default',
};

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
}

export default function SalesTable() {
  const [search, setSearch] = useState('');
  const [page, setPage]     = useState(1);
  const PER_PAGE = 8;

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return !q
      ? MOCK_SALES
      : MOCK_SALES.filter(s =>
          s.customer.toLowerCase().includes(q) ||
          s.product.toLowerCase().includes(q)  ||
          s.id.toLowerCase().includes(q)
        );
  }, [search]);

  const pageCount = Math.ceil(filtered.length / PER_PAGE);
  const paged     = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="sales">
      <Card
        title="Sales Table"
        subtitle="Standalone paginated table — uses Button, Badge, Input, Card"
      >
        <div style={{ marginBottom: '1rem' }}>
          <Input
            placeholder="Search orders…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>

        <div className="sales__table-wrapper">
          <table className="sales__table">
            <thead>
              <tr>
                <th>Order</th><th>Customer</th><th>Product</th>
                <th>Amount</th><th>Status</th><th>Date</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((s: Sale) => (
                <tr key={s.id} className="sales__row">
                  <td><code className="sales__id">{s.id}</code></td>
                  <td className="sales__customer">{s.customer}</td>
                  <td>{s.product}</td>
                  <td className="sales__amount">{fmt(s.amount)}</td>
                  <td>
                    <Badge variant={STATUS_BADGE[s.status]} dot>
                      {s.status.charAt(0).toUpperCase() + s.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="sales__date">{s.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="sales__pagination">
          <Button size="sm" variant="ghost" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
            ← Prev
          </Button>
          <span className="sales__page-info">Page {page} of {pageCount}</span>
          <Button size="sm" variant="ghost" disabled={page === pageCount} onClick={() => setPage(p => p + 1)}>
            Next →
          </Button>
        </div>
      </Card>
    </div>
  );
}
