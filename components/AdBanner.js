export default function AdBanner({ label = "Advertisement", style = {} }) {
  return (
    <div 
      className="glass" 
      style={{
        margin: '20px auto',
        maxWidth: '1200px',
        height: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        border: '1px dashed var(--border-glass)',
        width: 'calc(100% - 40px)',
        ...style
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <p style={{ marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</p>
        <div style={{ opacity: 0.3 }}>AdSense Placeholder</div>
      </div>
    </div>
  );
}
