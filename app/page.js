import quizzes from '@/data/quizzes.json';
import QuizCard from '@/components/QuizCard';
import AdBanner from '@/components/AdBanner';

export default function Home() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '60px' }}>
      {/* Top Ad */}
      <AdBanner label="Featured Sponsor" />

      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '60px 0 40px' }} className="animate-fade-in">
        <h1 style={{ fontSize: '3.5rem', marginBottom: '15px' }} className="gradient-text">
          How Well Do You Know Yourself?
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Take our trending quizzes, get funny results, and share them with your friends to see who matches your vibe! 🚀
        </p>
      </section>

      {/* Quizzes Grid */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Trending Now 🔥</h2>
          <span style={{ fontSize: '0.9rem', color: 'var(--accent-secondary)', fontWeight: 600 }}>View All</span>
        </div>
        <div className="quiz-grid">
          {quizzes.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} />
          ))}
        </div>
      </section>

      {/* Middle Ad */}
      <AdBanner label="Recommended" style={{ marginTop: '40px' }} />

      {/* Featured Section */}
      <section className="glass" style={{ marginTop: '60px', padding: '40px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '15px' }}>Want a Custom Quiz for Your Brand?</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '25px' }}>
          We create high-conversion viral content for sponsored brands.
        </p>
        <button className="btn-primary">Become a Sponsor</button>
      </section>
    </div>
  );
}
