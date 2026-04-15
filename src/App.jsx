import { useState } from 'react';
import { questions } from './data/questions';
import { results, calculateResult, getBestMatchInfo } from './data/results';
import { Sparkles, ChevronRight, RotateCcw, Share2, ArrowRight, HeartHandshake } from 'lucide-react';
import './index.css';
import './index.css';

function App() {
  const [step, setStep] = useState('start'); // start, quiz, result
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [resultType, setResultType] = useState(null);

  // ハシゴ質問用の一時ステート
  const [ladderQ1, setLadderQ1] = useState(5);
  const [ladderQ2, setLadderQ2] = useState(5);

  const startQuiz = () => {
    setStep('quiz');
    setCurrentQIndex(0);
    setAnswers([]);
    setLadderQ1(5);
    setLadderQ2(5);
  };

  const handleNext = (answerData) => {
    const newAnswers = [...answers, answerData];
    setAnswers(newAnswers);

    if (currentQIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentQIndex(currentQIndex + 1);
      }, 300);
    } else {
      setTimeout(() => {
        const finalType = calculateResult(newAnswers);
        setResultType(finalType);
        setStep('result');
      }, 500);
    }
  };

  const resetQuiz = () => {
    setStep('start');
    setAnswers([]);
    setCurrentQIndex(0);
    setResultType(null);
  };

  const currentQuestion = step === 'quiz' ? questions[currentQIndex] : null;

  // 頭文字の解説を生成する関数
  const getAcronymExplanation = (typeString) => {
    if (!typeString) return [];
    return [
      typeString[0] === 'W' ? '【W】 WELL-BEING (幸福実感が高い)' : '【A】 ASPIRATION (幸福実感が低い/成長渇望)',
      typeString[1] === 'S' ? '【S】 STRAWBERRY (イチゴが大好き)' : '【N】 NOT-STRAWBERRY (イチゴは普通/苦手)',
      typeString[2] === 'D' ? '【D】 DYSON (圧倒的ダイソン愛好家)' : '【O】 OTHER-BRAND (他社ブランド/こだわりなし)',
      typeString[3] === 'M' ? '【M】 MAYOR-FANATIC (村長を熱狂的に愛し、崇拝している)' : '【U】 MAYOR-RESPECT (村長を心から深く尊敬している)'
    ];
  };

  return (
    <div className="glass-panel">
      {step === 'start' && (
        <div className="animate-fade-up" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <Sparkles size={48} color="var(--primary-color)" />
          </div>
          <h1>村長とイチゴとダイソンと<br/>16タイプ性格診断</h1>
          <p>
            あなたの「WELL-BEING実感」「イチゴへの愛」「ダイソンの使用歴」そして「村長への敬意」から、深層心理に眠る16のパーソナリティを導き出します。
          </p>
          <button className="btn" onClick={startQuiz}>
            診断をはじめる
          </button>
        </div>
      )}

      {step === 'quiz' && currentQuestion && (
        <div className="animate-fade-up" key={currentQIndex}>
          <div className="progress-container">
            <div 
              className="progress-bar" 
              style={{ width: `${((currentQIndex) / questions.length) * 100}%` }}
            ></div>
          </div>
          <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem', color: '#94a3b8' }}>
            Question {currentQIndex + 1} of {questions.length}
          </p>
          
          {currentQuestion.type === 'ladder' ? (
            <div className="ladder-question">
               <p style={{ color: '#cbd5e1', lineHeight: 1.6, marginBottom: '2rem', whiteSpace: 'pre-line', fontSize: '0.9rem' }}>
                {currentQuestion.description}
               </p>

               <div style={{ marginBottom: '2rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>{currentQuestion.subQuestions[0].text}</label>
                  <input type="range" min="0" max="10" step="1" 
                         value={ladderQ1} onChange={(e) => setLadderQ1(e.target.value)} 
                         className="ladder-slider" />
                  <div className="slider-value">{ladderQ1}</div>
               </div>

               <div style={{ marginBottom: '2rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>{currentQuestion.subQuestions[1].text}</label>
                  <input type="range" min="0" max="10" step="1" 
                         value={ladderQ2} onChange={(e) => setLadderQ2(e.target.value)} 
                         className="ladder-slider" />
                  <div className="slider-value">{ladderQ2}</div>
               </div>

               <button className="btn" onClick={() => handleNext({ questionId: currentQuestion.id, q1: ladderQ1, q2: ladderQ2 })}>
                 次へ
                 <ArrowRight size={20} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
               </button>
            </div>
          ) : (
            <div>
              <h2>{currentQuestion.text}</h2>
              <div style={{ marginTop: '2rem' }}>
                {currentQuestion.options.map((option, idx) => (
                  <button 
                    key={idx} 
                    className="option-btn"
                    onClick={() => handleNext({ type: option.type, weight: option.weight })}
                  >
                    <span>{option.text}</span>
                    <ChevronRight size={20} color="var(--primary-color)" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {step === 'result' && resultType && (
        <div className="animate-fade-up" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>あなたの診断結果</p>
          <div className="result-type">{resultType}</div>
          <div className="result-name">{results[resultType].name}</div>
          
          {/* 生成されたイメージ（アバター） */}
          <div style={{ margin: '1.5rem auto', width: '160px', height: '160px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
             <img 
               src={`https://api.dicebear.com/7.x/lorelei/svg?seed=${resultType}_${results[resultType].name}&backgroundColor=0f172a,1e1b4b,e11d48,6366f1`} 
               alt={`${resultType}のイメージ`}
               style={{ width: '100%', height: '100%', objectFit: 'cover' }}
             />
          </div>

          {/* 頭文字の解説 */}
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', textAlign: 'left', fontSize: '0.9rem', color: '#cbd5e1' }}>
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem' }}>
              {getAcronymExplanation(resultType).map((text, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center' }}>
                  <ChevronRight size={14} style={{ marginRight: '6px', color: 'var(--primary-color)' }} />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          
          {/* 結果詳細テキスト */}
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '16px', marginBottom: '2rem', textAlign: 'left' }}>
            <p style={{ margin: 0, color: '#e2e8f0', lineHeight: 1.8 }}>
              {results[resultType].desc}
            </p>
          </div>

          {/* 相性の良い相手 */}
          <div style={{ background: 'linear-gradient(135deg, rgba(225,29,72,0.1), rgba(99,102,241,0.1))', border: '1px solid var(--glass-border)', padding: '1.5rem', borderRadius: '16px', marginBottom: '2rem', textAlign: 'left' }}>
            <h3 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
              <HeartHandshake size={22} style={{ marginRight: '8px', color: '#fca5a5' }} /> 
              相性の良いパートナー
            </h3>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
               <img 
                 src={`https://api.dicebear.com/7.x/lorelei/svg?seed=${getBestMatchInfo(resultType).type}_${getBestMatchInfo(resultType).name}&backgroundColor=0f172a,1e1b4b,e11d48`} 
                 alt="相性が良い相手"
                 style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}
               />
               <div>
                  <div style={{ fontWeight: 900, color: 'var(--primary-color)', letterSpacing: '2px', fontSize: '1.1rem' }}>{getBestMatchInfo(resultType).type}</div>
                  <div style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600, marginTop: '2px' }}>{getBestMatchInfo(resultType).name}</div>
               </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#cbd5e1', margin: 0, lineHeight: 1.6 }}>
               {getBestMatchInfo(resultType).reason}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn" style={{ flex: 1, background: 'rgba(255,255,255,0.1)', boxShadow: 'none' }} onClick={resetQuiz}>
              <RotateCcw size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              もう一度
            </button>
            <button className="btn" style={{ flex: 1 }} onClick={() => alert('シェア機能は準備中です！')}>
              <Share2 size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              シェア
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
