import { useState, useEffect } from 'react';
import { HomePage } from '@/app/components/HomePage';
import { ThemeSelectionPage } from '@/app/components/ThemeSelectionPage';
import { ListeningPage } from '@/app/components/ListeningPage';
import { ThinkingPage } from '@/app/components/ThinkingPage';
import { AnswerPage } from '@/app/components/AnswerPage';

type Stage = 'home' | 'theme-selection' | 'listening' | 'thinking' | 'answer';

export default function App() {
  const [stage, setStage] = useState<Stage>('home');
  const [selectedTheme, setSelectedTheme] = useState('');
  const [userSpeech, setUserSpeech] = useState('');
  const [modelAnswer, setModelAnswer] = useState('');

  const startConversation = () => {
    setStage('theme-selection');
  };

  const selectTheme = (theme: string) => {
    setSelectedTheme(theme);
    setStage('listening');
  };

  const finishListening = (speech: string) => {
    setUserSpeech(speech);
    setStage('thinking');
  };

  const finishThinking = (answer: string) => {
    setModelAnswer(answer);
    setStage('answer');
  };

  return (
    <div className="size-full bg-black overflow-hidden">
      {stage === 'home' && <HomePage onStart={startConversation} />}
      {stage === 'theme-selection' && <ThemeSelectionPage onSelectTheme={selectTheme} />}
      {stage === 'listening' && <ListeningPage onFinish={finishListening} />}
      {stage === 'thinking' && <ThinkingPage userSpeech={userSpeech} onFinish={finishThinking} />}
      {stage === 'answer' && <AnswerPage answer={modelAnswer} onNext={() => {}} />}
    </div>
  );
}