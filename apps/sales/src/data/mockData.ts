import type { Sale } from '../types';

export const MOCK_SALES: Sale[] = [
  { id: 'ORD-001', customer: 'Acme Corp',         product: 'Enterprise Plan', amount: 12000, status: 'completed', date: '2026-03-20', region: 'North America' },
  { id: 'ORD-002', customer: 'TechStart Inc',      product: 'Pro Plan',        amount: 2499,  status: 'completed', date: '2026-03-19', region: 'Europe' },
  { id: 'ORD-003', customer: 'Bird Media',         product: 'Starter',         amount: 499,   status: 'pending',   date: '2026-03-18', region: 'Asia Pacific' },
  { id: 'ORD-004', customer: 'Nexus Labs',         product: 'Enterprise Plan', amount: 8500,  status: 'completed', date: '2026-03-17', region: 'North America' },
  { id: 'ORD-005', customer: 'CloudBase Ltd',      product: 'Pro Plan',        amount: 2499,  status: 'cancelled', date: '2026-03-16', region: 'Europe' },
  { id: 'ORD-006', customer: 'Pixel Works',        product: 'Starter',         amount: 499,   status: 'completed', date: '2026-03-15', region: 'South America' },
  { id: 'ORD-007', customer: 'DataSync Co',        product: 'Enterprise Plan', amount: 15000, status: 'pending',   date: '2026-03-14', region: 'North America' },
  { id: 'ORD-008', customer: 'Forge Systems',      product: 'Pro Plan',        amount: 2499,  status: 'completed', date: '2026-03-13', region: 'Asia Pacific' },
  { id: 'ORD-009', customer: 'Bright Dynamics',    product: 'Starter',         amount: 499,   status: 'refunded',  date: '2026-03-12', region: 'Europe' },
  { id: 'ORD-010', customer: 'Peak Analytics',     product: 'Enterprise Plan', amount: 10000, status: 'completed', date: '2026-03-11', region: 'North America' },
  { id: 'ORD-011', customer: 'Nova Retail',        product: 'Pro Plan',        amount: 2499,  status: 'completed', date: '2026-03-10', region: 'South America' },
  { id: 'ORD-012', customer: 'Swift Code Ltd',     product: 'Starter',         amount: 499,   status: 'pending',   date: '2026-03-09', region: 'Europe' },
  { id: 'ORD-013', customer: 'Iron Bridge Labs',   product: 'Enterprise Plan', amount: 18000, status: 'completed', date: '2026-03-08', region: 'North America' },
  { id: 'ORD-014', customer: 'Canvas Media',       product: 'Pro Plan',        amount: 2499,  status: 'completed', date: '2026-03-07', region: 'Asia Pacific' },
  { id: 'ORD-015', customer: 'Apex Consulting',    product: 'Enterprise Plan', amount: 9500,  status: 'cancelled', date: '2026-03-06', region: 'Europe' },
];

export const PRODUCTS = ['Starter', 'Pro Plan', 'Enterprise Plan'];
export const REGIONS  = ['North America', 'Europe', 'Asia Pacific', 'South America', 'Africa'];
