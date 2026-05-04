import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="glass" style={{
      margin: '20px auto',
      maxWidth: '1200px',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: '20px',
      zIndex: 100,
      width: 'calc(100% - 40px)'
    }}>
      <Link href="/">
        <h1 className="gradient-text" style={{ fontSize: '1.5rem', margin: 0 }}>YouTest.Viral</h1>
      </Link>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link href="/" style={{ fontWeight: 600 }}>Home</Link>
        <span style={{ opacity: 0.5 }}>Trending</span>
      </div>
    </nav>
  );
}
