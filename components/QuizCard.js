import Link from 'next/link';

export default function QuizCard({ quiz }) {
  return (
    <Link href={`/quiz/${quiz.id}`} className="glass animate-fade-in" style={{
      display: 'block',
      overflow: 'hidden',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer'
    }}>
      <div style={{
        height: '200px',
        width: '100%',
        backgroundImage: `url(${quiz.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          padding: '5px 12px',
          borderRadius: '20px',
          fontSize: '0.7rem',
          fontWeight: 800,
          background: quiz.color || 'var(--accent-primary)',
          color: 'white'
        }}>
          TRENDING 🔥
        </div>
      </div>
      <div style={{ padding: '20px' }}>
        <h3 style={{ marginBottom: '8px', fontSize: '1.25rem' }}>{quiz.title}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.4' }}>
          {quiz.description}
        </p>
        <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, opacity: 0.6 }}>1.2M Takes</span>
          <span className="gradient-text" style={{ fontSize: '0.85rem', fontWeight: 700 }}>Play Now →</span>
        </div>
      </div>
    </Link>
  );
}
