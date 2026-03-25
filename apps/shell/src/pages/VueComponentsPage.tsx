import MountWrapper from '../components/MountWrapper';

// Defined outside the component to keep a stable reference (prevents re-mount on render)
const loadMount = () => import('vueComponents/mount');

export default function VueComponentsPage() {
  return <MountWrapper loadMount={loadMount} />;
}
