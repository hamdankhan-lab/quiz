import quizzes from '@/data/quizzes.json';
import QuizEngine from '@/components/QuizEngine';
import AdBanner from '@/components/AdBanner';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return quizzes.map((quiz) => ({
    id: quiz.id,
  }));
}

export default async function QuizPage({ params }) {
  const { id } = await params;
  const quiz = quizzes.find((q) => q.id === id);

  if (!quiz) {
    notFound();
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '60px' }}>
      <AdBanner label="Featured Quiz Sponsor" />
      <QuizEngine quiz={quiz} />
    </div>
  );
}
