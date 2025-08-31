import './globals.css';
import { Inter, Tajawal } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const tajawal = Tajawal({ 
  subsets: ['arabic'], 
  weight: ['200', '300', '400', '500', '700', '800', '900'],
  display: 'swap'
});

export const metadata = {
  title: 'مؤسسة دمل  - نرحل ويبقى الآثر',
  description: 'جمعية خيرية تهدف إلى خدمة المجتمع وتقديم الدعم للمحتاجين من خلال مشاريع خيرية متنوعة ومستدامة',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${tajawal.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
