import MountWrapper from '../components/MountWrapper';

const loadMount = () => import('ngComponents/mount');

export default function NgComponentsPage() {
  return <MountWrapper loadMount={loadMount} />;
}
