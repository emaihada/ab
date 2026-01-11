import React, { useState, useEffect } from 'react';
import { CharacterCanvas } from './components/CharacterCanvas';
import { RoughLine } from './components/RoughLine';
import { PercentageBar } from './components/PercentageBar';
import { Emotion, CharacterData } from './types';
import { motion } from 'framer-motion';
import { Eraser, Pencil, Sparkles, TriangleAlert } from 'lucide-react';

const characterInfo: CharacterData = {
  name: "동그라미 (Dong-geurami)",
  gender: "무성 (주로 중성적)",
  age: "3분? 30년? (알 수 없음)",
  mbti: "ENFP (7w6, 794)",
  birthday: "3월 3일 (물고기자리)",
  traits: [
    { label: "엉뚱함", percentage: 20 },
    { label: "낙천적", percentage: 20 },
    { label: "호기심", percentage: 15 },
    { label: "유연함", percentage: 15 },
    { label: "투명함", percentage: 10 },
    { label: "단순함", percentage: 10 },
    { label: "산만함", percentage: 10 },
  ],
  habits: [
    "기분 좋으면 제자리 빙글빙글",
    "손등에 도장 찍기 놀이",
    "멍 때릴 때 자기 테두리 덧그리기",
    "좁은 주머니나 가방 구석 들어가기"
  ],
  features: [
    "연필심/새 종이 냄새가 남",
    "감정이 격해지면 선이 진해짐 (Bolder line)",
    "중력 무시하고 둥둥 떠다님",
    "지우개 가루를 먹거나 몸에 덧칠해서 배 채움"
  ],
  past: "당신의 아주 어린 시절, 지루한 수업 시간에 교과서 귀퉁이에 그렸던 '첫 번째 친구'. 오랜 시간 잊혀졌다가 낡은 공책이 펼쳐지면서 다시 깨어났어라미."
};

const phrases = [
    "안녕이라미!", 
    "포용포용한 구름이라미!", 
    "배고프다... 지우개 가루 있냐미?", 
    "너 오늘 좀 멋지다미!",
    "빙글빙글 세상이 돈다미~",
    "종이 밖은 너무 넓다미!"
];

