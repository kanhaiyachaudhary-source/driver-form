import './globals.css';
export const metadata = {
  title: 'GDD Submission Form — Good Driver Discount',
  description: 'Submit your driver details for Good Driver Discount evaluation',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
