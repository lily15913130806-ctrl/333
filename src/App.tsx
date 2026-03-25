/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Shapes, 
  BarChart3, 
  Lightbulb, 
  CheckCircle2, 
  XCircle,
  Trophy,
  ArrowRight
} from 'lucide-react';

// --- Types ---
type Module = 'Number' | 'Geometry' | 'Statistics' | 'ProblemSolving';

interface Question {
  id: number;
  module: Module;
  text: string;
  options: string[];
  answer: number; // Index of correct option
  explanation: string;
}

// --- Questions Data ---
const QUESTIONS: Question[] = [
  // 数与代数 (Number & Algebra)
  {
    id: 1,
    module: 'Number',
    text: "小明有 24 块糖，他想平均分给 4 个小朋友，每个小朋友分到几块？",
    options: ["4 块", "5 块", "6 块", "8 块"],
    answer: 2,
    explanation: "24 ÷ 4 = 6，所以每人 6 块。"
  },
  {
    id: 2,
    module: 'Number',
    text: "一个数比 50 大，比 60 小，它是 7 的倍数，这个数是？",
    options: ["54", "56", "58", "49"],
    answer: 1,
    explanation: "7 × 8 = 56，56 在 50 和 60 之间。"
  },
  // 几何 (Geometry)
  {
    id: 3,
    module: 'Geometry',
    text: "正方形有几条对称轴？",
    options: ["2 条", "3 条", "4 条", "无数条"],
    answer: 2,
    explanation: "正方形有 4 条对称轴：两条对角线和两条对边中点的连线。"
  },
  {
    id: 4,
    module: 'Geometry',
    text: "一个长方形的长是 8 厘米，宽是 5 厘米，它的周长是多少？",
    options: ["13 厘米", "26 厘米", "40 厘米", "20 厘米"],
    answer: 1,
    explanation: "(8 + 5) × 2 = 26 厘米。"
  },
  // 统计 (Statistics)
  {
    id: 5,
    module: 'Statistics',
    text: "小红记录了一周的天气：3天晴天，2天阴天，2天雨天。哪种天气最多？",
    options: ["晴天", "阴天", "雨天", "一样多"],
    answer: 0,
    explanation: "3 > 2，所以晴天最多。"
  },
  // 解决问题 (Problem Solving)
  {
    id: 6,
    module: 'ProblemSolving',
    text: "笼子里有鸡和兔，从上面看有 5 个头，从下面看有 14 只脚。鸡有几只？",
    options: ["2 只", "3 只", "4 只", "1 只"],
    answer: 1,
    explanation: "假设全是鸡，有 10 只脚。多了 4 只脚，每只兔比鸡多 2 只脚，所以兔有 2 只，鸡有 3 只。"
  }
];

const MODULE_INFO = {
  Number: { icon: Calculator, color: 'bg-pink-100', text: '数与代数', textColor: 'text-pink-600' },
  Geometry: { icon: Shapes, color: 'bg-blue-100', text: '空间与图形', textColor: 'text-blue-600' },
  Statistics: { icon: BarChart3, color: 'bg-green-100', text: '统计与概率', textColor: 'text-green-600' },
  ProblemSolving: { icon: Lightbulb, color: 'bg-yellow-100', text: '解决问题', textColor: 'text-yellow-600' },
};

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [shake, setShake] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const moduleData = currentQuestion ? MODULE_INFO[currentQuestion.module] : null;

  const handleAnswer = (index: number) => {
    if (feedback) return; // Prevent multiple clicks

    if (index === currentQuestion.answer) {
      setFeedback('correct');
      // Auto advance after 1.5 seconds
      setTimeout(() => {
        if (currentIndex < QUESTIONS.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setFeedback(null);
        } else {
          setIsFinished(true);
        }
      }, 1500);
    } else {
      setFeedback('wrong');
      setShake(true);
      setTimeout(() => {
        setShake(false);
        setFeedback(null);
      }, 500);
    }
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setFeedback(null);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-purple-50 flex items-center justify-center p-6 font-sans">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center border-8 border-purple-100"
        >
          <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-purple-800 mb-2">太棒了！</h1>
          <p className="text-purple-600 mb-8 text-lg">你已经完成了所有的数学挑战！</p>
          <button 
            onClick={resetGame}
            className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-8 rounded-2xl shadow-lg transition-all active:scale-95 text-xl w-full"
          >
            再玩一次
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${moduleData?.color} transition-colors duration-500 flex flex-col items-center p-6 font-sans overflow-hidden`}>
      {/* Header */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-2xl bg-white shadow-sm ${moduleData?.textColor}`}>
            {moduleData && <moduleData.icon size={28} />}
          </div>
          <div>
            <h2 className={`text-sm font-bold uppercase tracking-wider ${moduleData?.textColor} opacity-70`}>
              {moduleData?.text}
            </h2>
            <div className="flex gap-1 mt-1">
              {QUESTIONS.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold text-gray-600">
          {currentIndex + 1} / {QUESTIONS.length}
        </div>
      </div>

      {/* Question Card */}
      <motion.div 
        key={currentIndex}
        animate={shake ? { x: [-10, 10, -10, 10, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-2xl bg-white rounded-[40px] shadow-2xl p-8 md:p-12 relative mb-8 border-b-8 border-gray-100"
      >
        <AnimatePresence mode="wait">
          {feedback === 'correct' && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 z-10 bg-white/90 rounded-[40px] flex flex-col items-center justify-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <CheckCircle2 className="w-24 h-24 text-green-500 mb-4" />
              </motion.div>
              <h3 className="text-4xl font-bold text-green-600">太棒了！</h3>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-8">
          <span className="inline-block px-4 py-1 rounded-full bg-gray-100 text-gray-500 text-xs font-bold mb-4">
            挑战题目
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 leading-relaxed">
            {currentQuestion.text}
          </h1>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(index)}
              className={`
                group relative py-6 px-8 rounded-3xl text-xl font-bold transition-all
                ${feedback === 'wrong' && index === currentQuestion.answer ? 'bg-green-50 text-green-600 border-2 border-green-200' : ''}
                ${feedback === 'wrong' && index !== currentQuestion.answer ? 'bg-gray-50 text-gray-400 border-2 border-transparent opacity-50' : 'bg-white text-gray-700 border-2 border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200'}
              `}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-white transition-colors">
                  <ArrowRight size={16} className="text-gray-300 group-hover:text-gray-500" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Footer Hint */}
      <div className="text-center text-gray-500/60 text-sm font-medium">
        <p>仔细思考，选出最圆润可爱的答案吧！✨</p>
      </div>

      {/* Decorative Elements */}
      <div className="fixed -bottom-20 -left-20 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
