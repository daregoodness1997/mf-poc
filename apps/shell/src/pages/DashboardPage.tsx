import MountWrapper from '../components/MountWrapper';

// Wraps mount + unmount so MountWrapper receives a single mount function
// that returns its own cleanup — avoiding direct React.lazy of a Vue component.
const loadMount = () =>
  import('dashboard/mount').then((rawMod: any) => {
    // Unwrap default-export wrapping applied by vite-plugin-federation
    const m = rawMod?.__esModule && rawMod?.default ? rawMod.default : rawMod;
    return {
      mount: (el: HTMLElement) => {
        m.mount(el);
        return m.unmount as () => void;
      },
    };
  });

export default function DashboardPage() {
  return <MountWrapper loadMount={loadMount} />;
}
