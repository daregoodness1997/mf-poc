import { useState } from 'react';
import { Button }  from '../components/Button';
import { Card }    from '../components/Card';
import { Input }   from '../components/Input';
import { Modal }   from '../components/Modal';
import { Badge }   from '../components/Badge';
import { Spinner } from '../components/Spinner';
import '../styles/components.css';
import './ComponentsDemo.css';

export default function ComponentsDemo() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading]     = useState(false);

  function simulateLoad() {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }

  return (
    <div className="demo">
      <h1 className="demo__heading">Component Library</h1>
      <p className="demo__sub">React micro-frontend · shared UI components</p>

      {/* Buttons */}
      <Card title="Buttons" subtitle="All variants and sizes">
        <div className="demo__row">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button loading={loading} onClick={simulateLoad}>
            {loading ? '' : 'Click to load'}
          </Button>
        </div>
        <div className="demo__row" style={{ marginTop: '0.75rem' }}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Card>

      {/* Inputs */}
      <Card title="Inputs" subtitle="Text fields with labels and validation">
        <div className="demo__grid">
          <Input label="Email"    type="email" placeholder="you@example.com" />
          <Input label="Password" type="password" placeholder="••••••••" />
          <Input label="With error" error="This field is required" placeholder="Enter value" />
          <Input label="With helper" helperText="Must be at least 6 characters" placeholder="Username" />
        </div>
      </Card>

      {/* Badges */}
      <Card title="Badges">
        <div className="demo__row">
          <Badge>Default</Badge>
          <Badge variant="success" dot>Success</Badge>
          <Badge variant="warning" dot>Warning</Badge>
          <Badge variant="danger"  dot>Danger</Badge>
          <Badge variant="info">Info</Badge>
        </div>
      </Card>

      {/* Spinners */}
      <Card title="Spinners">
        <div className="demo__row" style={{ alignItems: 'center' }}>
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
          <Spinner size="md" color="#8b5cf6" />
        </div>
      </Card>

      {/* Modal */}
      <Card title="Modal" subtitle="Accessible dialog with focus trap">
        <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Example Modal"
          footer={
            <>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button onClick={() => setModalOpen(false)}>Confirm</Button>
            </>
          }
        >
          <p style={{ margin: 0, color: '#64748b' }}>
            This modal is rendered via React Portal and closes on Escape or clicking
            the backdrop.
          </p>
        </Modal>
      </Card>
    </div>
  );
}
