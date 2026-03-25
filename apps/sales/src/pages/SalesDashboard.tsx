import { useState, useMemo } from 'react';

// Shared components — consumed from the components micro-frontend via Module Federation
import { Button }  from 'components/Button';
import { Card }    from 'components/Card';
import { Input }   from 'components/Input';
import { Modal }   from 'components/Modal';
import { Badge }   from 'components/Badge';
import { Spinner } from 'components/Spinner';

import { MOCK_SALES, PRODUCTS, REGIONS } from '../data/mockData';
import type { Sale, SaleStatus, NewSaleFormData } from '../types';
import '../styles/sales.css';

const STATUS_BADGE: Record<SaleStatus, 'success' | 'warning' | 'danger' | 'default'> = {
  completed: 'success',
  pending:   'warning',
  cancelled: 'danger',
  refunded:  'default',
};

const ALL_STATUSES = ['all', 'completed', 'pending', 'cancelled', 'refunded'] as const;

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
}

export default function SalesDashboard() {
  const [sales, setSales]           = useState<Sale[]>(MOCK_SALES);
  const [search, setSearch]         = useState('');
  const [statusFilter, setFilter]   = useState<SaleStatus | 'all'>('all');
  const [modalOpen, setModalOpen]   = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm]             = useState<Partial<NewSaleFormData>>({});

  /* ── Derived summary ────────────────────────────────────────────────── */
  const summary = useMemo(() => {
    const completed = sales.filter(s => s.status === 'completed');
    const totalRevenue  = completed.reduce((sum, s) => sum + s.amount, 0);
    const pendingCount  = sales.filter(s => s.status === 'pending').length;
    const regionCounts  = sales.reduce<Record<string, number>>((acc, s) => {
      acc[s.region] = (acc[s.region] ?? 0) + 1;
      return acc;
    }, {});
    const topRegion = Object.entries(regionCounts).sort(([, a], [, b]) => b - a)[0]?.[0] ?? '—';
    return { totalRevenue, totalOrders: sales.length, pendingCount, topRegion };
  }, [sales]);

  /* ── Filtered list ──────────────────────────────────────────────────── */
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return sales.filter(s => {
      const matchSearch = !q || s.customer.toLowerCase().includes(q)
        || s.product.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'all' || s.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [sales, search, statusFilter]);

  /* ── Create sale ────────────────────────────────────────────────────── */
  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await new Promise<void>(r => setTimeout(r, 700));
    const newSale: Sale = {
      id:       `ORD-${String(sales.length + 1).padStart(3, '0')}`,
      customer: form.customer ?? '',
      product:  form.product  ?? 'Starter',
      amount:   Math.abs(Number(form.amount)) || 0,
      status:   (form.status as SaleStatus)   ?? 'pending',
      date:     new Date().toISOString().slice(0, 10),
      region:   form.region ?? 'North America',
    };
    setSales(prev => [newSale, ...prev]);
    setForm({});
    setModalOpen(false);
    setSubmitting(false);
  }

  function field(key: keyof NewSaleFormData) {
    return {
      value:    (form[key] ?? '') as string,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm(p => ({ ...p, [key]: e.target.value })),
    };
  }

  return (
    <div className="sales">
      {/* Header */}
      <div className="sales__header">
        <div>
          <h1 className="sales__title">Sales</h1>
          <p className="sales__sub">React micro-frontend · powered by shared component library</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>＋ New Sale</Button>
      </div>

      {/* Summary cards — uses Card + Badge */}
      <div className="sales__summary">
        <Card>
          <div className="sales__stat">
            <span className="sales__stat-label">Total Revenue</span>
            <span className="sales__stat-value">{fmt(summary.totalRevenue)}</span>
            <Badge variant="success" dot>Completed orders</Badge>
          </div>
        </Card>
        <Card>
          <div className="sales__stat">
            <span className="sales__stat-label">Total Orders</span>
            <span className="sales__stat-value">{summary.totalOrders}</span>
            <Badge variant="info">{filtered.length} shown</Badge>
          </div>
        </Card>
        <Card>
          <div className="sales__stat">
            <span className="sales__stat-label">Pending Orders</span>
            <span className="sales__stat-value">{summary.pendingCount}</span>
            <Badge variant="warning" dot>Needs attention</Badge>
          </div>
        </Card>
        <Card>
          <div className="sales__stat">
            <span className="sales__stat-label">Top Region</span>
            <span className="sales__stat-value sales__stat-value--sm">{summary.topRegion}</span>
            <Badge variant="default">By volume</Badge>
          </div>
        </Card>
      </div>

      {/* Controls row — uses Input + Button */}
      <Card>
        <div className="sales__controls">
          <div className="sales__search">
            <Input
              placeholder="Search by customer, product or order ID…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              rightIcon={
                search
                  ? <button className="sales__clear-btn" onClick={() => setSearch('')} type="button">✕</button>
                  : null
              }
            />
          </div>
          <div className="sales__filters">
            {ALL_STATUSES.map(s => (
              <Button
                key={s}
                size="sm"
                variant={statusFilter === s ? 'primary' : 'ghost'}
                onClick={() => setFilter(s)}
              >
                {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Orders table — uses Card + Badge */}
      <Card title={`Orders (${filtered.length})`} subtitle="All sales orders across regions">
        <div className="sales__table-wrapper">
          <table className="sales__table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Region</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="sales__empty">No orders match your filters</td>
                </tr>
              ) : (
                filtered.map(sale => (
                  <tr key={sale.id} className="sales__row">
                    <td><code className="sales__id">{sale.id}</code></td>
                    <td className="sales__customer">{sale.customer}</td>
                    <td>{sale.product}</td>
                    <td className="sales__amount">{fmt(sale.amount)}</td>
                    <td>
                      <Badge variant={STATUS_BADGE[sale.status]} dot>
                        {sale.status.charAt(0).toUpperCase() + sale.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="sales__date">{sale.date}</td>
                    <td>{sale.region}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* New Sale Modal — uses Modal + Input + Button + Spinner */}
      <Modal
        open={modalOpen}
        onClose={() => !submitting && setModalOpen(false)}
        title="Create New Sale"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button form="create-sale-form" type="submit" loading={submitting}>
              {submitting ? '' : 'Create Sale'}
            </Button>
          </>
        }
      >
        {submitting ? (
          <div className="sales__spinner-wrap">
            <Spinner size="lg" />
            <p className="sales__spinner-label">Creating sale…</p>
          </div>
        ) : (
          <form id="create-sale-form" className="sales__form" onSubmit={handleCreate}>
            <Input
              label="Customer Name"
              placeholder="e.g. Acme Corp"
              required
              {...field('customer')}
            />
            <div className="sales__form-row">
              <div className="sales__form-group">
                <label className="sales__form-label">Product</label>
                <select className="sales__select" required {...field('product')}>
                  <option value="">— select —</option>
                  {PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <Input
                label="Amount ($)"
                type="number"
                placeholder="0"
                required
                min="0"
                {...field('amount')}
              />
            </div>
            <div className="sales__form-row">
              <div className="sales__form-group">
                <label className="sales__form-label">Region</label>
                <select className="sales__select" required {...field('region')}>
                  <option value="">— select —</option>
                  {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="sales__form-group">
                <label className="sales__form-label">Status</label>
                <select className="sales__select" {...field('status')}>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
