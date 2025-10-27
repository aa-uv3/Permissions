
import React, { useState, useCallback } from 'react';
import type { Page, Permission, Challenge } from './types';
import { CHALLENGES, PermissionIcon } from './constants';

const Logo: React.FC = () => (
  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 text-white">
    <svg className="w-10 h-10 text-[#FF6A3B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
    <span className="font-bold hidden sm:block">تحدي الأذونات</span>
  </div>
);

const IntroComponent: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <div className="w-full max-w-2xl mx-auto p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 text-center animate-fade-in">
    <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
      وش يطلب التطبيق؟
    </h1>
    <p className="text-lg font-bold text-[#FF6A3B] mb-6">تحدي أذونات التطبيقات</p>
    <div className="text-right text-gray-200 text-base sm:text-lg space-y-4 mb-8">
      <p>
        سيُعرض عليك تطبيق يطلب مجموعة من الأذونات. مهمتك هي تحديد ما إذا كانت هذه الأذونات منطقية أم مفرطة.
      </p>
      <p>
        الهدف هو توعيتك بخطورة منح أذونات غير ضرورية، وتشجيعك على مراجعة صلاحيات التطبيقات قبل تثبيتها لحماية خصوصيتك.
      </p>
    </div>
    <button
      onClick={onStart}
      className="w-full sm:w-auto px-12 py-3 bg-[#FF6A3B] text-white font-bold text-xl rounded-xl shadow-lg hover:bg-[#ff5521] transition-transform duration-300 transform hover:scale-105"
    >
      ابدأ التحدي
    </button>
  </div>
);

