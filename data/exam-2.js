/* 예시 문제 은행 2 — 언어와 문학 · 영어 B · 경제 · 역사 · 영어연극
   지문과 문항은 이 가이드북에서 새로 썼습니다. 역사 사료 A·B·C만 실제 역사 문서의 짧은 발췌이며 출처 링크를 붙였습니다.
   에세이형 문항은 guide: [['단계', '내용'], ...] 로 답안 설계를 보여 줍니다. */
window.EXAM_BANK = window.EXAM_BANK || [];
(function () {
  window.EXAM_BANK.push(

  /* ================= 언어와 문학 HL ================= */
  { id: 'll1', s: 'langlit', p: 'P1', lv: ['HL'], topic: '비문학 분석 · 칼럼', marks: 20,
    intro: '실제 HL 시험에서는 유형이 다른 지문 2개를 모두 분석합니다(각 20점). 아래 두 문항을 이어서 135분 안에 써 보세요.',
    text: { title: '편리함의 영수증 (이 문항을 위해 쓴 칼럼)', body: [
      '밤 열한 시, 엄지손가락 하나로 국밥을 불렀다. 도착까지 이십팔 분. 화면 속 오토바이가 골목을 돌 때마다 나는 그것을 구경했다. 게임 같았다.',
      '문이 열리고 닫히는 데는 삼 초가 걸렸다. "맛있게 드세요." 헬멧 속 얼굴은 보지 못했다. 국밥은 뜨거웠고, 뜨거운 국밥 옆에는 플라스틱 그릇 네 개와 숟가락 하나와 비닐봉지 두 장이 남았다.',
      '우리는 영수증을 버린다. 그런데 이 영수증에는 적히지 않은 줄이 있다. 비 오는 날의 과속, 새벽의 분리수거장, 문을 닫은 골목 끝 백반집. 합계란은 비어 있다. 누군가 나중에 채울 것이다.',
      '편리함이 나쁘다는 말이 아니다. 다만 값을 모르고 산 물건을 우리는 싸다고 부른다는 것, 그것을 잊지 않으려 한다. 당신의 어젯밤은 얼마였는가.'
    ] },
    parts: [{ q: '안내 질문: 이 글의 필자는 일상적인 경험을 어떤 방식으로 활용하여 독자가 편리함의 대가를 돌아보게 하는지 분석하시오. (Analyse)', m: 20 }],
    guide: [
      ['논지', '필자는 개인적 일화에서 출발해 "영수증"이라는 중심 은유로 보이지 않는 비용을 드러내고, 마지막 질문으로 책임을 독자에게 넘긴다.'],
      ['본론 1: 구체적 수치와 거리감', '"이십팔 분", "삼 초", "그릇 네 개" 같은 수치는 객관적 기록처럼 보이지만, 사람과의 접촉이 삼 초뿐이라는 사실을 부각한다. "게임 같았다"라는 짧은 문장은 노동을 오락처럼 소비하는 시선을 필자 스스로 드러낸다.'],
      ['본론 2: 영수증 은유와 열거', '"적히지 않은 줄"에 과속, 분리수거장, 문 닫은 가게를 나열하여 노동·환경·지역 경제의 비용을 하나의 목록으로 묶는다. "합계란은 비어 있다"는 아직 치르지 않은 비용을 암시한다.'],
      ['본론 3: 어조와 독자 호명', '"나쁘다는 말이 아니다"로 반발을 줄인 뒤, "나"에서 "우리"로, 다시 "당신"으로 대명사를 옮겨 독자를 관찰자에서 당사자로 바꾼다.'],
      ['결론', '일화, 은유, 호명이 차례로 작용하여 개인의 습관이 사회적 문제로 확장되는 과정을 정리한다.']
    ],
    tip: '"은유를 사용했다"에서 멈추면 식별입니다. 그 기법이 독자의 인식을 어떻게 바꾸는지까지 써야 분석이 됩니다. 기준은 A 이해, B 분석, C 구성, D 언어가 각 5점입니다.' },

  { id: 'll2', s: 'langlit', p: 'P1', lv: ['HL'], topic: '비문학 분석 · 공익 포스터', marks: 20,
    text: { title: '환경 단체의 캠페인 포스터 (이 문항을 위해 만든 설정)', body: [
      '화면 가운데에 커다란 모래시계가 있다. 위쪽 유리 안에는 짙은 초록빛 숲이, 아래쪽 유리 안에는 갈라진 사막이 들어 있다. 위에서 떨어지는 것은 모래가 아니라 나뭇잎이며, 아래에 닿는 순간 모래로 바뀐다.',
      '배경은 비어 있는 흰색이다. 하단에 작은 글씨로 다음 문구가 있다. "시간은 흐르고, 숲은 사라집니다. 당신의 침묵이 모래시계를 뒤집습니다."'
    ] },
    parts: [{ q: '안내 질문: 이 텍스트의 시각적·언어적 선택이 어떻게 긴박감과 책임감을 불러일으키는지 분석하시오. (Analyse)', m: 20 }],
    guide: [
      ['논지', '포스터는 되돌릴 수 없는 시간의 이미지와 2인칭 호명을 결합하여, 환경 파괴를 먼 재난이 아니라 독자가 가담한 사건으로 재구성한다.'],
      ['본론 1: 시각적 은유', '모래시계는 정해진 양의 시간을 뜻한다. 나뭇잎이 모래로 바뀌는 지점을 화면 중앙의 좁은 목에 두어 시선을 변화의 순간에 고정한다.'],
      ['본론 2: 색과 여백', '초록과 황토의 대비는 생명과 상실을 한눈에 비교하게 하고, 빈 배경은 다른 정보를 없애 회피할 곳을 남기지 않는다.'],
      ['본론 3: 문구', '앞 문장은 자연 현상처럼 중립적으로 서술하지만, 뒤 문장은 "당신의 침묵"을 주어로 삼아 행동하지 않음에 행위의 책임을 부여한다.'],
      ['결론', '시각 요소가 긴박감을, 문구가 책임감을 맡아 역할을 나누고 있음을 종합한다.']
    ],
    tip: '시각 텍스트에서는 구도, 시선의 흐름, 여백, 글자 크기도 "작가의 선택"입니다. 보이는 것을 묘사만 하지 말고 배치의 효과를 쓰세요.' },

  { id: 'll3', s: 'langlit', p: 'P2', lv: ['HL'], topic: '문학 작품 비교 에세이 · 4문항 중 1문항 선택', marks: 30,
    parts: [
      { l: '1', q: '학습한 두 작품에서 침묵하거나 말하지 못하는 인물이 어떤 방식으로 의미를 만들어 내는지 비교·대조하시오.', m: 30 },
      { l: '2', q: '학습한 두 작품에서 집 또는 고향이라는 공간이 안정과 억압을 동시에 나타내는 방식을 논하시오.', m: 30 },
      { l: '3', q: '작품의 결말이 갈등을 해결하지 않고 남겨 둘 때 독자에게 미치는 효과를 두 작품을 들어 논하시오.', m: 30 },
      { l: '4', q: '사회의 규범과 충돌하는 개인을 그리는 데 두 작가가 사용한 형식적 장치를 비교·대조하시오.', m: 30 }
    ],
    guideTitle: '4번 문항의 답안 설계 · 『인형의 집』과 『페르세폴리스』를 쓸 경우',
    guide: [
      ['논지', '두 작품 모두 규범에 맞서는 여성을 그리지만, 입센은 무대 위의 말과 소리로 갈등을 외부에서 드러내고, 사트라피는 흑백 그림과 어린 화자의 목소리로 갈등을 내부에서 드러낸다.'],
      ['비교 축 1: 호칭과 목소리', '헬메르가 노라를 "종달새" 같은 애칭으로 부르는 장면과, 마르지가 자신의 말로 사건을 서술하는 칸을 대조한다. 누가 이름 붙일 권한을 갖는지에 주목한다.'],
      ['비교 축 2: 옷과 몸', '노라의 무도회 의상과 마르지의 베일은 모두 사회가 정한 역할을 입는 행위다. 벗거나 바꾸어 입는 순간의 의미를 비교한다.'],
      ['비교 축 3: 떠남', '문이 닫히는 소리로 끝나는 희곡과 공항에서 부모와 헤어지는 장면으로 끝나는 『페르세폴리스』 1권을 비교하여, 떠남이 해방인지 상실인지 논한다.'],
      ['결론', '매체의 차이(무대와 그림)가 저항을 표현하는 방식의 차이로 이어진다는 점을 정리한다.']
    ],
    tip: '작품 하나를 다 쓰고 다음 작품으로 넘어가지 말고, 비교 축마다 두 작품을 함께 다루세요. IO와 HL 에세이에 쓴 작품은 Paper 2에 다시 쓸 수 없습니다. 기준은 A 10점, B 10점, C 5점, D 5점입니다.' },

  /* ================= 영어 B ================= */
  { id: 'en1', s: 'englishb', p: 'P1', lv: ['SL'], topic: 'Writing · choose one task, 250–400 words', marks: 30,
    parts: [
      { l: 'A', q: 'Your school is considering a ban on all single-use plastic. As a student representative, write a text in which you state your position, explain two reasons for it and respond to one likely objection.\n[ Speech / Email / Blog ]', m: 30 },
      { l: 'B', q: 'You recently spent one week without a smartphone. Write a text in which you describe what changed, reflect on the most difficult moment and say whether you would do it again.\n[ Diary entry / Interview / Blog ]', m: 30 },
      { l: 'C', q: 'A group of exchange students will visit your town for the first time. Write a text in which you introduce one local custom, explain why it matters and suggest how visitors can take part respectfully.\n[ Brochure / Letter / News report ]', m: 30 }
    ],
    guideTitle: 'Planning Task A as a speech',
    guide: [
      ['Text type', 'Greet the audience, speak to them directly, use rhetorical questions and end with a call to action. An email to all students would be a weaker choice: you need to move a crowd.'],
      ['Opening', 'Good morning, everyone. How many plastic cups did you touch before first period today?'],
      ['Reasons', 'One reason per paragraph, each with a concrete detail from school life. Link them: "What is more...", "Beyond the cost..."'],
      ['Objection', 'Some of you may say that reusable bottles are inconvenient. I felt the same until the third day.'],
      ['Close', 'Name one action the listeners can take this week, then thank them.']
    ],
    tip: '세 가지 텍스트 유형 가운데 하나를 고르는 것 자체가 평가 대상입니다(Conceptual understanding 6점). 독자, 목적, 맥락에 맞는 유형을 고르고 그 형식을 끝까지 지키세요.' },

  { id: 'en2', s: 'englishb', p: 'P1', lv: ['HL'], topic: 'Writing · choose one task, 450–600 words', marks: 30,
    parts: [
      { l: 'A', q: 'A national newspaper has claimed that learning foreign languages is pointless now that translation software exists. Write a text in which you challenge this claim, using examples and acknowledging what the software does well.\n[ Letter to the editor / Speech / Blog ]', m: 30 },
      { l: 'B', q: 'Your city plans to replace an old market with a shopping centre. Write a text for city councillors in which you analyse the likely effects on residents and recommend a course of action.\n[ Proposal / News report / Review ]', m: 30 },
      { l: 'C', q: 'You have interviewed a grandparent about a tradition that is disappearing. Write a text in which you present what you learned and consider whether the tradition should be preserved.\n[ Article / Diary entry / Brochure ]', m: 30 }
    ],
    guideTitle: 'Planning Task A as a letter to the editor',
    guide: [
      ['Text type', 'Refer to the original article in the first sentence, keep a formal register and sign off. The reader is an editor and, through the editor, the public.'],
      ['Concession', 'Admit early that software helps tourists and speeds up routine work. This makes the later argument more credible.'],
      ['Argument 1', 'Language carries tone and relationship, not only information. Give one example, such as levels of politeness in Korean.'],
      ['Argument 2', 'Learning a language changes the learner: attention, patience, the habit of seeing one idea in two forms.'],
      ['Close', 'Return to the claim and reframe it: the question is not whether machines can translate, but what we lose if we stop trying.']
    ],
    tip: 'HL은 문장의 복잡함보다 일관성에서 차이가 납니다. 양보(concession)와 반박을 연결하는 표현(admittedly, even so, that said)을 두세 번 정확하게 쓰세요.' },

  { id: 'en3', s: 'englishb', p: 'P2', lv: ['SL', 'HL'], sec: 'Listening', topic: 'Experiences · a school radio interview', marks: 6,
    intro: '실제 듣기 영역은 음성 3개, 25점입니다. 여기서는 짧은 음성 하나로 형식을 연습합니다. 음성은 두 번 들을 수 있다고 생각하고 풀어 보세요.',
    audio: [
      ['Host', 'Welcome back to Campus Radio. With me today is Mina, who cycled along the east coast last summer. Mina, was that always the plan?'],
      ['Mina', 'Not at all. I had booked a train ticket. Then my friend sold me her old bike for almost nothing, and I thought, why not?'],
      ['Host', 'How long did it take you?'],
      ['Mina', 'I had hoped to finish in five days, but it rained so hard on day three that I spent a whole day in a village library. So, six in the end.'],
      ['Host', 'That sounds disappointing.'],
      ['Mina', 'It turned out to be the best day. The librarian introduced me to fishermen who had never left the coast. I recorded their stories, and that recording became my school project.'],
      ['Host', 'Any advice for our listeners?'],
      ['Mina', 'Leave some space in your schedule. The things I remember most were never on my list.']
    ],
    parts: [
      { l: '1', q: 'How did Mina originally intend to travel?', m: 1, a: [[1, 'by train']] },
      { l: '2', q: 'How many days did the journey take in total?', m: 1, a: [[1, 'six (days)']] },
      { l: '3', q: 'Where did Mina spend the third day?', m: 1, a: [[1, 'in a (village) library']] },
      { l: '4', q: 'What did the recording become?', m: 1, a: [[1, 'her school project']] },
      { l: '5', q: 'Mina’s attitude to the delay is best described as\nA. angry\nB. grateful\nC. indifferent\nD. embarrassed', m: 1, a: [[1, 'B ("It turned out to be the best day.")']] },
      { l: '6', q: 'What does Mina advise listeners to do?', m: 1, a: [[1, 'leave some space in their schedule (accept: do not plan everything)']] }
    ],
    tip: '처음에 나온 숫자(five days)는 함정으로 자주 쓰입니다. "had hoped", "but", "in the end" 뒤에 나오는 정보를 확인하세요.' },

  { id: 'en4', s: 'englishb', p: 'P2', lv: ['SL'], sec: 'Reading', topic: 'Human ingenuity · magazine article', marks: 8,
    intro: '실제 읽기 영역은 지문 3개, 40점입니다.',
    text: { title: 'The Repair Café (written for this guide)', body: [
      'On the first Saturday of every month, the community hall in Hartfield fills with broken things. There are toasters that no longer toast, lamps with no light and, once, a singing plastic fish. People bring them in, sit down beside a volunteer and try to mend them together.',
      'The café was started by Tom Adeyemi, a retired electrician who was tired of seeing good machines on the pavement. "Most of what we throw away has one small fault," he says. "Finding it takes twenty minutes. Making a new one takes a factory."',
      'Not everything can be saved. About a third of the items leave as broken as they arrived. Yet visitors keep coming back, and Tom thinks he knows why. "They come for the kettle," he says, "but they stay for the conversation."',
      'The idea is spreading. Two nearby towns have opened cafés of their own, and the local school now sends students to learn basic skills. For them, the most surprising lesson is often the simplest: a thing can be opened, and what is inside can be understood.'
    ] },
    parts: [
      { l: '1', q: 'How often does the café take place?', m: 1, a: [[1, 'once a month / on the first Saturday of every month']] },
      { l: '2', q: 'What was Tom’s job before he retired?', m: 1, a: [[1, 'electrician']] },
      { l: '3', q: 'Find the word in the first paragraph that means "repair".', m: 1, a: [[1, 'mend']] },
      { l: '4', q: 'In "Finding it takes twenty minutes", what does "it" refer to?', m: 1, a: [[1, '(one) small fault']] },
      { l: '5', q: 'True or false? Justify with words from the text.\n"Most items cannot be repaired."', m: 2, a: [[2, 'False: "About a third of the items leave as broken as they arrived." (판정과 근거가 모두 맞아야 점수를 받습니다.)']] },
      { l: '6', q: 'According to Tom, why do visitors return?', m: 1, a: [[1, 'for the conversation']] },
      { l: '7', q: 'What do the students find most surprising?', m: 1, a: [[1, 'that a thing can be opened and understood']] }
    ],
    tip: 'True/false 문항은 근거 인용까지 맞아야 점수를 받습니다. 인용은 필요한 부분만 짧게 옮기세요.' },

  { id: 'en5', s: 'englishb', p: 'P2', lv: ['HL'], sec: 'Reading', topic: 'Identities · short fiction', marks: 8,
    intro: 'HL 읽기 영역에는 문학 지문이 포함됩니다.',
    text: { title: 'The Second Name (written for this guide)', body: [
      'At school they called her Grace, because the first teacher had looked at the register, paused, and asked whether there was something shorter. There had been, of course, but her mother’s hand was cold in hers and the room was full of faces, so she had offered the name from the biscuit tin at home.',
      'For eleven years it served. It was a coat borrowed on a wet day and never returned: not hers, not uncomfortable, and in time a little worn at the elbows. She won prizes in it. She was scolded in it. Once, at a bus stop, a boy said it as though it were made of glass.',
      'It was her grandmother, visiting, who refused. "Who is this Grace?" she asked, setting down two bowls. "I have cooked for Eun-hye." And the girl, who had answered to the other name that very morning without a flicker, found that she could not lift her spoon.'
    ] },
    parts: [
      { l: '1', q: 'Why did the teacher ask for "something shorter"? Infer from the text.', m: 1, a: [[1, 'because she could not, or did not want to, pronounce the girl’s Korean name']] },
      { l: '2', q: 'Where did the name "Grace" come from?', m: 1, a: [[1, 'from a biscuit tin at home']] },
      { l: '3', q: 'Explain the comparison of the name to "a coat borrowed on a wet day and never returned".', m: 2, a: [[1, 'It was taken for a practical reason, in a moment of need.'], [1, 'It became familiar with use, but never truly belonged to her.']] },
      { l: '4', q: 'What does "as though it were made of glass" suggest about the boy?', m: 1, a: [[1, 'he said the name with great care / tenderness']] },
      { l: '5', q: 'Which phrase shows that the girl was used to being called Grace?', m: 1, a: [[1, '"without a flicker"']] },
      { l: '6', q: 'Why can the girl not lift her spoon? Refer to the final paragraph.', m: 2, a: [[1, 'Her grandmother has named her true identity by saying she cooked for Eun-hye.'], [1, 'She suddenly recognises what she has given up, and is overcome by emotion.']] }
    ],
    tip: 'HL 문학 지문은 사실 확인보다 추론과 비유의 해석을 묻습니다. 비유가 나오면 두 대상의 공통점을 한 문장으로 바꾸어 말해 보세요.' },

  { id: 'en6', s: 'englishb', p: 'IO', lv: ['SL', 'HL'], topic: 'Individual oral · SL photo / HL extract', marks: 30,
    parts: [
      { l: 'SL', q: 'Theme: Social organization. The photograph shows an early-morning subway carriage. Almost every passenger is looking down at a phone; no one is looking at anyone else. Describe the photograph, relate it to the theme and be ready to discuss it.', m: 30 },
      { l: 'HL', q: 'Take an extract (up to 300 words) from a literary work you have studied, in which a character must choose between the expectations of a community and a personal wish. Place it in the work, explain what it shows and be ready to discuss the work and one course theme.', m: 30 }
    ],
    guideTitle: 'A structure for the 3–4 minute presentation',
    guide: [
      ['0:00 – 0:40', 'Describe what you can see (SL) or place the extract in the work (HL). Use precise vocabulary, not a list.'],
      ['0:40 – 2:00', 'Interpret. "What strikes me is..." Move from detail to meaning.'],
      ['2:00 – 3:15', 'Connect to the theme and to your own culture: compare the subway in Daegu or Seoul with another place.'],
      ['3:15 – 4:00', 'Close with a view the teacher can question. A clear opinion makes the discussion easier for you.']
    ],
    tip: '외운 티가 나면 감점될 수 있습니다. 문장 전체가 아니라 연결 표현과 핵심 단어만 준비하세요.' },

  /* ================= 경제 ================= */
  { id: 'ec1', s: 'economics', p: 'P1', lv: ['SL', 'HL'], topic: 'Unit 2 미시경제 · 시장 실패', marks: 25,
    parts: [
      { l: 'a', q: '정부가 담배와 같은 비가치재(demerit good)에 간접세를 부과하는 이유를 설명하시오. (Explain)', m: 10 },
      { l: 'b', q: '실제 사례를 들어, 비가치재의 소비를 줄이는 수단으로서 간접세의 효과를 평가하시오. (Evaluate)', m: 15 }
    ],
    guide: [
      ['(a) 정의', '비가치재, 간접세, 소비의 부정적 외부효과를 각각 한 문장으로 정의한다.'],
      ['(a) 그래프', '사회적 한계편익(MSB)이 사적 한계편익(MPB)보다 낮은 그래프를 그린다. 시장 균형 소비량이 사회적 최적량보다 많고, 그 사이가 후생 손실이다.'],
      ['(a) 설명', '세금만큼 공급 곡선이 위로 이동하여 가격이 오르고 소비량이 최적량에 가까워진다. 동시에 조세 수입이 생긴다.'],
      ['(b) 효과적인 측면', '가격 신호를 통해 작동하고, 조세 수입을 금연 치료나 교육에 쓸 수 있다.'],
      ['(b) 한계', '수요가 비탄력적이면 소비량 감소가 작다. 저소득층의 부담 비율이 큰 역진성이 있다. 밀수가 늘 수 있고, 외부 비용을 정확히 측정하기 어렵다.'],
      ['(b) 결론', '단기에는 세수 효과가, 장기에는 소비 감소 효과가 커진다고 판단하고, 교육·광고 규제와 함께 쓸 때 더 효과적이라는 결론을 근거와 함께 제시한다. 실제 국가의 사례 하나를 반드시 넣는다.']
    ],
    afig: { t: 'econ', k: 'demerit' },
    tip: '(b)는 실제 사례(real-world example)가 없으면 상위 점수대에 들어갈 수 없습니다. 국가, 시기, 정책 이름을 특정해서 쓰세요.' },

  { id: 'ec2', s: 'economics', p: 'P1', lv: ['SL', 'HL'], topic: 'Unit 3 거시경제 · 통화 정책', marks: 25,
    parts: [
      { l: 'a', q: '중앙은행의 기준금리 인상이 물가 상승률을 낮추는 과정을 설명하시오. (Explain)', m: 10 },
      { l: 'b', q: '실제 사례를 들어, 물가 안정을 위해 통화 정책이 재정 정책보다 효과적인지 논하시오. (Discuss)', m: 15 }
    ],
    guide: [
      ['(a) 정의', '물가 상승률, 긴축적 통화 정책, 총수요(AD)를 정의한다.'],
      ['(a) 전달 경로', '금리 인상 → 대출 비용 상승과 저축 유인 증가 → 소비와 투자 감소 → AD 왼쪽 이동. 통화 가치가 오르면 순수출도 줄어든다.'],
      ['(a) 그래프', 'AD/AS 그래프에서 AD가 왼쪽으로 이동하고 물가 수준과 실질 GDP가 함께 낮아지는 것을 표시한다.'],
      ['(b) 통화 정책의 장점', '결정이 빠르고, 정치적 압력에서 상대적으로 독립적이며, 조금씩 조정하고 되돌릴 수 있다.'],
      ['(b) 한계와 대안', '효과가 나타나기까지 시차가 있다. 공급 측 요인으로 생긴 인플레이션에는 효과가 작고 실업을 늘린다. 재정 정책은 특정 부문을 겨냥할 수 있으나 지출 삭감과 증세는 정치적으로 어렵다.'],
      ['(b) 결론', '인플레이션의 원인(수요 견인인지 비용 인상인지)에 따라 답이 달라진다는 기준을 세우고 판단한다.']
    ],
    tip: 'Discuss는 양쪽을 나열하라는 뜻이 아닙니다. 어떤 조건에서 어느 쪽이 나은지 기준을 세워 결론을 내리세요.' },

  { id: 'ec3', s: 'economics', p: 'P2', lv: ['SL', 'HL'], topic: '자료 분석 · 가상 국가 아레나', marks: 40,
    text: { title: '자료: 아레나 경제 동향 (가상 국가)', body: [
      '커피 수출에 의존하는 아레나는 지난해 세계 커피 가격 하락으로 수출 수입이 크게 줄었다. 통화인 아렌의 가치도 하락하여, 수입 연료와 비료의 가격이 올랐다.',
      '정부는 농가를 돕기 위해 커피에 최저 가격을 설정하고 남는 물량을 사들이고 있다. 재무부는 이 비용이 교육 예산을 압박한다고 우려한다. 한편 관광업 협회는 통화 가치 하락 이후 외국인 방문객이 늘었다고 밝혔다.',
      '중앙은행은 물가를 잡기 위해 금리 인상을 검토하고 있으나, 실업률이 이미 오르고 있어 신중한 태도를 보이고 있다.'
    ] },
    fig: { t: 'table', head: ['지표', '2024', '2025'], rows: [['명목 GDP (십억 아렌)', '500', '540'], ['GDP 디플레이터', '100', '105'], ['실업률 (%)', '5.2', '6.1'], ['1아렌당 달러', '0.80', '0.72']], cap: '이 문항을 위해 만든 가상 데이터' },
    parts: [
      { l: 'a(i)', q: '명목 GDP를 정의하시오. (Define)', m: 2, a: [[2, '일정 기간 한 나라 안에서 생산된 최종 재화와 서비스의 가치를 그해의 가격으로 나타낸 것 (핵심 요소가 하나 빠지면 1점)']] },
      { l: 'a(ii)', q: '최저 가격(price floor)을 정의하시오. (Define)', m: 2, a: [[2, '정부가 균형 가격보다 높게 정하여, 그 아래로 거래할 수 없게 한 법정 가격']] },
      { l: 'b(i)', q: '2025년의 실질 GDP 성장률을 구하시오. (Calculate)', m: 3, a: [[1, '실질 GDP = 540 ÷ 105 × 100'], [1, '= 514.3 (십억 아렌)'], [1, '(514.3 − 500) ÷ 500 × 100 = 2.86%']] },
      { l: 'b(ii)', q: '아렌의 가치 변화율을 구하시오. (Calculate)', m: 2, a: [[1, '(0.72 − 0.80) ÷ 0.80 × 100'], [1, '−10% (10% 하락)']] },
      { l: 'c', q: '수요·공급 그래프를 이용하여 커피 최저 가격이 초과 공급을 만드는 이유를 설명하시오. (Explain)', m: 4, a: [[2, '그래프: 균형 가격 위의 최저 가격선, 수요량과 공급량의 차이 표시'], [2, '설명: 높은 가격에서 공급량은 늘고 수요량은 줄어 초과 공급이 생기며, 가격을 유지하려고 정부가 사들임']] },
      { l: 'd', q: 'AD/AS 그래프를 이용하여 수입 연료 가격 상승이 물가 수준에 미치는 영향을 설명하시오. (Explain)', m: 4, a: [[2, '그래프: 단기 총공급(SRAS) 왼쪽 이동, 물가 수준 상승, 실질 GDP 감소'], [2, '설명: 생산 비용이 올라 모든 물가 수준에서 공급량이 줄어듦']] },
      { l: 'e', q: '외환 시장 그래프를 이용하여 커피 수출 감소가 아렌의 가치를 낮추는 과정을 설명하시오. (Explain)', m: 4, a: [[2, '그래프: 아렌 수요 곡선 왼쪽 이동, 환율 하락'], [2, '설명: 외국 구매자가 커피를 살 때 필요한 아렌이 줄어 아렌의 수요가 감소']] },
      { l: 'f', q: '그래프를 이용하여 통화 가치 하락이 관광 수입을 늘린 이유를 설명하시오. (Explain)', m: 4, a: [[2, '그래프: 아레나 관광 서비스의 수요 곡선 오른쪽 이동'], [2, '설명: 외국인에게 아레나 여행이 상대적으로 싸져서 방문객과 지출이 늘어남']] },
      { l: 'g', q: '자료와 경제학 지식을 이용하여 커피 최저 가격 제도가 이해관계자에게 미치는 영향을 평가하시오. (Evaluate)', m: 15, a: [[15, '농가(소득 증가, 단 대농에게 유리), 소비자(높은 가격), 정부(매입·보관 비용과 교육 예산의 기회비용), 환경(과잉 생산), 외국 생산자를 나누어 다룹니다. 단기와 장기를 비교하고 직접 소득 지원이나 작물 다변화 같은 대안과 견주어 판단하며, 자료를 두 번 이상 인용합니다.']] }
    ],
    tip: '(g)는 자료를 직접 인용해야 합니다. "교육 예산을 압박한다"처럼 자료의 표현을 끌어와 기회비용 개념과 연결하세요.' },

  { id: 'ec4', s: 'economics', p: 'P3', lv: ['HL'], topic: '정책 분석 · 설탕 음료세', marks: 30,
    stem: '어떤 나라의 설탕 음료 시장에서 수요 함수는 $Q_d=120-2P$, 공급 함수는 $Q_s=-20+2P$ 입니다. ($P$ 는 달러, $Q$ 는 하루 천 병) 정부가 한 병당 10달러의 종량세를 검토하고 있습니다.',
    parts: [
      { l: 'a(i)', q: '균형 가격과 균형 거래량을 구하시오. (Calculate)', m: 2, a: [[1, '$120-2P=-20+2P$ 에서 $P=35$'], [1, '$Q=50$ (천 병)']] },
      { l: 'a(ii)', q: '세금 부과 후 소비자 가격, 거래량, 생산자가 받는 가격을 구하시오. (Calculate)', m: 3, a: [[1, '새 공급 함수 $Q_s=-20+2(P-10)=-40+2P$, 소비자 가격 $P=40$'], [1, '$Q=40$ (천 병)'], [1, '생산자가 받는 가격 $30$']] },
      { l: 'a(iii)', q: '하루 조세 수입을 구하시오. (Calculate)', m: 1, a: [[1, '$10\\times40=400$ (천 달러)']] },
      { l: 'a(iv)', q: '소비자와 생산자가 부담하는 세금의 크기를 각각 구하시오. (Calculate)', m: 2, a: [[1, '소비자 $(40-35)\\times40=200$ (천 달러)'], [1, '생산자 $(35-30)\\times40=200$ (천 달러)']] },
      { l: 'a(v)', q: '소비자 잉여의 변화를 구하시오. (Calculate)', m: 3, a: [[1, '전: $\\frac12\\times50\\times(60-35)=625$'], [1, '후: $\\frac12\\times40\\times(60-40)=400$'], [1, '$225$ (천 달러) 감소']] },
      { l: 'a(vi)', q: '외부효과를 고려하지 않을 때의 사중 손실을 구하시오. (Calculate)', m: 2, a: [[1, '$\\frac12\\times10\\times(50-40)$'], [1, '$50$ (천 달러)']] },
      { l: 'a(vii)', q: '가격이 35달러에서 40달러로 오를 때 수요의 가격탄력성을 구하고 의미를 쓰시오. (Calculate, interpret)', m: 3, a: [[1, '$\\%\\Delta Q=-20\\%,\\ \\%\\Delta P=14.3\\%$'], [1, '$-1.4$'], [1, '탄력적이므로 세금이 소비량을 비교적 크게 줄입니다.']] },
      { l: 'a(viii)', q: '설탕 음료 소비에 부정적 외부효과가 있다면 (vi)의 값을 사회적 손실로 볼 수 없는 이유를 설명하시오. (Explain)', m: 4, a: [[1, '세금 전에는 사회적 한계편익이 가격보다 낮은 물량까지 소비되고 있었습니다.'], [1, '즉 이미 과소비에 따른 후생 손실이 있었습니다.'], [1, '세금이 거래량을 사회적 최적량에 가깝게 줄입니다.'], [1, '따라서 순효과는 외부 비용의 감소분과 비교해야 하며, 사회 후생이 늘어날 수 있습니다.']] },
      { l: 'b', q: '위 계산과 경제학 지식을 이용하여, 이 정부가 설탕 음료 소비를 줄이기 위해 도입할 정책을 추천하시오. (Recommend)', m: 10, a: [[10, '정책 하나를 분명히 추천합니다. (a)의 값(거래량 20% 감소, 조세 수입 400천 달러)을 근거로 쓰고, 이해관계자별 영향, 역진성, 대체재로의 이동, 다른 정책(성분 규제, 교육, 표시제)과의 비교를 거쳐 조건부 결론을 냅니다.']] }
    ],
    afig: { t: 'econ', k: 'tax' },
    tip: 'Paper 3의 (b)는 계산 결과를 근거로 다시 써야 높은 점수를 받습니다. 숫자 없는 일반론은 중간 점수대에 머뭅니다.' },

  { id: 'ec5', s: 'economics', p: 'P3', lv: ['HL'], topic: '정책 분석 · 케인스 승수', marks: 8,
    intro: '실제 Paper 3 문항의 일부 형태로, 짧게 연습하는 문항입니다.',
    stem: '한계소비성향(MPC)이 0.75인 나라에서 정부가 400억 원의 지출 증가를 검토하고 있습니다. 이 나라는 이미 완전 고용 산출량에 가깝습니다.',
    parts: [
      { l: 'a', q: '케인스 승수의 값을 구하시오. (Calculate)', m: 2, a: [[1, '$\\dfrac{1}{1-\\mathrm{MPC}}$'], [1, '$4$']] },
      { l: 'b', q: '예상되는 총수요의 최종 증가분을 구하시오. (Calculate)', m: 2, a: [[1, '$400\\times4$'], [1, '1,600억 원']] },
      { l: 'c', q: '이 정책을 추천할지 판단하고 근거를 쓰시오. (Recommend)', m: 4, a: [[1, '추천하지 않는다는 입장을 분명히 밝힙니다.'], [1, '완전 고용에 가까우면 AD 증가가 실질 GDP보다 물가를 올립니다.'], [1, '금리 상승으로 민간 투자가 줄어드는 구축 효과가 생길 수 있습니다.'], [1, '대안(공급 측 정책)이나 추천이 바뀌는 조건(경기 침체)을 제시합니다.']] }
    ] },

  /* ================= 역사 ================= */
  { id: 'hi1', s: 'history', p: 'P1', lv: ['SL', 'HL'], topic: '지정 주제 3 · 세계 대전으로의 이행 (일본의 팽창)', marks: 24,
    intro: '실제 시험처럼 사료 4개로 문항 4개에 답합니다. 60분이 주어집니다.',
    sources: [
      { n: 'A', by: '헨리 스팀슨 미국 국무장관이 일본과 중국 정부에 보낸 각서, 1932년 1월 7일', body: '미국 정부는 어떠한 사실상의 상황도 그 합법성을 인정할 수 없으며, 중국에서 미국의 조약상 권리를 침해할 수 있는 조약이나 협정도 인정할 의사가 없다. […] 또한 1928년 8월 27일 파리 조약의 의무에 어긋나는 수단으로 만들어진 어떠한 상황, 조약, 협정도 인정하지 않을 것이다.', link: 'https://history.state.gov/historicaldocuments/frus1932v03/d10', ln: '미국 국무부 역사실' },
      { n: 'B', by: '국제연맹 조사위원회 보고서(리튼 보고서), 1932년 10월 공표', body: '그날 밤 일본군의 군사 작전은 정당한 자위의 조치로 볼 수 없다. 그렇다고 해서 위원회가 현지 장교들이 자위를 위해 행동하고 있다고 생각했을 가능성까지 배제하는 것은 아니다.', link: 'https://www.loc.gov/item/2021666890', ln: '미국 의회도서관' },
      { n: 'C', by: '우치다 야스야 일본 외무대신의 국제연맹 탈퇴 통고, 1933년 3월 27일. 당시 신문 보도 요지', body: '연맹의 다수는 극동 문제의 해결을 구하면서, 평화를 확보하는 일보다 적용할 수 없는 공식을 지키는 일을 더 중시했다. 이에 일본은 연맹 규약과 다른 조약의 해석을 둘러싼 견해 차이가 좁혀질 수 없음을 깨달았으며, 더 이상의 협력은 어렵다고 믿는다.', link: 'https://paperspast.natlib.govt.nz/newspapers/NZH19330329.2.86', ln: 'New Zealand Herald, 1933년 3월 29일' },
      { n: 'D', by: '이 가이드북에서 정리한 연표', table: { head: ['날짜', '사건'], rows: [['1931년 9월 18일', '류탸오후 사건, 만주사변 시작'], ['1932년 3월 1일', '만주국 수립 선포'], ['1932년 10월', '리튼 보고서 공표'], ['1933년 2월 24일', '연맹 총회가 보고서 채택 (찬성 42, 반대 1, 기권 1)'], ['1933년 3월 27일', '일본, 연맹 탈퇴 통고']] } }
    ],
    parts: [
      { l: '1(a)', q: '사료 B에 따르면, 위원회는 9월 18일 밤의 일본군 행동을 어떻게 판단했습니까?', m: 3, a: [[1, '정당한 자위의 조치로 보지 않았습니다.'], [1, '단, 현지 장교들이 자위라고 믿었을 가능성은 열어 두었습니다.'], [1, '군사 작전의 정당성과 장교 개인의 인식을 구분했습니다.']] },
      { l: '1(b)', q: '사료 D는 국제연맹의 대응에 대해 무엇을 시사합니까?', m: 2, a: [[1, '사건에서 총회 결정까지 약 17개월이 걸려 대응이 느렸습니다.'], [1, '그 사이 만주국이 세워져 현실을 되돌리지 못했습니다.']] },
      { l: '2', q: '출처, 목적, 내용을 근거로 만주 위기를 연구하는 역사가에게 사료 C가 갖는 가치와 한계를 분석하시오.', m: 4, a: [[1, '가치(출처): 외무대신 명의의 공식 통고이므로 일본 정부의 공식 입장을 보여 줍니다.'], [1, '가치(내용): 규약의 해석 차이를 탈퇴 명분으로 삼았음을 알 수 있습니다.'], [1, '한계(목적): 탈퇴를 정당화하려는 외교 문서이므로 책임을 연맹에 돌립니다.'], [1, '한계(출처): 신문이 전보로 받아 요약한 것이므로 원문의 표현이나 맥락이 빠졌을 수 있습니다.']] },
      { l: '3', q: '만주 위기에 대한 태도를 중심으로 사료 A와 사료 C를 비교·대조하시오.', m: 6, a: [[2, '공통점: 둘 다 조약의 해석을 근거로 자기 입장을 정당화하고, 둘 다 상대에게 직접적인 군사 행동을 예고하지 않습니다.'], [2, '차이점: A는 조약 위반의 결과를 인정하지 않겠다고 하고, C는 조약을 그대로 적용할 수 없다고 주장합니다.'], [2, '차이점: A는 위반의 책임을 무력을 쓴 쪽에, C는 연맹의 다수 국가에 둡니다. (사료를 번갈아 인용하며 연결)']] },
      { l: '4', q: '사료와 자신의 지식을 이용하여 "만주 위기에 대한 국제 사회의 대응은 실패했다"는 주장을 평가하시오.', m: 9, a: [[3, '실패의 근거: 경제·군사 제재 없음(A), 늦은 결정(D), 일본의 탈퇴(C)'], [3, '반론: 불인정 원칙이 세워졌고(A), 객관적 조사가 이루어졌으며(B), 회원국 대다수가 찬성했습니다(D)'], [3, '자신의 지식: 대공황, 영국과 프랑스의 우선순위, 미국과 소련이 연맹 회원국이 아니었던 점. 사료와 지식을 묶어 판단을 내립니다.']] }
    ],
    tip: '2번에서 "1차 사료라서 신뢰할 수 있다"는 일반론은 점수를 받지 못합니다. 4번은 사료 인용과 자신의 지식이 모두 있어야 상위 점수대에 들어갑니다.' },

  { id: 'hi2', s: 'history', p: 'P2', lv: ['SL', 'HL'], topic: '세계사 주제 · 서로 다른 주제에서 2편', marks: 15,
    intro: '실제 시험은 90분 동안 서로 다른 주제에서 한 편씩, 총 2편(각 15점)을 씁니다.',
    parts: [
      { l: '주제 10', q: '권위주의 국가 하나를 골라, 지도자가 권력을 유지하는 데 강압보다 선전이 더 중요했다는 주장을 평가하시오. (Evaluate)', m: 15 },
      { l: '주제 11', q: '서로 다른 지역에서 일어난 20세기 전쟁 두 개의 원인을 비교·대조하시오. (Compare and contrast)', m: 15 },
      { l: '주제 11', q: '제1차 세계대전의 발발에서 동맹 체제가 가장 결정적인 원인이었다는 주장에 어느 정도 동의합니까? (To what extent)', m: 15 },
      { l: '주제 12', q: '냉전 위기 하나를 골라, 그것이 초강대국 관계에 미친 영향을 검토하시오. (Examine)', m: 15 }
    ],
    guideTitle: '세 번째 문항의 답안 설계 · 동맹 체제와 제1차 세계대전',
    guide: [
      ['논지', '동맹 체제는 지역 분쟁이 유럽 전쟁으로 번지는 속도와 범위를 결정했지만, 강대국이 위험을 감수하게 만든 원인은 아니었다.'],
      ['지지 근거', '1914년 7월 28일 오스트리아-헝가리의 선전포고, 러시아의 총동원령(7월 30일), 독일의 대러 선전포고(8월 1일)와 대프랑스 선전포고(8월 3일)로 이어진 연쇄.'],
      ['반론 1', '이탈리아는 삼국 동맹의 일원이었지만 1914년에 중립을 선언했다. 동맹이 참전을 자동으로 만들지는 않았다.'],
      ['반론 2', '군사 계획과 군비 경쟁: 슐리펜 계획은 외교적 시간을 없앴고, 영국의 참전 명분은 벨기에 중립 침범이었다.'],
      ['역사가의 해석', '독일의 책임을 강조한 프리츠 피셔와, 여러 나라의 공동 책임에 주목한 크리스토퍼 클라크를 대비한다.'],
      ['결론', '"어느 정도"에 답한다. 동맹은 확산의 조건이었고, 결정은 각국 정부의 선택이었다.']
    ],
    tip: '역사가 이름을 나열하는 것만으로는 점수가 되지 않습니다. 해석이 왜 다른지, 어느 쪽이 증거와 더 맞는지 판단하세요.' },

  { id: 'hi3', s: 'history', p: 'P3', lv: ['HL'], topic: '지역사 심화 · 아시아·오세아니아사 예시', marks: 15,
    intro: '실제 시험은 150분 동안 3편(각 15점)을 씁니다.',
    parts: [
      { l: '1', q: '1945~1952년 점령 정책이 전후 일본의 경제 회복에 가장 중요한 요인이었다는 주장에 어느 정도 동의합니까? (To what extent)', m: 15 },
      { l: '2', q: '1946~1949년 중국 국공 내전에서 공산당이 승리한 이유를 검토하시오. (Examine)', m: 15 },
      { l: '3', q: '한국 전쟁이 동아시아의 국제 관계에 미친 영향을 평가하시오. (Evaluate)', m: 15 }
    ],
    guideTitle: '첫 번째 문항의 답안 설계 · 일본의 전후 회복',
    guide: [
      ['논지', '점령 정책은 회복의 제도적 토대를 만들었지만, 성장의 속도를 바꾼 계기는 한국 전쟁의 특수였다.'],
      ['점령 정책의 기여', '농지 개혁으로 농촌의 구매력 확대, 재벌 해체와 노동 개혁, 1949년 닷지 라인에 따른 재정 균형과 고정 환율(1달러 360엔).'],
      ['점령 정책의 한계', '닷지 라인은 물가를 잡았으나 불황을 불렀다. 냉전이 심해지면서 재벌 해체는 완화되었다.'],
      ['다른 요인', '1950년 이후 미군의 물자 조달, 전쟁 이전부터 쌓인 산업 기술과 인력, 1949년에 세워진 통상산업성의 산업 정책.'],
      ['결론', '단기 회복은 전쟁 특수, 장기 성장은 제도와 국내 역량으로 나누어 판단한다.']
    ],
    tip: 'Paper 3은 Paper 2보다 좁고 깊은 지식을 요구합니다. 문단마다 구체적인 연도, 정책 이름, 결과를 하나씩 넣으세요.' },

  /* ================= 영어연극 (지필 시험 없음) ================= */
  { id: 'th1', s: 'theatre', p: 'CP', lv: ['SL'], topic: 'Collaborative Project · 창작극', marks: 24,
    parts: [{ q: 'Working in a group, create an original piece of theatre (7–10 minutes) from the starting point "a photograph with one person cut out". Explain how you would develop the piece, and how you would record your own contribution in the project report.', m: 24 }],
    guide: [
      ['Starting point', 'List questions the photograph raises: who was removed, by whom, and who still looks at it? Each member brings one response in movement, text or sound.'],
      ['Intention', 'State it in one sentence, for example: "We want the audience to feel complicit in forgetting someone."'],
      ['Exploration', 'Try one image in three ways, then keep a note of what the audience of classmates actually saw, not what you hoped they saw.'],
      ['Decisions', 'An empty chair stays lit throughout. The actors avoid it without explaining why until the final scene.'],
      ['Project report', 'Use "I" for your contribution and "we" for group decisions. Pair each photo with one decision and its effect.']
    ],
    tip: '보고서에는 결과보다 과정이 필요합니다. 공연에서 자신이 기여한 부분을 영상의 시각과 함께 짚고, 버린 아이디어와 버린 이유도 적어 두세요.' },
  { id: 'th2', s: 'theatre', p: 'RP', lv: ['SL'], topic: 'Research Presentation · 공연 관습', marks: 24,
    parts: [{ q: 'Commedia dell’arte: research the physical convention of the servant character Arlecchino (posture, centre of gravity, lazzi). Plan a 15-minute presentation in which you explain, demonstrate and apply it to one moment of theatre.', m: 24 }],
    guide: [
      ['0–5 min · The tradition', 'Italian touring companies from the 16th century, outdoor stages, masks. Explain why a masked actor needs a large, readable body.'],
      ['5–10 min · Practical exploration', 'Demonstrate the low centre of gravity, bent knees and quick changes of direction. Name what each part of the body does, then perform one short moment, such as a hungry servant finding a single grape.'],
      ['10–15 min · Reflection on learning', 'Explain what your own body learned and what remained difficult. Compare the convention with another tradition you know, for example the servant Malttugi in Korean mask dance.']
    ],
    tip: '유명한 공연을 흉내 내는 것이 아니라, 관습 하나를 몸으로 설명하는 과제입니다. 출처는 화면에 바로 표시하세요.' },
  { id: 'th3', s: 'theatre', p: 'PP', lv: ['SL'], topic: 'Production Proposal · 연출 기획', marks: 20,
    parts: [{ q: 'Choose a published play you have not previously studied. Present your vision for staging the entire play, and explain how you would stage one specific moment to realise it. As a practice task, use the final moment of Ibsen’s A Doll’s House, when Nora leaves.', m: 20 }],
    guide: [
      ['Intention', 'The audience should feel release and loneliness at the same time.'],
      ['Lighting', 'The warm side light of the living room narrows as Nora moves. When the door opens, cold light enters from outside and reaches Helmer, not Nora.'],
      ['Sound', 'Remove the ticking clock three seconds before the door closes. The silence makes the slam heavier.'],
      ['Space', 'The furniture is slightly too small, so that Nora has never quite fitted the room.'],
      ['Effect', 'Explain what the audience notices, in what order, and what they are likely to feel.']
    ],
    tip: '실제 과제에는 수업에서 다룬 적이 없는 희곡을 골라야 합니다. 『인형의 집』은 언어와 문학에서 배우는 작품일 수 있으니 연습용으로만 쓰세요.' }
  );
})();