function App() {
  const [currentEmotion, setCurrentEmotion] = useState<Emotion>(Emotion.NEUTRAL);
  const [speech, setSpeech] = useState<string>("안녕! 난 동그라미라미!");
  const [clickCount, setClickCount] = useState(0);

  const handleInteraction = () => {
    setClickCount(prev => prev + 1);
    
    // Random speech
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    setSpeech(randomPhrase);

    if (currentEmotion === Emotion.STRESSED) {
        setSpeech("이제 머리 안 아프다미...");
        setCurrentEmotion(Emotion.NEUTRAL);
        return;
    }

    if (clickCount > 5 && clickCount % 2 === 0) {
        setCurrentEmotion(Emotion.HAPPY);
        setTimeout(() => setCurrentEmotion(Emotion.NEUTRAL), 2000);
    }
  };

  const toggleStress = () => {
      if (currentEmotion !== Emotion.STRESSED) {
          setCurrentEmotion(Emotion.STRESSED);
          setSpeech("복잡한 건 싫다미!! 삼각형이 되어버린다미!");
      } else {
          setCurrentEmotion(Emotion.NEUTRAL);
          setSpeech("휴... 돌아왔다미.");
      }
  };

  return (
    <div className="min-h-screen font-hand text-pencil overflow-x-hidden selection:bg-highlight selection:text-black">
      {/* Sticky Header */}
      <nav className="fixed top-0 left-0 w-full bg-paper/90 backdrop-blur-sm z-50 border-b-2 border-dashed border-gray-300 py-3 px-6 flex justify-between items-center shadow-sm">
        <h1 className="text-3xl font-bold tracking-tighter">● 동그라미</h1>
        <div className="flex gap-2">
            <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:underline text-xl">홈</button>
            <button onClick={() => window.scrollTo({top: 800, behavior: 'smooth'})} className="hover:underline text-xl">프로필</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center relative p-4 pt-20">
        
        {/* Speech Bubble */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={speech}
            className="absolute top-[15%] md:top-[20%] max-w-xs bg-white border-2 border-pencil rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] z-10"
        >
            <p className="text-2xl text-center leading-tight">{speech}</p>
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-r-2 border-b-2 border-pencil rotate-45"></div>
        </motion.div>

        {/* Character */}
        <div className="my-8 scale-110 md:scale-125 transition-transform duration-300">
            <CharacterCanvas emotion={currentEmotion} onClick={handleInteraction} />
        </div>

        {/* Controls */}
        <div className="flex gap-4 mt-8">
            <button 
                onClick={toggleStress}
                className={`flex items-center gap-2 px-4 py-2 text-xl border-2 border-pencil rounded-lg transition-all ${currentEmotion === Emotion.STRESSED ? 'bg-pencil text-white' : 'bg-white hover:bg-gray-100'}`}
            >
                <TriangleAlert size={20} />
                {currentEmotion === Emotion.STRESSED ? "진정시키기" : "어려운 말 하기"}
            </button>
            <button 
                onClick={() => {
                    setSpeech("냠냠... 흑연 맛이 최고라미!");
                    handleInteraction();
                }}
                className="flex items-center gap-2 px-4 py-2 text-xl border-2 border-pencil rounded-lg bg-white hover:bg-gray-100 transition-all"
            >
                <Pencil size={20} />
                몸 덧칠해주기
            </button>
        </div>
        
        <div className="absolute bottom-10 animate-bounce">
             <span className="text-xl opacity-50">아래로 굴러가보자미 ▼</span>
        </div>
      </section>

      {/* Rough Divider */}
      <RoughLine className="mb-12 opacity-50" />

      {/* Profile Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12">
            
            {/* Left: Basic Stats */}
            <div>
                <h2 className="text-4xl font-bold mb-6 flex items-center gap-2">
                    <span className="bg-highlight px-2 transform -rotate-1 inline-block">신상정보</span>
                </h2>
                <ul className="space-y-4 text-2xl">
                    <li className="flex gap-2">
                        <span className="font-bold min-w-[60px]">생일:</span>
                        <span>{characterInfo.birthday}</span>
                    </li>
                    <li className="flex gap-2">
                        <span className="font-bold min-w-[60px]">성격:</span>
                        <span>{characterInfo.mbti}</span>
                    </li>
                     <li className="flex gap-2">
                        <span className="font-bold min-w-[60px]">나이:</span>
                        <span>{characterInfo.age}</span>
                    </li>
                    <li className="p-4 bg-gray-100 rounded-lg border border-dashed border-gray-400 mt-4 transform rotate-1">
                        <p className="text-xl">"어느 날 연습장 귀퉁이에서 꼬물꼬물 태어났지미."</p>
                    </li>
                </ul>

                <h3 className="text-3xl font-bold mt-10 mb-4">성격 구성요소</h3>
                <div className="bg-white p-6 rounded-xl border-2 border-pencil shadow-[8px_8px_0px_0px_rgba(200,200,200,0.5)]">
                    {characterInfo.traits.map((trait) => (
                        <PercentageBar key={trait.label} label={trait.label} value={trait.percentage} />
                    ))}
                </div>
            </div>

            {/* Right: Detailed Info */}
            <div className="space-y-8">
                
                {/* Habits */}
                <div className="relative">
                    <h3 className="text-3xl font-bold mb-4 flex items-center gap-2">
                         <Sparkles size={24} /> 
                         습관 & 특징
                    </h3>
                    <div className="grid gap-3">
                        {characterInfo.habits.concat(characterInfo.features).slice(0, 6).map((item, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-3 border border-gray-300 rounded-lg shadow-sm flex items-start gap-3 hover:transform hover:-translate-y-1 transition-transform"
                            >
                                <span className="text-gray-400 text-lg mt-1">●</span>
                                <span className="text-2xl leading-relaxed">{item}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Past */}
                <div className="bg-pencil text-white p-6 rounded-lg shadow-lg relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-10 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform"></div>
                     <h3 className="text-3xl font-bold mb-3 border-b border-gray-500 pb-2">과거의 기억</h3>
                     <p className="text-2xl font-light leading-relaxed opacity-90">
                         {characterInfo.past}
                     </p>
                     <div className="mt-4 flex justify-end">
                        <Eraser size={24} className="opacity-50" />
                     </div>
                </div>

            </div>
        </div>
      </section>

      {/* Gallery / Sticker Section */}
      <section className="py-20 bg-gray-50 border-t-2 border-dashed border-gray-300">
        <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-10">
                <span className="relative z-10">낙서장 훔쳐보기</span>
                <span className="absolute left-1/2 -bottom-2 w-40 h-4 bg-highlight transform -translate-x-1/2 -z-0 -rotate-1"></span>
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-square bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center p-4 hover:border-pencil transition-colors group cursor-pointer">
                        <div className="w-full h-full border border-dashed border-gray-300 rounded flex items-center justify-center text-gray-400 group-hover:text-pencil">
                            {i === 1 && "빙글빙글"}
                            {i === 2 && "둥둥"}
                            {i === 3 && "냠냠"}
                            {i === 4 && "쿨쿨"}
                        </div>
                    </div>
                ))}
            </div>
             <p className="mt-6 text-xl text-gray-500">클릭하면 반응할지도...?</p>
        </div>
      </section>

      <footer className="bg-pencil text-white py-12 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-4 font-marker">The End-rami</h2>
            <p className="text-xl opacity-70 mb-8">당신의 지루한 시간을 책임지는 영원한 낙서 친구.</p>
            <div className="text-sm opacity-50 font-sans">
                © 2024 Dong-geurami Project. All sketch lines preserved.
            </div>
        </div>
      </footer>
    </div>
  );
}

export default App;