const ChallengeComponent: React.FC<{ challenge: Challenge; onComplete: (selected: Permission[]) => void }> = ({ challenge, onComplete }) => {
  const [selectedPermissions, setSelectedPermissions] = useState<Permission[]>([]);

  const togglePermission = (permission: Permission) => {
    setSelectedPermissions(prev =>
      prev.includes(permission)
        ? prev.filter(p => p !== permission)
        : [...prev, permission]
    );
  };

  const handleSubmit = () => {
    onComplete(selectedPermissions);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 animate-fade-in">
      <div className="flex flex-col items-center mb-6">
        {challenge.appIcon}
        <h2 className="text-3xl font-bold text-white mt-4">{challenge.appName}</h2>
      </div>
      <p className="text-center text-gray-200 text-lg mb-8">اختر الأذونات التي تعتقد أنها مناسبة لهذا التطبيق:</p>
      <div className="space-y-3 mb-8">
        {challenge.permissions.map(permission => (
          <button
            key={permission}
            onClick={() => togglePermission(permission)}
            className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all duration-200 ${
              selectedPermissions.includes(permission)
                ? 'bg-[#6C3FC6] border-[#FF6A3B] text-white'
                : 'bg-white/10 border-transparent hover:border-white/50 text-gray-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <PermissionIcon permission={permission} />
              <span className="font-medium text-lg">{permission}</span>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedPermissions.includes(permission) ? 'border-[#FF6A3B] bg-[#FF6A3B]' : 'border-gray-400'}`}>
              {selectedPermissions.includes(permission) && <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
            </div>
          </button>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        className="w-full px-12 py-3 bg-[#FF6A3B] text-white font-bold text-xl rounded-xl shadow-lg hover:bg-[#ff5521] transition-transform duration-300 transform hover:scale-105"
      >
        تأكيد الإجابة
      </button>
    </div>
  );
};

const ResultsComponent: React.FC<{ answers: Permission[][]; onReset: () => void }> = ({ answers, onReset }) => {
  const checkCorrect = (challengeIndex: number) => {
    const challenge = CHALLENGES[challengeIndex];
    const answer = answers[challengeIndex];
    if (challenge.correctPermissions.length !== answer.length) return false;
    const sortedCorrect = [...challenge.correctPermissions].sort();
    const sortedAnswer = [...answer].sort();
    return sortedCorrect.every((p, i) => p === sortedAnswer[i]);
  };

  let resultPage: React.ReactNode;
  
  const incorrectChecks = CHALLENGES.map((_, i) => checkCorrect(i));
  const firstIncorrectIndex = incorrectChecks.findIndex(correct => !correct);

  if (firstIncorrectIndex !== -1) {
    const failedChallenge = CHALLENGES[firstIncorrectIndex];
    resultPage = (
      <div className="text-center">
        <h2 className="text-3xl font-bold text-red-400 mb-4">خطأ في أذونات {failedChallenge.appName}</h2>
        <div className="bg-red-500/20 p-6 rounded-lg text-white text-right">
            <p className="font-bold text-lg mb-2">الشرح:</p>
            <p className="mb-4">{failedChallenge.explanation}</p>
            <p className="font-bold text-lg text-red-300 mb-2">المخاطر المحتملة:</p>
            <p className="text-red-300">{failedChallenge.risk}</p>
        </div>
      </div>
    );
  } else {
    resultPage = (
       <div className="text-center">
        <div className="mb-6">
            <span className="text-6xl">🎉</span>
        </div>
        <div className="p-6 border-2 border-[#FF6A3B] rounded-xl bg-white/10">
            <h2 className="text-2xl font-bold text-[#FF6A3B] mb-2">بطاقة المستخدم الذكي</h2>
            <h3 className="text-3xl font-extrabold text-white mb-4">أحسنت! اختياراتك كانت منطقية وآمنة.</h3>
            <p className="text-gray-200 text-lg">أنت الآن مستخدم ذكي يعرف كيف يحمي خصوصيته.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 animate-fade-in">
        {resultPage}
        <button
            onClick={onReset}
            className="w-full mt-8 px-12 py-3 bg-[#6C3FC6] text-white font-bold text-xl rounded-xl shadow-lg hover:bg-[#5a34a3] transition-transform duration-300 transform hover:scale-105"
        >
            إعادة اللعب
        </button>
    </div>
  );
};

const isAnswerCorrect = (challenge: Challenge, answer: Permission[]) => {
  if (challenge.correctPermissions.length !== answer.length) return false;
  const sortedCorrect = [...challenge.correctPermissions].sort();
  const sortedAnswer = [...answer].sort();
  return sortedCorrect.every((p, i) => p === sortedAnswer[i]);
};

export default function App() {
  const [page, setPage] = useState<Page>('intro');
  const [answers, setAnswers] = useState<Permission[][]>([[], [], []]);

  const handleStart = useCallback(() => {
    setPage('challenge_0');
  }, []);
  
  const handleChallengeComplete = useCallback((challengeIndex: number, selected: Permission[]) => {
    const newAnswers = [...answers];
    newAnswers[challengeIndex] = selected;
    setAnswers(newAnswers);

    // Immediate feedback for the first challenge (Google Maps)
    if (challengeIndex === 0) {
      if (!isAnswerCorrect(CHALLENGES[0], selected)) {
        setPage('results');
        return; 
      }
    }

    if (challengeIndex < CHALLENGES.length - 1) {
        setPage(`challenge_${challengeIndex + 1}` as Page);
    } else {
        setPage('results');
    }
  }, [answers]);

  const handleReset = useCallback(() => {
    setAnswers([[], [], []]);
    setPage('intro');
  }, []);
  
  const renderContent = () => {
    switch (page) {
      case 'intro':
        return <IntroComponent onStart={handleStart} />;
      case 'challenge_0':
        return <ChallengeComponent challenge={CHALLENGES[0]} onComplete={(selected) => handleChallengeComplete(0, selected)} />;
      case 'challenge_1':
        return <ChallengeComponent challenge={CHALLENGES[1]} onComplete={(selected) => handleChallengeComplete(1, selected)} />;
      case 'challenge_2':
        return <ChallengeComponent challenge={CHALLENGES[2]} onComplete={(selected) => handleChallengeComplete(2, selected)} />;
      case 'results':
        return <ResultsComponent answers={answers} onReset={handleReset} />;
      default:
        return <IntroComponent onStart={handleStart} />;
    }
  };

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-[#1e103d] via-[#6C3FC6] to-[#0d071a] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <Logo />
      <div className="relative z-10 w-full">
        {renderContent()}
      </div>
    </main>
  );
}
