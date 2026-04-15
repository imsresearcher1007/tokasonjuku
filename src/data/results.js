export const results = {
  WSDM: { name: '幸福なイチゴ愛好ダイソニアン村長狂信派', desc: '現状に満足し、イチゴを愛し、ダイソンの吸引力に感動し、村長を神と崇める、幸せと愛に溢れたパーフェクトな存在です。毎日が村長への感謝で輝いています。' },
  WSDU: { name: 'マイペースなダイソン愛好村長尊敬派', desc: 'イチゴとダイソンがあれば幸せ。村長への深い尊敬の念を抱きながら、清く正しく自分の世界を完璧に清浄に保っています。' },
  WSOM: { name: 'ほうきを持った村長の熱狂的右腕', desc: '幸せとイチゴと村長を狂気的なまでに愛する人。掃除はダイソンじゃなくても大丈夫。村長のためにいつでも動けるよう準備しています。' },
  WSOU: { name: '純粋なるイチゴの妖精＆村長ファン', desc: 'ただただ現状に満足し、甘いイチゴを楽しむ妖精。権力には執着しませんが、村長のことは心の底から尊敬し、密かに応援しています。' },
  WNDM: { name: 'イチゴNGなサイバー村長親衛隊', desc: '幸せで村長を熱狂的に愛するものの、なぜかイチゴだけは受け付けない。代わりにダイソンのテクノロジーと村長を愛でています。' },
  WNDU: { name: '冷めたテクノロジスト＆村長リスペクト', desc: 'ダイソンのメカニカルな音だけが心の安らぎ。しかし決して冷酷ではなく、村長への深い感謝と尊敬は常に胸に秘めています。イチゴはノイズに過ぎません。' },
  WNOM: { name: 'ストイックな村長熱狂信者', desc: 'イチゴの甘えも、ダイソンの便利さも不要。ただ現状の幸せを噛み締め、一心不乱に村長を信仰しついていく生真面目なタイプ。' },
  WNOU: { name: '無の境地に達した仙人（村長推し）', desc: 'イチゴにもダイソンにも執着ゼロ。しかし現状には深く満足しており、導いてくれる村長への愛と尊敬だけが確かなものとして存在しています。' },
  ASDM: { name: '野心的な村長の愛弟子', desc: 'イチゴとダイソンを愛するが、現状には満足していない。大好きな村長の右腕としてトップに立ち、村の発展に身を捧げようとする野心を持っています。' },
  ASDU: { name: 'ガジェットオタクの村長貢献者', desc: 'ダイソンの最新型を追い求め、イチゴを頬張りながら、常に現状への不満をバネに村長へ最高の結果を献上しようと努力するタイプ。' },
  ASOM: { name: 'アナログな熱狂的村長後継者', desc: 'ダイソンは使わない。己の手でイチゴを育て、いずれは敬愛する村長を楽させてあげられる存在になろうと泥臭く努力するタイプ。' },
  ASOU: { name: '孤高のイチゴハンター＆村長感謝派', desc: '現状に不満を抱き、ひたすらに美味いイチゴを求めて放浪するハンター。村長への尊敬と感謝を旅の支えにし、己の力を信じて進みます。' },
  ANDM: { name: 'サイバー野心家・村長激推し', desc: 'イチゴなんて甘っちょろい。ダイソンの圧倒的なパワーと村長のカリスマ性に感銘を受け、自らも狂気的なほどの力で村長を支えようとする野心家。' },
  ANDU: { name: '孤独な天才エンジニア（村長派）', desc: 'イチゴは無意味。ただダイソン級の圧倒的な力を求め、現状を打破しようと企む孤独な天才ですが、村長のことだけは唯一の理解者として尊敬しています。' },
  ANOM: { name: '村長のストイックな狂信的後継者', desc: '甘いもの(イチゴ)や便利さ(ダイソン)に頼らず、現状への渇望をバネにして愛する村長のために全てを尽くす、熱狂的な貢献者。' },
  ANOU: { name: 'すべてを拒絶する破壊神（村長を除く）', desc: '現状も、イチゴも、ダイソンも、全てが物足りないクレイジーな存在ですが、不思議と村長のことだけは深く深く尊敬し、言うことを聞いています。' },
};

export const calculateResult = (answers) => {
  let wScore = 0; let aScore = 0;
  let sScore = 0; let nScore = 0;
  let dScore = 0; let oScore = 0;
  let mScore = 0; let uScore = 0;

  answers.forEach(ans => {
    if (ans.questionId === 'w_ladder') {
      const q1 = parseInt(ans.q1, 10);
      const q2 = parseInt(ans.q2, 10);
      
      if (q1 >= 7 && q2 >= 8) {
        wScore += 10;
      } else if (q1 <= 4 && q2 <= 4) {
        aScore += 10;
      } else {
        if (q1 + q2 >= 11) {
          wScore += 1;
        } else {
          aScore += 1;
        }
      }
    } else {
      switch(ans.type) {
        case 'S': sScore += ans.weight; break;
        case 'N': nScore += ans.weight; break;
        case 'D': dScore += ans.weight; break;
        case 'O': oScore += ans.weight; break;
        case 'M': mScore += ans.weight; break;
        case 'U': uScore += ans.weight; break;
        default: break;
      }
    }
  });

  const type1 = wScore >= aScore ? 'W' : 'A';
  const type2 = sScore >= nScore ? 'S' : 'N';
  const type3 = dScore >= oScore ? 'D' : 'O';
  const type4 = mScore >= uScore ? 'M' : 'U';

  return type1 + type2 + type3 + type4;
};

export const getBestMatchInfo = (myType) => {
  // 相性の良いタイプ：自分と「M/U (村長軸)」だけが同じで、他が全て逆のタイプ
  // 理由：趣味や思考が逆でも、村長へのスタンスが同じなら深く分かり合えるという設定
  const w = myType[0] === 'W' ? 'A' : 'W';
  const s = myType[1] === 'S' ? 'N' : 'S';
  const d = myType[2] === 'D' ? 'O' : 'D';
  const m = myType[3]; 
  
  const matchType = w + s + d + m;
  
  return {
    type: matchType,
    name: results[matchType].name,
    reason: m === 'M' 
      ? 'イチゴや掃除機の考え方は真逆ですが、「村長を完全なる神と崇める」という最強の共通点があるため、最高の相棒になれます。' 
      : '性格や趣味はまるで違いますが、「村長を一定の距離から深く尊敬している」というスタンスが共通しており、干渉しすぎない親友になれます。'
  };
};
