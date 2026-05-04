export default function Footer() {
  return (
    <footer style={{
      marginTop: '80px',
      padding: '60px 20px',
      borderTop: '1px solid var(--border-glass)',
      textAlign: 'center',
      color: 'var(--text-muted)'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="gradient-text" style={{ fontSize: '1.5rem', marginBottom: '20px' }}>YouTest.Viral</h2>
        <p style={{ marginBottom: '30px', maxWidth: '500px', margin: '0 auto 30px' }}>
          The #1 platform for viral quizzes and personality tests. Join millions of users discovering their true selves!
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginBottom: '40px', fontWeight: 600 }}>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Contact Us</span>
          <span>Ad Choices</span>
        </div>
        
        <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>
          © 2026 YouTest.Viral. All rights reserved. Built for speed and virality.
        </p>
      </div>
    </footer>
  );
}
