import type { ReactNode } from 'react';
import { Logo } from './Logo';

export type AppShellProps = { dark?: boolean; demoMenu?: ReactNode; children: ReactNode };

export function AppShell({ dark, demoMenu, children }: AppShellProps) {
  return (
    <div className="flex flex-1 flex-col">
      <header
        className={`relative flex min-h-15 items-center justify-between pr-5 lg:pl-7 lg:pr-12 ${dark ? 'surface-dark' : ''}`}
      >
        <Logo kind="full" variant={dark ? 'reverse' : 'color'} width={104} />
        {demoMenu}
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
