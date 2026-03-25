import MountWrapper from '../components/MountWrapper';

// The Angular remote's mount() is async, so we wrap it to return a cleanup
// function via Promise — compatible with MountWrapper's async path.
const loadMount = () =>
  import('charts/mount').then((rawMod: any) => {
    // Unwrap default-export wrapping applied by vite-plugin-federation
    const m = rawMod?.__esModule && rawMod?.default ? rawMod.default : rawMod;
    return {
      mount: async (el: HTMLElement) => {
        await m.mount(el);
        return m.unmount as () => void;
      },
    };
  });

export default function ChartsPage() {
  return <MountWrapper loadMount={loadMount} />;
}
