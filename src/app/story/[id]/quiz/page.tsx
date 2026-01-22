'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, XCircle, Trophy, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { getStoryById } from '@/data/stories';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';

interface QuizPageProps {
  params: Promise<{ id: string }>;
}

export default function QuizPage({ params }: QuizPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const story = getStoryById(id);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [answers, setAnswers] = useState<(boolean | null)[]>([]);

  useEffect(() => {
    if (story) {
      setAnswers(new Array(story.questions.length).fill(null));
    }
  }, [story]);

  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">ಕಥೆ ಕಂಡುಬಂದಿಲ್ಲ (Story not found)</p>
          <Button onClick={() => router.push('/library')}>
            ಗ್ರಂಥಾಲಯಕ್ಕೆ ಹಿಂತಿರುಗಿ
          </Button>
        </div>
      </div>
    );
  }

  const questions = story.questions;
  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswerSelect = (answer: string) => {
    if (showFeedback) return;
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    setShowFeedback(true);

    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = isCorrect;
    setAnswers(newAnswers);

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setQuizCompleted(true);
      const finalScore = (score + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0)) / questions.length;
      if (finalScore >= 0.7) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      }
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setQuizCompleted(false);
    setAnswers(new Array(questions.length).fill(null));
  };

  if (quizCompleted) {
    const finalScore = score;
    const percentage = Math.round((finalScore / questions.length) * 100);
    const passed = percentage >= 70;

    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
        {/* Header */}
        <div className="bg-red-700 text-white">
          <div className="container flex items-center justify-center h-14 px-4">
            <span className="font-semibold">ಫಲಿತಾಂಶ</span>
          </div>
          <div className="h-1 bg-yellow-400" />
        </div>

        <div className="container px-5 py-8">
          <div className="max-w-md mx-auto">
            <Card className="text-center border-2 border-yellow-300 rounded-2xl overflow-hidden shadow-lg">
              <div className={cn(
                'py-6',
                passed ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-gradient-to-r from-yellow-400 to-yellow-500'
              )}>
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3 bg-white/20">
                  <Trophy className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  {passed ? 'ಅಭಿನಂದನೆಗಳು!' : 'ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ!'}
                </h2>
                <p className="text-white/80">
                  {passed ? 'Congratulations!' : 'Good effort!'}
                </p>
              </div>
              <CardContent className="pt-6 pb-6">
                <div className="text-5xl font-bold text-red-600 mb-2">
                  {percentage}%
                </div>
                <p className="text-gray-500 mb-6">
                  {finalScore}/{questions.length} ಸರಿಯಾದ ಉತ್ತರಗಳು
                </p>

                <div className="flex gap-3 justify-center">
                  <Button variant="outline" onClick={handleRestartQuiz} className="rounded-full border-2 border-gray-300">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ
                  </Button>
                  <Link href={`/story/${story.id}`}>
                    <Button className="bg-red-600 hover:bg-red-700 rounded-full">ಕಥೆಗೆ ಹಿಂತಿರುಗಿ</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <h3 className="font-semibold mb-4 text-gray-900">ಉತ್ತರಗಳ ಸಾರಾಂಶ</h3>
              <div className="flex gap-2 flex-wrap">
                {answers.map((answer, index) => (
                  <div
                    key={index}
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold',
                      answer === true && 'bg-green-100 text-green-600 border-2 border-green-300',
                      answer === false && 'bg-red-100 text-red-600 border-2 border-red-300',
                      answer === null && 'bg-gray-100 text-gray-400 border-2 border-gray-200'
                    )}
                  >
                    {index + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-red-700 text-white shadow-md">
        <div className="container flex items-center justify-between h-14 px-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="text-white hover:bg-red-600">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <span className="font-semibold">
            ಪ್ರಶ್ನೆ {currentQuestionIndex + 1}/{questions.length}
          </span>
          <div className="w-10" />
        </div>
        <Progress value={progress} className="h-1 bg-red-800 [&>div]:bg-yellow-400" />
      </div>

      {/* Progress Dots */}
      <div className="container px-5 py-5">
        <div className="flex gap-2 justify-center">
          {questions.map((_, index) => (
            <div
              key={index}
              className={cn(
                'w-3 h-3 rounded-full transition-colors',
                index === currentQuestionIndex && 'bg-red-600 ring-2 ring-red-200',
                index < currentQuestionIndex && answers[index]
                  ? 'bg-green-500'
                  : index < currentQuestionIndex
                  ? 'bg-red-400'
                  : index > currentQuestionIndex && 'bg-gray-200'
              )}
            />
          ))}
        </div>
      </div>

      {/* Question */}
      <div className="container px-5 py-2">
        <div className="max-w-md mx-auto">
          <Card className="mb-6 border-2 border-yellow-300 rounded-2xl shadow-sm">
            <CardContent className="pt-6 pb-6">
              <p className="text-lg font-medium text-gray-900">{currentQuestion.questionText}</p>
            </CardContent>
          </Card>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options?.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === currentQuestion.correctAnswer;
              const showCorrect = showFeedback && isCorrect;
              const showWrong = showFeedback && isSelected && !isCorrect;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showFeedback}
                  className={cn(
                    'w-full p-4 rounded-xl border-2 text-left transition-all bg-white',
                    !showFeedback && isSelected && 'border-red-500 bg-red-50',
                    !showFeedback && !isSelected && 'border-gray-200 hover:border-yellow-400 hover:bg-yellow-50',
                    showCorrect && 'border-green-500 bg-green-50',
                    showWrong && 'border-red-500 bg-red-50',
                    showFeedback && !isSelected && !isCorrect && 'opacity-50'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{option}</span>
                    {showCorrect && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                    {showWrong && <XCircle className="h-5 w-5 text-red-500" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <Card className={cn(
              'mt-6 rounded-2xl border-2',
              selectedAnswer === currentQuestion.correctAnswer
                ? 'border-green-300 bg-green-50'
                : 'border-red-300 bg-red-50'
            )}>
              <CardContent className="pt-5 pb-5">
                <p className={cn(
                  'font-semibold mb-2 flex items-center gap-2',
                  selectedAnswer === currentQuestion.correctAnswer
                    ? 'text-green-700'
                    : 'text-red-700'
                )}>
                  {selectedAnswer === currentQuestion.correctAnswer
                    ? '✓ ಸರಿಯಾದ ಉತ್ತರ!'
                    : '✗ ತಪ್ಪಾದ ಉತ್ತರ'}
                </p>
                <p className="text-sm text-gray-600">{currentQuestion.explanation}</p>
              </CardContent>
            </Card>
          )}

          {/* Action Button */}
          <div className="mt-6">
            {!showFeedback ? (
              <Button
                onClick={handleSubmitAnswer}
                disabled={!selectedAnswer}
                className="w-full bg-red-600 hover:bg-red-700 rounded-full py-6 text-lg font-semibold disabled:opacity-50"
              >
                ಉತ್ತರ ಸಲ್ಲಿಸಿ
              </Button>
            ) : (
              <Button onClick={handleNextQuestion} className="w-full bg-yellow-400 hover:bg-yellow-500 text-red-900 rounded-full py-6 text-lg font-semibold">
                {currentQuestionIndex < questions.length - 1
                  ? 'ಮುಂದಿನ ಪ್ರಶ್ನೆ →'
                  : 'ಫಲಿತಾಂಶ ನೋಡಿ →'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
