import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Poonawalla Fincorp Loan Wizard | AI-Powered Video Onboarding',
  description: 'Experience the future of loan origination with AI-powered video call onboarding. Get personalized loan offers in minutes with Poonawalla Fincorp Loan Wizard.',
  keywords: 'loan, personal loan, Poonawalla Fincorp, AI, video KYC, digital onboarding',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <Navbar />
        <main style={{ paddingTop: '70px', minHeight: '100vh' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
