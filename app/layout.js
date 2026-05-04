import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer'; // I'll create this next

export const metadata = {
  title: 'YouTest.Viral - Modern Viral Quizzes',
  description: 'Take the most viral personality, IQ, and friend tests online! Share results and challenge your friends.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ minHeight: '80vh', padding: '0 20px' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
