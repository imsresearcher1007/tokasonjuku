export const questions = [
  // WELL-BEING 軸 (W vs A)
  {
    id: 'w_ladder',
    type: 'ladder',
    description: 'それでは、梯子（ハシゴ）を想像してみてください。\nその梯子には、一番下は0、一番上には10と数字が付いています。\n一番上の10があなたにとって最も理想的な生活で、はしごの一番下の段が最悪の生活を表すと考えてください。',
    subQuestions: [
      { id: 'q1', text: 'Q1. あなたは、今現在、はしごのどの段に立っていると感じていますか？' },
      { id: 'q2', text: 'Q2. あなたの想像では、５年後にはどの段に立っていると思いますか？' }
    ]
  },
  // イチゴ軸 (S vs N)
  {
    id: 's1',
    type: 'choice',
    text: 'ショートケーキを食べる時、イチゴはどうする？',
    options: [
      { text: '真っ先に食べる！愛してるから！', type: 'S', weight: 2 },
      { text: '最後までとっておく！大切だから！', type: 'S', weight: 2 },
      { text: '途中で普通に食べる', type: 'N', weight: 1 },
      { text: 'むしろイチゴは避ける', type: 'N', weight: 2 },
    ]
  },
  {
    id: 's2',
    type: 'choice',
    text: 'イチゴ狩りに誘われたら？',
    options: [
      { text: 'テンション爆上がり！絶対行く。', type: 'S', weight: 2 },
      { text: 'まあ、機会があれば...', type: 'S', weight: 1 },
      { text: 'スーパーで買ったほうが安い', type: 'N', weight: 1 },
      { text: '正直行きたくない', type: 'N', weight: 2 },
    ]
  },
  // ダイソン・掃除機軸 (D vs O)
  {
    id: 'd1',
    type: 'choice',
    text: 'メインで使っている、または欲しい掃除機は？',
    options: [
      { text: '絶対ダイソン（Dyson）がいい', type: 'D', weight: 2 },
      { text: 'PanasonicやSHARPなど国産メーカー', type: 'O', weight: 2 },
      { text: 'Makita（マキタ）などの実用重視モデル', type: 'O', weight: 2 },
      { text: 'ルンバなどのロボット掃除機型', type: 'O', weight: 2 },
    ]
  },
  {
    id: 'd2',
    type: 'choice',
    text: '掃除機を選ぶ一番の基準は？',
    options: [
      { text: '圧倒的な吸引力とブランド力', type: 'D', weight: 2 },
      { text: 'デザインとサイクロン技術の凄さ', type: 'D', weight: 1 },
      { text: '軽さ、静かさなどの使い勝手', type: 'O', weight: 1 },
      { text: 'そもそも掃除機にはこだわらない', type: 'O', weight: 2 },
    ]
  },
  // 村長軸 (M vs U)
  {
    id: 'm1',
    type: 'choice',
    text: '村長についてどう思う？',
    options: [
      { text: 'もう神。永遠に一生ついていく。', type: 'M', weight: 2 },
      { text: '最高のカリスマリーダー。本当に大好き。', type: 'M', weight: 1 },
      { text: '尊敬すべき素晴らしい偉人。', type: 'U', weight: 1 },
      { text: 'いつも村のためにありがとう、心から愛しています。', type: 'U', weight: 2 },
    ]
  },
  {
    id: 'm2',
    type: 'choice',
    text: '村長が新しいルールを作りました。',
    options: [
      { text: '村長の言葉は絶対！嬉し泣きしながら従う！', type: 'M', weight: 2 },
      { text: 'さっそく実践させてください！！', type: 'M', weight: 1 },
      { text: 'なんて素晴らしいお考えなんだ。もちろん大賛成です！', type: 'U', weight: 1 },
      { text: 'さすが村長。感謝の念を抱きながらルールを守ります！', type: 'U', weight: 2 },
    ]
  }
];
