'use client';

import { useState } from 'react';
import AdBanner from './AdBanner';

export default function QuizEngine({ quiz }) {
  const [step, setStep] = useState('welcome'); // welcome, playing, result
  const [userName, setUserName] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const startQuiz = (e) => {
    e.preventDefault();
    if (!userName.trim()) return;
    setStep('playing');
  };

  const handleAnswer = (points) => {
    const nextScore = score + points;
    setScore(nextScore);
    
    if (currentQuestionIndex + 1 < quiz.questions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStep('result');
    }
  };

  const getResult = () => {
    // Sort results by minScore descending and find the first one that matches
    return quiz.results
      .sort((a, b) => b.minScore - a.minScore)
      .find(r => score >= r.minScore) || quiz.results[quiz.results.length - 1];
  };

  const shareOnWhatsApp = () => {
    const result = getResult();
    const text = `I just took the ${quiz.title} and got: ${result.title}! 😲 Check yours here: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard! Share it with your friends! 🚀');
  };

  if (step === 'welcome') {
    return (
      <div className="glass animate-fade-in" style={{ padding: '40px', textAlign: 'center', maxWidth: '600px', margin: '40px auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '15px' }}>{quiz.title}</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>{quiz.description}</p>
        
        <form onSubmit={startQuiz}>
          <input 
            type="text" 
            placeholder="Enter Your Name..." 
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            style={{
              width: '100%',
              padding: '15px',
              borderRadius: '12px',
              border: '1px solid var(--border-glass)',
              background: 'rgba(255,255,255,0.05)',
              color: 'white',
              fontSize: '1rem',
              marginBottom: '20px',
              outline: 'none'
            }}
            required
          />
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '18px' }}>
            Start Quiz Now 🚀
          </button>
        </form>
        <p style={{ marginTop: '20px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Over 124,000 people took this quiz today!
        </p>
      </div>
    );
  }

  if (step === 'playing') {
    const question = quiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / quiz.questions.length) * 100;

    return (
      <div className="animate-fade-in" style={{ maxWidth: '700px', margin: '40px auto' }}>
        {/* Progress Bar */}
        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', marginBottom: '30px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${progress}%`, 
            height: '100%', 
            background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
            transition: 'width 0.4s ease'
          }} />
        </div>

        <div className="glass" style={{ padding: '40px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
          <h2 style={{ fontSize: '1.75rem', margin: '15px 0 30px' }}>{question.text}</h2>
          
          <div style={{ display: 'grid', gap: '15px' }}>
            {question.options.map((opt, idx) => (
              <button 
                key={idx} 
                className="btn-secondary" 
                onClick={() => handleAnswer(opt.score)}
                style={{ textAlign: 'left', padding: '20px', fontSize: '1.1rem' }}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
        
        <AdBanner label="Ad while you wait" style={{ height: '80px', marginTop: '30px' }} />
      </div>
    );
  }

  const result = getResult();
  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '40px auto', textAlign: 'center' }}>
      <div className="glass" style={{ padding: '60px 40px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: `radial-gradient(circle at center, ${quiz.color}22 0%, transparent 70%)`, zIndex: -1 }} />
        
        <h3 style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '10px' }}>{userName}'s Result:</h3>
        <h2 style={{ fontSize: '3.5rem', marginBottom: '20px' }} className="gradient-text">{result.title}</h2>
        <p style={{ fontSize: '1.25rem', lineHeight: '1.6', marginBottom: '20px', color: '#cbd5e1' }}>{result.message}</p>
        
        <div style={{ marginBottom: '40px' }}>
          <button 
            className="btn-secondary" 
            style={{ 
              borderColor: 'var(--accent-secondary)', 
              color: 'var(--accent-secondary)',
              padding: '10px 20px',
              fontSize: '0.9rem'
            }}
          >
            💎 Unlock Full Personality Report (Premium)
          </button>
        </div>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
          <button onClick={shareOnWhatsApp} className="btn-primary" style={{ background: '#25D366', padding: '15px 30px' }}>
            Share on WhatsApp 📱
          </button>
          <button onClick={copyLink} className="btn-primary" style={{ background: 'var(--accent-primary)', padding: '15px 30px' }}>
            Copy My Result Link 🔗
          </button>
        </div>

        <button 
          onClick={() => window.location.reload()} 
          style={{ marginTop: '30px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', textDecoration: 'underline' }}
        >
          Retake Quiz
        </button>
      </div>

      <AdBanner label="Don't leave yet!" style={{ height: '150px', marginTop: '30px' }} />
      
      <div style={{ marginTop: '40px' }}>
        <h3 style={{ marginBottom: '20px' }}>Challenge Your Friends!</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Send this to 3 friends to see their results!</p>
        <button onClick={shareOnWhatsApp} className="btn-secondary">Challenge via WhatsApp</button>
      </div>
    </div>
  );
}
