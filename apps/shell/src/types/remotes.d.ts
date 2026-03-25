/* Type declarations for Module Federation remotes */

declare module 'auth/LoginPage' {
  const LoginPage: React.ComponentType;
  export default LoginPage;
}

declare module 'auth/RegisterPage' {
  const RegisterPage: React.ComponentType;
  export default RegisterPage;
}

declare module 'auth/AuthProvider' {
  export interface AuthUser { id: string; name: string; email: string; role: string }
  export function useRemoteAuth(): { user: AuthUser | null; isAuthenticated: boolean }
}

declare module 'dashboard/Dashboard' {
  const Dashboard: React.ComponentType;
  export default Dashboard;
}

declare module 'components/ComponentsDemo' {
  const ComponentsDemo: React.ComponentType;
  export default ComponentsDemo;
}

declare module 'components/Button' {
  interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
  }
  export const Button: React.ComponentType<ButtonProps>;
}

declare module 'dashboard/Dashboard' {
  import { DefineComponent } from 'vue';
  const Dashboard: DefineComponent;
  export default Dashboard;
}

declare module 'dashboard/mount' {
  export function mount(el: HTMLElement): void;
  export function unmount(): void;
}

declare module 'charts/ChartsPage' {
  // Angular standalone component — not usable directly with React.lazy().
  // Use charts/mount instead.
  const ChartsPage: unknown;
  export default ChartsPage;
}

declare module 'charts/mount' {
  export function mount(el: HTMLElement): Promise<void>;
  export function unmount(): void;
}

declare module 'sales/SalesDashboard' {
  const SalesDashboard: React.ComponentType;
  export default SalesDashboard;
}

declare module 'sales/SalesTable' {
  const SalesTable: React.ComponentType;
  export default SalesTable;
}

declare module 'vueComponents/mount' {
  export function mount(el: HTMLElement): () => void;
  export function unmount(): void;
}

declare module 'ngComponents/mount' {
  export function mount(el: HTMLElement): Promise<() => void>;
  export function unmount(): void;
}

declare module 'sharedUtils/utils' {
  export * from '../utils/index';
}
