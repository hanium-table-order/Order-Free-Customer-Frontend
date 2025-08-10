import '@/styles/globals.css';
import type { ReactNode } from 'react';
import Providers from './providers';
import { OrderProvider } from './order/_lib';

export const metadata = {
  title: 'Order Free',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <Providers>
          <OrderProvider>{children}</OrderProvider>
        </Providers>
      </body>
    </html>
  );
}
