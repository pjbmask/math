/**
 * 한자 퀴즈 문제 은행 (Hanja Question Bank)
 *
 * 사용법:
 *   <script src="question_bank_hanja.js"></script>
 *   const picked = pickHanjaQuestions({ difficulty: 'easy', count: 10 });
 *
 * 구조:
 *   difficulty: 'easy'(초급) | 'medium'(중급) | 'hard'(고급)
 *   category:   'nature' | 'numbers' | 'direction' | 'people' | 'body' |
 *               'school' | 'colors' | 'time' | 'country' | 'language' |
 *               'virtue' | 'life' | 'idiom' | 'advanced' | 'radical' | 'classical'
 *   hanja:      문제에 크게 표시할 한자 (선택)
 *   text:       문제 전체 텍스트
 *   choices:    보기 4개 배열
 *   answer:     정답 인덱스 (0~3)
 *   detail:     정답 해설
 *   tags:       검색용 키워드 배열
 */

const HANJA_QUESTIONS = [

  // ═══════════════════════════════════════════════
  //  초급 (EASY) — 30문제
  // ═══════════════════════════════════════════════

  {
    id: 'e001', difficulty: 'easy', category: 'nature',
    hanja: '山',
    text: '山\n이 한자의 뜻은 무엇인가요?',
    choices: ['바다', '강', '뫼/산', '들판'],
    answer: 2,
    detail: '山(산) — 산봉우리 세 개가 솟아있는 모양을 본뜬 글자예요!',
    tags: ['山', '산', '자연', '뫼']
  },
  {
    id: 'e002', difficulty: 'easy', category: 'nature',
    hanja: '水',
    text: '水\n이 한자의 뜻은 무엇인가요?',
    choices: ['불', '물', '바람', '구름'],
    answer: 1,
    detail: '水(수) — 물이 흐르는 모양을 본뜬 글자예요! "물 수".',
    tags: ['水', '수', '자연', '물']
  },
  {
    id: 'e003', difficulty: 'easy', category: 'nature',
    hanja: '火',
    text: '火\n이 한자의 뜻은 무엇인가요?',
    choices: ['흙', '불', '쇠', '나무'],
    answer: 1,
    detail: '火(화) — 불꽃이 타오르는 모양을 본뜬 글자예요! "불 화".',
    tags: ['火', '화', '자연', '불']
  },
  {
    id: 'e004', difficulty: 'easy', category: 'nature',
    hanja: '木',
    text: '木\n이 한자의 뜻은 무엇인가요?',
    choices: ['숲', '나무', '잎', '꽃'],
    answer: 1,
    detail: '木(목) — 나무의 줄기·뿌리·가지를 나타낸 글자예요! "나무 목".',
    tags: ['木', '목', '자연', '나무']
  },
  {
    id: 'e005', difficulty: 'easy', category: 'nature',
    hanja: '土',
    text: '土\n이 한자의 뜻은 무엇인가요?',
    choices: ['돌', '흙', '모래', '먼지'],
    answer: 1,
    detail: '土(토) — 땅 위에 흙이 쌓인 모양을 본뜬 글자예요! "흙 토".',
    tags: ['土', '토', '자연', '흙']
  },
  {
    id: 'e006', difficulty: 'easy', category: 'nature',
    hanja: '日',
    text: '日\n이 한자의 뜻은 무엇인가요?',
    choices: ['달', '별', '날/해', '구름'],
    answer: 2,
    detail: '日(일) — 태양의 둥근 모양을 본뜬 글자예요! "날 일" 또는 "해 일".',
    tags: ['日', '일', '자연', '해', '날']
  },
  {
    id: 'e007', difficulty: 'easy', category: 'nature',
    hanja: '月',
    text: '月\n이 한자의 뜻은 무엇인가요?',
    choices: ['별', '달', '해', '하늘'],
    answer: 1,
    detail: '月(월) — 초승달 모양을 본뜬 글자예요! "달 월".',
    tags: ['月', '월', '자연', '달']
  },
  {
    id: 'e008', difficulty: 'easy', category: 'nature',
    hanja: '天',
    text: '天\n이 한자의 뜻은 무엇인가요?',
    choices: ['땅', '하늘', '구름', '바람'],
    answer: 1,
    detail: '天(천) — 사람 위의 공간, 즉 하늘을 뜻하는 글자예요! "하늘 천".',
    tags: ['天', '천', '자연', '하늘']
  },
  {
    id: 'e009', difficulty: 'easy', category: 'nature',
    hanja: '地',
    text: '地\n이 한자의 뜻은 무엇인가요?',
    choices: ['하늘', '물', '땅', '바람'],
    answer: 2,
    detail: '地(지) — 대지(땅)를 뜻하는 글자예요! "땅 지".',
    tags: ['地', '지', '자연', '땅']
  },
  {
    id: 'e010', difficulty: 'easy', category: 'numbers',
    hanja: '一',
    text: '一\n이 한자의 음(소리)은 무엇인가요?',
    choices: ['이', '일', '삼', '사'],
    answer: 1,
    detail: '一(일) — 가로 선 하나로 "하나"를 표현해요! "한 일".',
    tags: ['一', '일', '숫자', '하나']
  },
  {
    id: 'e011', difficulty: 'easy', category: 'numbers',
    hanja: '三',
    text: '三\n이 한자의 뜻은 무엇인가요?',
    choices: ['하나', '둘', '셋', '넷'],
    answer: 2,
    detail: '三(삼) — 가로 선 세 개로 "셋"을 표현한 글자예요!',
    tags: ['三', '삼', '숫자', '셋']
  },
  {
    id: 'e012', difficulty: 'easy', category: 'numbers',
    hanja: '十',
    text: '十\n이 한자의 뜻은 무엇인가요?',
    choices: ['다섯', '일곱', '아홉', '열'],
    answer: 3,
    detail: '十(십) — 가로·세로 선을 교차해 열 개를 나타내는 글자예요!',
    tags: ['十', '십', '숫자', '열']
  },
  {
    id: 'e013', difficulty: 'easy', category: 'numbers',
    hanja: '百',
    text: '百\n이 한자의 음(소리)은 무엇인가요?',
    choices: ['십', '백', '천', '만'],
    answer: 1,
    detail: '百(백) — 100을 뜻하는 한자예요. 白(흰 백)과 모양이 비슷하니 주의!',
    tags: ['百', '백', '숫자']
  },
  {
    id: 'e014', difficulty: 'easy', category: 'numbers',
    hanja: '千',
    text: '千\n이 한자의 뜻은 무엇인가요?',
    choices: ['백', '일천', '만', '억'],
    answer: 1,
    detail: '千(천) — 1000을 뜻하는 한자예요. 天(하늘 천)과 모양이 비슷하니 주의!',
    tags: ['千', '천', '숫자']
  },
  {
    id: 'e015', difficulty: 'easy', category: 'size',
    hanja: '大',
    text: '大\n이 한자의 뜻은 무엇인가요?',
    choices: ['작은', '큰', '빠른', '느린'],
    answer: 1,
    detail: '大(대) — 사람이 두 팔 벌린 모양으로 "크다"를 표현해요! "큰 대".',
    tags: ['大', '대', '크기', '큰']
  },
  {
    id: 'e016', difficulty: 'easy', category: 'size',
    hanja: '小',
    text: '小\n이 한자의 뜻은 무엇인가요?',
    choices: ['큰', '높은', '작은', '낮은'],
    answer: 2,
    detail: '小(소) — 점 세 개로 작고 사소한 것을 표현한 글자예요! "작을 소".',
    tags: ['小', '소', '크기', '작은']
  },
  {
    id: 'e017', difficulty: 'easy', category: 'direction',
    hanja: '上',
    text: '上\n이 한자의 뜻은 무엇인가요?',
    choices: ['아래', '옆', '앞', '위'],
    answer: 3,
    detail: '上(상) — 기준선 위에 표시를 해 "위"를 나타낸 글자예요! "위 상".',
    tags: ['上', '상', '방향', '위']
  },
  {
    id: 'e018', difficulty: 'easy', category: 'direction',
    hanja: '下',
    text: '下\n이 한자의 뜻은 무엇인가요?',
    choices: ['위', '아래', '왼쪽', '오른쪽'],
    answer: 1,
    detail: '下(하) — 기준선 아래에 표시를 해 "아래"를 나타낸 글자예요! "아래 하".',
    tags: ['下', '하', '방향', '아래']
  },
  {
    id: 'e019', difficulty: 'easy', category: 'direction',
    hanja: '東',
    text: '東\n이 한자의 뜻은 무엇인가요?',
    choices: ['서쪽', '남쪽', '북쪽', '동쪽'],
    answer: 3,
    detail: '東(동) — 해가 나무 사이로 떠오르는 방향인 동쪽을 뜻해요! "동녘 동".',
    tags: ['東', '동', '방향', '동쪽']
  },
  {
    id: 'e020', difficulty: 'easy', category: 'direction',
    hanja: '西',
    text: '西\n이 한자의 뜻은 무엇인가요?',
    choices: ['동쪽', '서쪽', '남쪽', '북쪽'],
    answer: 1,
    detail: '西(서) — 해가 지는 방향인 서쪽을 뜻해요! "서녘 서".',
    tags: ['西', '서', '방향', '서쪽']
  },
  {
    id: 'e021', difficulty: 'easy', category: 'direction',
    hanja: '南',
    text: '南\n이 한자의 음(소리)은 무엇인가요?',
    choices: ['동', '서', '남', '북'],
    answer: 2,
    detail: '南(남) — 따뜻한 방향인 남쪽을 뜻해요! "남녘 남".',
    tags: ['南', '남', '방향', '남쪽']
  },
  {
    id: 'e022', difficulty: 'easy', category: 'direction',
    hanja: '北',
    text: '北\n이 한자의 뜻은 무엇인가요?',
    choices: ['동쪽', '서쪽', '남쪽', '북쪽'],
    answer: 3,
    detail: '北(북) — 등을 맞대고 있는 두 사람의 모양으로 해가 없는 방향인 북쪽을 뜻해요!',
    tags: ['北', '북', '방향', '북쪽']
  },
  {
    id: 'e023', difficulty: 'easy', category: 'people',
    hanja: '人',
    text: '人\n이 한자의 뜻은 무엇인가요?',
    choices: ['동물', '사람', '식물', '나라'],
    answer: 1,
    detail: '人(인) — 사람이 두 다리로 서 있는 모양을 본뜬 글자예요! "사람 인".',
    tags: ['人', '인', '사람']
  },
  {
    id: 'e024', difficulty: 'easy', category: 'people',
    hanja: '父',
    text: '父\n이 한자의 뜻은 무엇인가요?',
    choices: ['어머니', '형', '아버지', '아들'],
    answer: 2,
    detail: '父(부) — 손에 막대기를 든 어른의 모양에서 아버지를 뜻하게 됐어요! "아버지 부".',
    tags: ['父', '부', '가족', '아버지']
  },
  {
    id: 'e025', difficulty: 'easy', category: 'people',
    hanja: '母',
    text: '母\n이 한자의 뜻은 무엇인가요?',
    choices: ['아버지', '어머니', '누나', '딸'],
    answer: 1,
    detail: '母(모) — 젖을 먹이는 여성의 모양에서 어머니를 뜻하게 됐어요! "어머니 모".',
    tags: ['母', '모', '가족', '어머니']
  },
  {
    id: 'e026', difficulty: 'easy', category: 'people',
    hanja: '男',
    text: '男\n이 한자의 뜻은 무엇인가요?',
    choices: ['여자', '아이', '남자', '노인'],
    answer: 2,
    detail: '男(남) — 논밭(田)에서 힘(力)써 일하는 사람에서 남자를 뜻해요! "사내 남".',
    tags: ['男', '남', '사람', '남자']
  },
  {
    id: 'e027', difficulty: 'easy', category: 'people',
    hanja: '女',
    text: '女\n이 한자의 뜻은 무엇인가요?',
    choices: ['남자', '아이', '여자', '어른'],
    answer: 2,
    detail: '女(여) — 손을 모으고 앉아있는 여성의 모양을 본뜬 글자예요! "여자 여".',
    tags: ['女', '여', '사람', '여자']
  },
  {
    id: 'e028', difficulty: 'easy', category: 'nature',
    hanja: '力',
    text: '力\n이 한자의 뜻은 무엇인가요?',
    choices: ['빛', '힘', '마음', '소리'],
    answer: 1,
    detail: '力(력/역) — 팔뚝의 근육 모양을 본뜬 글자로 "힘"을 뜻해요!',
    tags: ['力', '력', '힘']
  },
  {
    id: 'e029', difficulty: 'easy', category: 'people',
    hanja: '王',
    text: '王\n이 한자의 뜻은 무엇인가요?',
    choices: ['백성', '장군', '임금', '신하'],
    answer: 2,
    detail: '王(왕) — 하늘·사람·땅을 하나로 잇는 존재, 즉 임금을 뜻해요! "임금 왕".',
    tags: ['王', '왕', '임금']
  },
  {
    id: 'e030', difficulty: 'easy', category: 'body',
    hanja: '口',
    text: '口\n이 한자의 뜻은 무엇인가요?',
    choices: ['눈', '귀', '코', '입'],
    answer: 3,
    detail: '口(구) — 입 모양을 그대로 본뜬 글자예요! "입 구".',
    tags: ['口', '구', '신체', '입']
  },

  // ═══════════════════════════════════════════════
  //  중급 (MEDIUM) — 25문제
  // ═══════════════════════════════════════════════

  {
    id: 'm001', difficulty: 'medium', category: 'school',
    hanja: '學',
    text: '學\n이 한자의 뜻은 무엇인가요?',
    choices: ['가르칠', '배울', '읽을', '쓸'],
    answer: 1,
    detail: '學(학) — "배우다"를 뜻해요. 學校(학교), 學生(학생) 등에 쓰여요!',
    tags: ['學', '학', '학교', '배울']
  },
  {
    id: 'm002', difficulty: 'medium', category: 'school',
    hanja: '先生',
    text: '先生\n이 한자어의 뜻은 무엇인가요?',
    choices: ['학생', '선생님', '부모님', '친구'],
    answer: 1,
    detail: '先生(선생) — 先(먼저 선) + 生(날 생) → 먼저 태어나 앞서 가르치는 사람!',
    tags: ['先生', '선생', '학교', '복합어']
  },
  {
    id: 'm003', difficulty: 'medium', category: 'school',
    hanja: '學生',
    text: '學生에서 "生"의 뜻은 무엇인가요?',
    choices: ['배울', '클', '날/살', '쉴'],
    answer: 2,
    detail: '生(생) — "나다/살다"를 뜻해요. 學生(학생) = 배우며(學) 사는(生) 사람!',
    tags: ['生', '생', '학교', '학생']
  },
  {
    id: 'm004', difficulty: 'medium', category: 'school',
    hanja: '敎室',
    text: '敎室\n이 한자어의 올바른 독음(읽는 법)은?',
    choices: ['교방', '학교', '교실', '공부'],
    answer: 2,
    detail: '敎室(교실) — 敎(가르칠 교) + 室(방 실) → 가르침이 이뤄지는 방!',
    tags: ['敎室', '교실', '학교', '복합어']
  },
  {
    id: 'm005', difficulty: 'medium', category: 'body',
    hanja: '手',
    text: '手\n이 한자의 뜻은 무엇인가요?',
    choices: ['발', '손', '팔', '다리'],
    answer: 1,
    detail: '手(수) — 손가락 다섯 개 달린 손 모양을 본뜬 글자예요! "손 수".',
    tags: ['手', '수', '신체', '손']
  },
  {
    id: 'm006', difficulty: 'medium', category: 'body',
    hanja: '足',
    text: '足\n이 한자의 뜻은 무엇인가요?',
    choices: ['손', '팔', '발', '무릎'],
    answer: 2,
    detail: '足(족) — 다리와 발을 합쳐 그린 모양이에요! "발 족". 足球(족구)의 족이에요.',
    tags: ['足', '족', '신체', '발']
  },
  {
    id: 'm007', difficulty: 'medium', category: 'body',
    hanja: '目',
    text: '目\n이 한자의 뜻은 무엇인가요?',
    choices: ['귀', '눈', '코', '입'],
    answer: 1,
    detail: '目(목) — 눈동자가 있는 눈 모양을 세로로 세운 글자예요! "눈 목".',
    tags: ['目', '목', '신체', '눈']
  },
  {
    id: 'm008', difficulty: 'medium', category: 'body',
    hanja: '耳',
    text: '耳\n이 한자의 뜻은 무엇인가요?',
    choices: ['눈', '코', '귀', '입'],
    answer: 2,
    detail: '耳(이) — 귀의 모양을 본뜬 글자예요! "귀 이".',
    tags: ['耳', '이', '신체', '귀']
  },
  {
    id: 'm009', difficulty: 'medium', category: 'body',
    hanja: '心',
    text: '心\n이 한자의 뜻은 무엇인가요?',
    choices: ['몸', '마음/심장', '머리', '눈'],
    answer: 1,
    detail: '心(심) — 심장 모양을 본뜬 글자로, "마음/심장"을 뜻해요! "마음 심".',
    tags: ['心', '심', '신체', '마음']
  },
  {
    id: 'm010', difficulty: 'medium', category: 'colors',
    hanja: '白',
    text: '白\n이 한자의 뜻은 무엇인가요?',
    choices: ['검은', '붉은', '흰', '푸른'],
    answer: 2,
    detail: '白(백) — 해가 막 떠오를 때 밝고 흰 빛을 나타내는 글자예요! "흰 백".',
    tags: ['白', '백', '색깔', '흰']
  },
  {
    id: 'm011', difficulty: 'medium', category: 'colors',
    hanja: '靑',
    text: '靑\n이 한자의 뜻은 무엇인가요?',
    choices: ['붉은', '푸른', '노란', '흰'],
    answer: 1,
    detail: '靑(청) — 풀이 자라는 푸른 색을 나타내는 글자예요! 청와대(靑瓦臺)의 청!',
    tags: ['靑', '청', '색깔', '푸른']
  },
  {
    id: 'm012', difficulty: 'medium', category: 'colors',
    hanja: '紅',
    text: '紅\n이 한자의 뜻은 무엇인가요?',
    choices: ['흰', '검은', '붉은/빨간', '노란'],
    answer: 2,
    detail: '紅(홍) — 실(糸)과 공(工)이 합쳐진 글자로 붉은색을 뜻해요! "붉을 홍".',
    tags: ['紅', '홍', '색깔', '붉은']
  },
  {
    id: 'm013', difficulty: 'medium', category: 'time',
    hanja: '年',
    text: '年\n이 한자의 뜻은 무엇인가요?',
    choices: ['날', '달', '해/년', '시간'],
    answer: 2,
    detail: '年(년/연) — 곡식이 자라는 한 주기를 나타내는 글자로 "해(年度)"를 뜻해요!',
    tags: ['年', '년', '시간', '해']
  },
  {
    id: 'm014', difficulty: 'medium', category: 'time',
    hanja: '時間',
    text: '時間에서 "時"의 뜻은 무엇인가요?',
    choices: ['날', '달', '때/시각', '주'],
    answer: 2,
    detail: '時(시) — "때/시각"을 뜻해요. 時間(시간) = 때(時)와 사이(間)!',
    tags: ['時', '시', '시간', '때']
  },
  {
    id: 'm015', difficulty: 'medium', category: 'country',
    hanja: '國',
    text: '國\n이 한자의 뜻은 무엇인가요?',
    choices: ['도시', '마을', '나라', '집'],
    answer: 2,
    detail: '國(국) — 경계 안에 무기(戈)와 사람들이 있는 나라를 뜻해요! "나라 국".',
    tags: ['國', '국', '나라']
  },
  {
    id: 'm016', difficulty: 'medium', category: 'country',
    hanja: '民',
    text: '民\n이 한자의 뜻은 무엇인가요?',
    choices: ['임금', '귀족', '백성', '군인'],
    answer: 2,
    detail: '民(민) — 백성을 뜻해요. 국민(國民), 민주(民主) 등에 쓰여요!',
    tags: ['民', '민', '백성', '나라']
  },
  {
    id: 'm017', difficulty: 'medium', category: 'language',
    hanja: '語',
    text: '語\n이 한자의 뜻은 무엇인가요?',
    choices: ['글자', '말씀/언어', '책', '소리'],
    answer: 1,
    detail: '語(어) — "말씀/언어"를 뜻해요. 韓國語(한국어), 英語(영어) 등에 쓰여요!',
    tags: ['語', '어', '언어', '말']
  },
  {
    id: 'm018', difficulty: 'medium', category: 'language',
    hanja: '書',
    text: '書\n이 한자의 뜻은 무엇인가요?',
    choices: ['읽을', '그림', '글/책', '말씀'],
    answer: 2,
    detail: '書(서) — "글/책"을 뜻해요. 圖書館(도서관), 讀書(독서) 등에 쓰여요!',
    tags: ['書', '서', '언어', '글', '책']
  },
  {
    id: 'm019', difficulty: 'medium', category: 'language',
    hanja: '字',
    text: '字\n이 한자의 뜻은 무엇인가요?',
    choices: ['그림', '말', '글자', '소리'],
    answer: 2,
    detail: '字(자) — "글자"를 뜻해요. 漢字(한자), 文字(문자) 등에 쓰여요!',
    tags: ['字', '자', '언어', '글자']
  },
  {
    id: 'm020', difficulty: 'medium', category: 'virtue',
    hanja: '正',
    text: '正\n이 한자의 뜻은 무엇인가요?',
    choices: ['나쁠', '바를', '거짓된', '어두울'],
    answer: 1,
    detail: '正(정) — "바르다"를 뜻해요. 正直(정직), 正義(정의) 등에 쓰여요!',
    tags: ['正', '정', '덕목', '바를']
  },
  {
    id: 'm021', difficulty: 'medium', category: 'virtue',
    hanja: '和',
    text: '和\n이 한자의 뜻은 무엇인가요?',
    choices: ['싸울', '화할/화목할', '슬플', '어두울'],
    answer: 1,
    detail: '和(화) — "화합하다/화목하다"를 뜻해요. 平和(평화), 和合(화합) 등에 쓰여요!',
    tags: ['和', '화', '덕목', '화목할']
  },
  {
    id: 'm022', difficulty: 'medium', category: 'virtue',
    hanja: '信',
    text: '信\n이 한자의 뜻은 무엇인가요?',
    choices: ['의심할', '믿을', '거짓말할', '잊을'],
    answer: 1,
    detail: '信(신) — 人(사람 인) + 言(말씀 언) → 사람의 말을 믿는다는 뜻! "믿을 신".',
    tags: ['信', '신', '덕목', '믿을']
  },
  {
    id: 'm023', difficulty: 'medium', category: 'life',
    hanja: '食',
    text: '食\n이 한자의 뜻은 무엇인가요?',
    choices: ['마실', '잠잘', '먹을/밥', '걸을'],
    answer: 2,
    detail: '食(식) — "먹다/음식"을 뜻해요. 食堂(식당), 給食(급식) 등에 쓰여요!',
    tags: ['食', '식', '음식', '먹을']
  },
  {
    id: 'm024', difficulty: 'medium', category: 'virtue',
    hanja: '安',
    text: '安\n이 한자의 뜻은 무엇인가요?',
    choices: ['위험할', '빠를', '편안할', '슬플'],
    answer: 2,
    detail: '安(안) — 집(宀) 안에 여자(女)가 있어 편안한 모습이에요! "편안할 안".',
    tags: ['安', '안', '덕목', '편안할']
  },
  {
    id: 'm025', difficulty: 'medium', category: 'virtue',
    hanja: '福',
    text: '福\n이 한자의 뜻은 무엇인가요?',
    choices: ['슬플', '복/행복', '아플', '배고플'],
    answer: 1,
    detail: '福(복) — "복/행복"을 뜻해요. 幸福(행복), 福音(복음) 등에 쓰여요!',
    tags: ['福', '복', '덕목', '행복']
  },

  // ═══════════════════════════════════════════════
  //  고급 (HARD) — 25문제
  // ═══════════════════════════════════════════════

  {
    id: 'h001', difficulty: 'hard', category: 'idiom',
    hanja: '一石二鳥',
    text: '一石二鳥\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['매우 빠름', '돌 하나로 새 두 마리를 잡음', '어려운 일을 극복함', '혼자 힘으로 해냄'],
    answer: 1,
    detail: '一石二鳥(일석이조) — 한 개의 돌로 두 마리의 새를 잡는다. 一擧兩得과 같은 뜻!',
    tags: ['一石二鳥', '일석이조', '사자성어']
  },
  {
    id: 'h002', difficulty: 'hard', category: 'idiom',
    hanja: '七顚八起',
    text: '七顚八起\n이 사자성어의 올바른 독음은?',
    choices: ['사면초가', '칠전팔기', '오십보백보', '백전백승'],
    answer: 1,
    detail: '七顚八起(칠전팔기) — 일곱 번 넘어져도 여덟 번 일어난다. 굳은 의지로 포기하지 않는 것!',
    tags: ['七顚八起', '칠전팔기', '사자성어']
  },
  {
    id: 'h003', difficulty: 'hard', category: 'idiom',
    hanja: '馬耳東風',
    text: '馬耳東風(마이동풍)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['봄바람처럼 따뜻함', '말이 바람처럼 빠름', '남의 말을 전혀 듣지 않음', '동쪽에서 바람이 불어옴'],
    answer: 2,
    detail: '馬耳東風(마이동풍) — 말 귀에 동풍. 남의 말이나 충고를 귀담아듣지 않는다는 뜻!',
    tags: ['馬耳東風', '마이동풍', '사자성어']
  },
  {
    id: 'h004', difficulty: 'hard', category: 'idiom',
    hanja: '塞翁之馬',
    text: '塞翁之馬(새옹지마)\n이 사자성어가 말하는 교훈은?',
    choices: ['말을 잘 타야 한다', '늙어서도 지혜롭다', '인생의 화복은 예측할 수 없다', '국경을 지켜야 한다'],
    answer: 2,
    detail: '塞翁之馬(새옹지마) — 변방 늙은이의 말. 인생의 길흉화복은 예측할 수 없으니 어떤 상황도 함부로 단정 짓지 말라는 뜻!',
    tags: ['塞翁之馬', '새옹지마', '사자성어']
  },
  {
    id: 'h005', difficulty: 'hard', category: 'idiom',
    hanja: '烏飛梨落',
    text: '烏飛梨落(오비이락)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['까마귀가 배를 떨어뜨림', '우연의 일치가 의심을 삼', '배나무에 새가 많이 모임', '나쁜 일이 연달아 일어남'],
    answer: 1,
    detail: '烏飛梨落(오비이락) — 까마귀 날자 배 떨어진다. 아무 관계 없이 한 일이 다른 일과 공교롭게 일치함!',
    tags: ['烏飛梨落', '오비이락', '사자성어']
  },
  {
    id: 'h006', difficulty: 'hard', category: 'idiom',
    hanja: '同病相憐',
    text: '同病相憐(동병상련)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['같은 병은 치료법이 같다', '어려운 처지에 있는 사람끼리 서로 동정함', '건강이 최고의 재산이다', '병에 걸리면 모두 평등하다'],
    answer: 1,
    detail: '同病相憐(동병상련) — 같은 병끼리 서로 불쌍히 여긴다. 비슷한 처지의 사람들이 서로를 이해하고 돕는다는 뜻!',
    tags: ['同病相憐', '동병상련', '사자성어']
  },
  {
    id: 'h007', difficulty: 'hard', category: 'idiom',
    hanja: '百聞不如一見',
    text: '百聞不如一見\n이 사자성어의 올바른 독음은?',
    choices: ['백문불여일견', '일견불여백문', '문일이백견', '백견일불여문'],
    answer: 0,
    detail: '百聞不如一見(백문불여일견) — 백 번 듣는 것이 한 번 보는 것만 못하다. 직접 경험의 중요성!',
    tags: ['百聞不如一見', '백문불여일견', '사자성어']
  },
  {
    id: 'h008', difficulty: 'hard', category: 'idiom',
    hanja: '四面楚歌',
    text: '四面楚歌(사면초가)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['사방에서 노래 소리가 들림', '사방이 모두 적에 둘러싸인 고립 상태', '초나라의 유명한 노래', '네 방향으로 도망칠 수 있음'],
    answer: 1,
    detail: '四面楚歌(사면초가) — 사방에서 초나라 노래가 들린다. 아무에게도 도움 받지 못하는 완전한 고립 상태!',
    tags: ['四面楚歌', '사면초가', '사자성어']
  },
  {
    id: 'h009', difficulty: 'hard', category: 'idiom',
    hanja: '知彼知己',
    text: '知彼知己 百戰不殆\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['아는 것이 힘이다', '적을 알고 나를 알면 백 번 싸워도 위태롭지 않다', '용기가 있으면 백전백승한다', '공부를 열심히 해야 한다'],
    answer: 1,
    detail: '知彼知己(지피지기) — 孫子兵法(손자병법)의 명언! 상대를 알고 자신을 알면 어떤 싸움도 위험하지 않다.',
    tags: ['知彼知己', '지피지기', '사자성어', '손자병법']
  },
  {
    id: 'h010', difficulty: 'hard', category: 'idiom',
    hanja: '臥薪嘗膽',
    text: '臥薪嘗膽(와신상담)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['침대에서 쉬면서 공부함', '원수를 갚으려 오래 고난을 참음', '아침에 일어나 몸을 단련함', '쓸개처럼 쓴 음식을 먹음'],
    answer: 1,
    detail: '臥薪嘗膽(와신상담) — 섶나무 위에서 자고 쓸개를 핥는다. 복수를 위해 고난을 참고 견딘다는 뜻!',
    tags: ['臥薪嘗膽', '와신상담', '사자성어']
  },
  {
    id: 'h011', difficulty: 'hard', category: 'advanced',
    hanja: '龍',
    text: '龍\n이 한자의 뜻과 음으로 올바른 것은?',
    choices: ['봉황/봉', '호랑이/호', '용/룡', '거북/귀'],
    answer: 2,
    detail: '龍(룡/용) — 상상의 동물 용을 뜻해요. 매우 복잡한 글자로 획수가 16획이에요!',
    tags: ['龍', '룡', '동물']
  },
  {
    id: 'h012', difficulty: 'hard', category: 'advanced',
    hanja: '鬱',
    text: '鬱\n획수가 무려 29획인 이 한자의 음은?',
    choices: ['락', '울', '흥', '봉'],
    answer: 1,
    detail: '鬱(울) — 29획으로 매우 복잡한 글자! "막히다/답답하다"를 뜻해요. 憂鬱(우울)의 울이에요.',
    tags: ['鬱', '울', '고급', '획수']
  },
  {
    id: 'h013', difficulty: 'hard', category: 'classical',
    hanja: '仁義禮智信',
    text: '유교의 다섯 가지 덕목 "오상(五常)"\n仁義禮智信 중 "禮"의 뜻은?',
    choices: ['어질', '옳을/의리', '예도/예절', '지혜'],
    answer: 2,
    detail: '禮(례/예) — 예절/예도를 뜻해요. 仁(어질 인)·義(옳을 의)·禮(예절 례)·智(지혜 지)·信(믿을 신)이 오상!',
    tags: ['禮', '례', '유교', '오상', '예절']
  },
  {
    id: 'h014', difficulty: 'hard', category: 'classical',
    hanja: '修身齊家治國平天下',
    text: '修身齊家治國平天下\n이 구절에서 가장 먼저 해야 할 일은?',
    choices: ['나라를 다스림', '천하를 평정함', '집안을 가지런히 함', '자기 몸을 닦음'],
    answer: 3,
    detail: '修身齊家治國平天下(수신제가치국평천하) — 먼저 자신(修身) → 가정(齊家) → 나라(治國) → 천하(平天下) 순서! 大學(대학)의 8조목.',
    tags: ['修身齊家治國平天下', '수신제가치국평천하', '대학', '유교', '고전']
  },
  {
    id: 'h015', difficulty: 'hard', category: 'radical',
    hanja: '氵',
    text: '氵(삼수변)\n이 부수(部首)가 들어간 한자가 아닌 것은?',
    choices: ['江(강 강)', '海(바다 해)', '河(강 하)', '山(뫼 산)'],
    answer: 3,
    detail: '氵(삼수변)은 물(水)의 변형으로 물과 관련된 한자에 쓰여요. 江·海·河에는 氵가 있지만 山은 없어요!',
    tags: ['삼수변', '부수', '물', '氵']
  },
  {
    id: 'h016', difficulty: 'hard', category: 'radical',
    hanja: '木',
    text: '木(나무목변)\n이 부수(部首)가 들어가지 않는 한자는?',
    choices: ['森(숲 삼)', '林(수풀 림)', '根(뿌리 근)', '石(돌 석)'],
    answer: 3,
    detail: '木변 한자: 森(나무 세 개 = 숲), 林(나무 두 개 = 수풀), 根(뿌리). 石(돌 석)은 石부수예요!',
    tags: ['나무목변', '부수', '木', '고급']
  },
  {
    id: 'h017', difficulty: 'hard', category: 'advanced',
    hanja: '漢字',
    text: '"漢字"에서 "漢"의 원래 뜻은 무엇인가요?',
    choices: ['글자', '크다', '한나라/은하수', '고대'],
    answer: 2,
    detail: '漢(한) — 원래 중국의 강 이름(漢水)이자 한(漢)나라를 뜻해요. 漢字(한자) = 한나라의 글자!',
    tags: ['漢', '한', '한자', '한나라']
  },
  {
    id: 'h018', difficulty: 'hard', category: 'idiom',
    hanja: '矛盾',
    text: '矛盾(모순)\n이 한자어의 유래로 올바른 것은?',
    choices: ['전쟁에서 사용한 무기 이름', '창과 방패 이야기에서 나온 말', '두 용사가 싸운 이야기', '옛날 왕의 이름'],
    answer: 1,
    detail: '矛盾(모순) — 矛(창 모) + 盾(방패 순). 어떤 창으로도 뚫을 수 없는 방패와 어떤 방패도 뚫는 창을 판 상인의 이야기! 앞뒤가 맞지 않는 것을 뜻해요.',
    tags: ['矛盾', '모순', '고사성어', '유래']
  },
  {
    id: 'h019', difficulty: 'hard', category: 'idiom',
    hanja: '刻舟求劍',
    text: '刻舟求劍(각주구검)\n이 사자성어가 비판하는 것은?',
    choices: ['너무 꼼꼼한 성격', '융통성 없이 낡은 방법을 고집하는 것', '물에서 하는 전쟁', '칼을 잃어버린 어리석음'],
    answer: 1,
    detail: '刻舟求劍(각주구검) — 배에 표시해두고 칼을 찾는다. 시대와 상황의 변화를 모르고 낡은 방법만 고집하는 어리석음!',
    tags: ['刻舟求劍', '각주구검', '사자성어']
  },
  {
    id: 'h020', difficulty: 'hard', category: 'classical',
    hanja: '孟母三遷',
    text: '孟母三遷(맹모삼천)\n이 고사성어에서 孟母(맹모)는 누구인가요?',
    choices: ['공자의 어머니', '맹자의 어머니', '노자의 아내', '주자의 어머니'],
    answer: 1,
    detail: '孟母三遷(맹모삼천) — 맹자(孟子)의 어머니가 아들 교육을 위해 세 번 이사했다는 이야기. 교육 환경의 중요성!',
    tags: ['孟母三遷', '맹모삼천', '고사성어', '맹자', '교육']
  },
  {
    id: 'h021', difficulty: 'hard', category: 'classical',
    hanja: '論語',
    text: '論語(논어)는 누구의 가르침을\n제자들이 기록한 책인가요?',
    choices: ['맹자', '노자', '공자', '주자'],
    answer: 2,
    detail: '論語(논어) — 공자(孔子)와 제자들의 문답을 기록한 유교의 핵심 경전! "배우고 때로 익히면 또한 기쁘지 않은가!"',
    tags: ['論語', '논어', '공자', '유교', '고전']
  },
  {
    id: 'h022', difficulty: 'hard', category: 'classical',
    hanja: '克己復禮',
    text: '克己復禮(극기복례)\n이 구절의 뜻은 무엇인가요?',
    choices: ['자신을 이기고 예의를 회복함', '자기 나라를 지킴', '예의 바른 임금을 찾음', '힘써 예의를 가르침'],
    answer: 0,
    detail: '克己復禮(극기복례) — 자신의 사욕(私慾)을 이기고 예(禮)로 돌아감. 공자가 仁(인)을 설명하면서 한 말!',
    tags: ['克己復禮', '극기복례', '공자', '유교']
  },
  {
    id: 'h023', difficulty: 'hard', category: 'idiom',
    hanja: '朝三暮四',
    text: '朝三暮四(조삼모사)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['아침 셋·저녁 넷을 먹음', '간사한 꾀로 남을 속이는 것', '아침저녁으로 부지런히 일함', '매일 조금씩 변화함'],
    answer: 1,
    detail: '朝三暮四(조삼모사) — 원숭이에게 도토리를 아침 3개·저녁 4개 주겠다고 속인 이야기. 간사한 꾀로 남을 속이는 것을 뜻해요!',
    tags: ['朝三暮四', '조삼모사', '사자성어']
  },
  {
    id: 'h024', difficulty: 'hard', category: 'classical',
    hanja: '仁',
    text: '儒家(유가)에서 "仁(인)"의\n가장 핵심적인 의미는?',
    choices: ['용기', '예의', '사람을 사랑함/어짊', '지혜'],
    answer: 2,
    detail: '仁(인) — 人(사람 인) + 二(이) → 두 사람 사이의 관계, 즉 타인을 사랑하는 마음! 공자 사상의 핵심.',
    tags: ['仁', '인', '유교', '공자', '어짊']
  },
  {
    id: 'h025', difficulty: 'hard', category: 'classical',
    hanja: '天地玄黃',
    text: '千字文(천자문)의 첫 네 글자\n"天地玄黃(천지현황)"의 뜻은?',
    choices: ['하늘은 검고 땅은 누름', '하늘 아래 온갖 것들', '천 가지의 한자', '하늘이 땅보다 크다'],
    answer: 0,
    detail: '天地玄黃(천지현황) — 천자문의 첫 구절! 하늘은 검고(玄) 땅은 누르다(黃)는 뜻으로 우주의 시작을 표현했어요.',
    tags: ['天地玄黃', '천지현황', '천자문', '고전']
  },

  // ═══════════════════════════════════════════════
  //  초급 추가 (EASY ADD) — 40문제 e031~e070
  // ═══════════════════════════════════════════════

  // 자연 추가
  {
    id: 'e031', difficulty: 'easy', category: 'nature',
    hanja: '金',
    text: '金\n이 한자의 뜻은 무엇인가요?',
    choices: ['나무', '쇠/금', '흙', '돌'],
    answer: 1,
    detail: '金(금) — 땅속의 빛나는 금속을 뜻해요! "쇠 금". 금요일(金曜日), 황금(黃金)의 금!',
    tags: ['金', '금', '자연', '쇠']
  },
  {
    id: 'e032', difficulty: 'easy', category: 'nature',
    hanja: '雨',
    text: '雨\n이 한자의 뜻은 무엇인가요?',
    choices: ['눈', '바람', '비', '구름'],
    answer: 2,
    detail: '雨(우) — 하늘에서 물방울이 떨어지는 모양을 본뜬 글자예요! "비 우".',
    tags: ['雨', '우', '자연', '비']
  },
  {
    id: 'e033', difficulty: 'easy', category: 'nature',
    hanja: '風',
    text: '風\n이 한자의 뜻은 무엇인가요?',
    choices: ['구름', '비', '번개', '바람'],
    answer: 3,
    detail: '風(풍) — "바람"을 뜻해요! "바람 풍". 태풍(颱風), 마이동풍(馬耳東風)의 풍!',
    tags: ['風', '풍', '자연', '바람']
  },
  {
    id: 'e034', difficulty: 'easy', category: 'nature',
    hanja: '花',
    text: '花\n이 한자의 뜻은 무엇인가요?',
    choices: ['나무', '풀', '꽃', '열매'],
    answer: 2,
    detail: '花(화) — "꽃"을 뜻해요! "꽃 화". 화분(花盆), 국화(菊花) 등에 쓰여요.',
    tags: ['花', '화', '자연', '꽃']
  },
  {
    id: 'e035', difficulty: 'easy', category: 'nature',
    hanja: '草',
    text: '草\n이 한자의 뜻은 무엇인가요?',
    choices: ['나무', '풀', '꽃', '씨앗'],
    answer: 1,
    detail: '草(초) — "풀"을 뜻해요! "풀 초". 초원(草原), 초식(草食) 등에 쓰여요.',
    tags: ['草', '초', '자연', '풀']
  },
  {
    id: 'e036', difficulty: 'easy', category: 'nature',
    hanja: '竹',
    text: '竹\n이 한자의 뜻은 무엇인가요?',
    choices: ['소나무', '대나무', '버드나무', '참나무'],
    answer: 1,
    detail: '竹(죽) — 대나무 잎이 늘어진 모양을 본뜬 글자예요! "대나무 죽". 竹馬故友(죽마고우)의 죽!',
    tags: ['竹', '죽', '자연', '대나무']
  },
  {
    id: 'e037', difficulty: 'easy', category: 'nature',
    hanja: '石',
    text: '石\n이 한자의 뜻은 무엇인가요?',
    choices: ['흙', '모래', '돌', '쇠'],
    answer: 2,
    detail: '石(석) — 절벽 아래 돌이 있는 모양을 본뜬 글자예요! "돌 석". 一石二鳥(일석이조)의 石!',
    tags: ['石', '석', '자연', '돌']
  },
  {
    id: 'e038', difficulty: 'easy', category: 'nature',
    hanja: '川',
    text: '川\n이 한자의 뜻은 무엇인가요?',
    choices: ['바다', '호수', '내/시내', '강'],
    answer: 2,
    detail: '川(천) — 물이 흐르는 시냇물 모양을 본뜬 글자예요! "내 천". 山川(산천)의 천!',
    tags: ['川', '천', '자연', '내', '시내']
  },
  {
    id: 'e039', difficulty: 'easy', category: 'nature',
    hanja: '江',
    text: '江\n이 한자의 뜻은 무엇인가요?',
    choices: ['바다', '강', '호수', '시내'],
    answer: 1,
    detail: '江(강) — 물(氵)이 흐르는 큰 강을 뜻해요! "강 강". 한강(漢江), 금강(錦江) 등에 쓰여요.',
    tags: ['江', '강', '자연', '강']
  },
  {
    id: 'e040', difficulty: 'easy', category: 'nature',
    hanja: '海',
    text: '海\n이 한자의 뜻은 무엇인가요?',
    choices: ['강', '호수', '연못', '바다'],
    answer: 3,
    detail: '海(해) — 물(氵)이 넘쳐나는 바다를 뜻해요! "바다 해". 海水(해수), 海外(해외) 등에 쓰여요.',
    tags: ['海', '해', '자연', '바다']
  },
  {
    id: 'e041', difficulty: 'easy', category: 'nature',
    hanja: '林',
    text: '林\n이 한자의 뜻은 무엇인가요?',
    choices: ['나무 한 그루', '수풀', '꽃밭', '산'],
    answer: 1,
    detail: '林(림) — 나무(木) 두 그루가 나란히 있는 수풀을 뜻해요! "수풀 림(임)".',
    tags: ['林', '림', '자연', '수풀']
  },
  {
    id: 'e042', difficulty: 'easy', category: 'nature',
    hanja: '魚',
    text: '魚\n이 한자의 뜻은 무엇인가요?',
    choices: ['새', '물고기', '개구리', '게'],
    answer: 1,
    detail: '魚(어) — 물고기의 모양을 본뜬 글자예요! "물고기 어". 魚市場(어시장) 등에 쓰여요.',
    tags: ['魚', '어', '자연', '동물', '물고기']
  },
  {
    id: 'e043', difficulty: 'easy', category: 'nature',
    hanja: '鳥',
    text: '鳥\n이 한자의 뜻은 무엇인가요?',
    choices: ['짐승', '새', '나비', '벌'],
    answer: 1,
    detail: '鳥(조) — 새의 모양을 본뜬 글자예요! "새 조". 一石二鳥(일석이조)의 鳥!',
    tags: ['鳥', '조', '자연', '동물', '새']
  },
  {
    id: 'e044', difficulty: 'easy', category: 'nature',
    hanja: '馬',
    text: '馬\n이 한자의 뜻은 무엇인가요?',
    choices: ['소', '말', '돼지', '양'],
    answer: 1,
    detail: '馬(마) — 달리는 말의 모양을 본뜬 글자예요! "말 마". 馬耳東風(마이동풍)의 馬!',
    tags: ['馬', '마', '자연', '동물', '말']
  },
  {
    id: 'e045', difficulty: 'easy', category: 'nature',
    hanja: '田',
    text: '田\n이 한자의 뜻은 무엇인가요?',
    choices: ['집', '밭', '논길', '시장'],
    answer: 1,
    detail: '田(전) — 밭이 구획된 모양을 본뜬 글자예요! "밭 전". 男(남자)에도 들어가는 부수예요!',
    tags: ['田', '전', '자연', '밭']
  },

  // 숫자 추가
  {
    id: 'e046', difficulty: 'easy', category: 'numbers',
    hanja: '二',
    text: '二\n이 한자의 뜻은 무엇인가요?',
    choices: ['하나', '둘', '셋', '넷'],
    answer: 1,
    detail: '二(이) — 가로 선 두 개로 "둘"을 표현한 글자예요! "두 이".',
    tags: ['二', '이', '숫자', '둘']
  },
  {
    id: 'e047', difficulty: 'easy', category: 'numbers',
    hanja: '四',
    text: '四\n이 한자의 음(소리)은 무엇인가요?',
    choices: ['삼', '사', '오', '육'],
    answer: 1,
    detail: '四(사) — "넷"을 뜻해요! "넉 사". 四季(사계절), 四面楚歌(사면초가)의 四!',
    tags: ['四', '사', '숫자', '넷']
  },
  {
    id: 'e048', difficulty: 'easy', category: 'numbers',
    hanja: '五',
    text: '五\n이 한자의 뜻은 무엇인가요?',
    choices: ['넷', '다섯', '여섯', '일곱'],
    answer: 1,
    detail: '五(오) — "다섯"을 뜻해요! "다섯 오". 五感(오감), 五色(오색) 등에 쓰여요.',
    tags: ['五', '오', '숫자', '다섯']
  },
  {
    id: 'e049', difficulty: 'easy', category: 'numbers',
    hanja: '六',
    text: '六\n이 한자의 뜻은 무엇인가요?',
    choices: ['다섯', '여섯', '일곱', '여덟'],
    answer: 1,
    detail: '六(육) — "여섯"을 뜻해요! "여섯 육". 六曜(육요) 등에 쓰여요.',
    tags: ['六', '육', '숫자', '여섯']
  },
  {
    id: 'e050', difficulty: 'easy', category: 'numbers',
    hanja: '七',
    text: '七\n이 한자의 음(소리)은 무엇인가요?',
    choices: ['오', '육', '칠', '팔'],
    answer: 2,
    detail: '七(칠) — "일곱"을 뜻해요! "일곱 칠". 七顚八起(칠전팔기)의 七!',
    tags: ['七', '칠', '숫자', '일곱']
  },
  {
    id: 'e051', difficulty: 'easy', category: 'numbers',
    hanja: '八',
    text: '八\n이 한자의 뜻은 무엇인가요?',
    choices: ['여섯', '일곱', '여덟', '아홉'],
    answer: 2,
    detail: '八(팔) — 두 획을 나눈 모양으로 "여덟"을 뜻해요! "여덟 팔". 七顚八起의 八!',
    tags: ['八', '팔', '숫자', '여덟']
  },
  {
    id: 'e052', difficulty: 'easy', category: 'numbers',
    hanja: '九',
    text: '九\n이 한자의 뜻은 무엇인가요?',
    choices: ['일곱', '여덟', '아홉', '열'],
    answer: 2,
    detail: '九(구) — "아홉"을 뜻해요! "아홉 구". 九九法(구구법)의 구!',
    tags: ['九', '구', '숫자', '아홉']
  },
  {
    id: 'e053', difficulty: 'easy', category: 'numbers',
    hanja: '萬',
    text: '萬\n이 한자의 뜻은 무엇인가요?',
    choices: ['백', '천', '일만', '억'],
    answer: 2,
    detail: '萬(만) — "일만(10,000)"을 뜻해요! "일만 만". 萬歲(만세), 萬物(만물) 등에 쓰여요.',
    tags: ['萬', '만', '숫자', '일만']
  },

  // 방향 추가
  {
    id: 'e054', difficulty: 'easy', category: 'direction',
    hanja: '左',
    text: '左\n이 한자의 뜻은 무엇인가요?',
    choices: ['오른쪽', '왼쪽', '앞', '뒤'],
    answer: 1,
    detail: '左(좌) — "왼쪽"을 뜻해요! "왼 좌". 左右(좌우)의 좌!',
    tags: ['左', '좌', '방향', '왼']
  },
  {
    id: 'e055', difficulty: 'easy', category: 'direction',
    hanja: '右',
    text: '右\n이 한자의 뜻은 무엇인가요?',
    choices: ['왼쪽', '오른쪽', '위', '아래'],
    answer: 1,
    detail: '右(우) — "오른쪽"을 뜻해요! "오른 우". 左右(좌우)의 우!',
    tags: ['右', '우', '방향', '오른']
  },
  {
    id: 'e056', difficulty: 'easy', category: 'direction',
    hanja: '中',
    text: '中\n이 한자의 뜻은 무엇인가요?',
    choices: ['위', '아래', '가운데', '바깥'],
    answer: 2,
    detail: '中(중) — 네모 가운데 선이 있는 모양으로 "가운데"를 뜻해요! 中心(중심), 中學校(중학교) 등에 쓰여요.',
    tags: ['中', '중', '방향', '가운데']
  },
  {
    id: 'e057', difficulty: 'easy', category: 'direction',
    hanja: '前',
    text: '前\n이 한자의 뜻은 무엇인가요?',
    choices: ['뒤', '위', '아래', '앞'],
    answer: 3,
    detail: '前(전) — "앞"을 뜻해요! "앞 전". 前進(전진), 前後(전후)의 전!',
    tags: ['前', '전', '방향', '앞']
  },
  {
    id: 'e058', difficulty: 'easy', category: 'direction',
    hanja: '後',
    text: '後\n이 한자의 뜻은 무엇인가요?',
    choices: ['앞', '뒤', '옆', '위'],
    answer: 1,
    detail: '後(후) — "뒤"를 뜻해요! "뒤 후". 前後(전후), 後悔(후회) 등에 쓰여요.',
    tags: ['後', '후', '방향', '뒤']
  },
  {
    id: 'e059', difficulty: 'easy', category: 'direction',
    hanja: '內',
    text: '內\n이 한자의 뜻은 무엇인가요?',
    choices: ['바깥', '위', '안', '앞'],
    answer: 2,
    detail: '內(내) — "안/내부"를 뜻해요! "안 내". 內外(내외), 內容(내용) 등에 쓰여요.',
    tags: ['內', '내', '방향', '안']
  },
  {
    id: 'e060', difficulty: 'easy', category: 'direction',
    hanja: '外',
    text: '外\n이 한자의 뜻은 무엇인가요?',
    choices: ['안', '바깥', '위', '옆'],
    answer: 1,
    detail: '外(외) — "바깥"을 뜻해요! "바깥 외". 內外(내외), 海外(해외) 등에 쓰여요.',
    tags: ['外', '외', '방향', '바깥']
  },

  // 사람/가족 추가
  {
    id: 'e061', difficulty: 'easy', category: 'people',
    hanja: '子',
    text: '子\n이 한자의 뜻은 무엇인가요?',
    choices: ['딸', '어머니', '아들', '아버지'],
    answer: 2,
    detail: '子(자) — 팔다리를 벌린 아이의 모양을 본뜬 글자예요! "아들 자". 孔子(공자), 孟子(맹자)에도 쓰여요.',
    tags: ['子', '자', '가족', '아들']
  },
  {
    id: 'e062', difficulty: 'easy', category: 'people',
    hanja: '兄',
    text: '兄\n이 한자의 뜻은 무엇인가요?',
    choices: ['아우', '형', '아버지', '아들'],
    answer: 1,
    detail: '兄(형) — "형"을 뜻해요! "형 형". 兄弟(형제)의 형!',
    tags: ['兄', '형', '가족', '형']
  },
  {
    id: 'e063', difficulty: 'easy', category: 'people',
    hanja: '弟',
    text: '弟\n이 한자의 뜻은 무엇인가요?',
    choices: ['형', '아우', '아버지', '아들'],
    answer: 1,
    detail: '弟(제) — "아우(남동생)"를 뜻해요! "아우 제". 兄弟(형제)의 제!',
    tags: ['弟', '제', '가족', '아우']
  },
  {
    id: 'e064', difficulty: 'easy', category: 'people',
    hanja: '長',
    text: '長\n이 한자의 뜻은 무엇인가요?',
    choices: ['짧을', '작을', '어른/길', '빠를'],
    answer: 2,
    detail: '長(장) — 긴 머리카락을 가진 어른의 모양이에요! "길 장" 또는 "어른 장". 校長(교장), 長壽(장수) 등에 쓰여요.',
    tags: ['長', '장', '사람', '어른', '길']
  },

  // 신체 추가
  {
    id: 'e065', difficulty: 'easy', category: 'body',
    hanja: '頭',
    text: '頭\n이 한자의 뜻은 무엇인가요?',
    choices: ['발', '손', '머리', '배'],
    answer: 2,
    detail: '頭(두) — "머리"를 뜻해요! "머리 두". 頭痛(두통), 念頭(염두) 등에 쓰여요.',
    tags: ['頭', '두', '신체', '머리']
  },
  {
    id: 'e066', difficulty: 'easy', category: 'body',
    hanja: '鼻',
    text: '鼻\n이 한자의 뜻은 무엇인가요?',
    choices: ['귀', '눈', '입', '코'],
    answer: 3,
    detail: '鼻(비) — "코"를 뜻해요! "코 비". 코의 모양을 본뜬 글자로, 鼻炎(비염) 등에 쓰여요.',
    tags: ['鼻', '비', '신체', '코']
  },

  // 일상 추가
  {
    id: 'e067', difficulty: 'easy', category: 'life',
    hanja: '門',
    text: '門\n이 한자의 뜻은 무엇인가요?',
    choices: ['창문', '문', '벽', '집'],
    answer: 1,
    detail: '門(문) — 두 짝으로 된 문의 모양을 본뜬 글자예요! "문 문".',
    tags: ['門', '문', '일상', '문']
  },
  {
    id: 'e068', difficulty: 'easy', category: 'life',
    hanja: '家',
    text: '家\n이 한자의 뜻은 무엇인가요?',
    choices: ['마을', '학교', '집', '거리'],
    answer: 2,
    detail: '家(가) — 지붕(宀) 아래 돼지(豕)가 있는 집의 모양이에요! "집 가". 家族(가족), 家庭(가정) 등에 쓰여요.',
    tags: ['家', '가', '일상', '집']
  },
  {
    id: 'e069', difficulty: 'easy', category: 'life',
    hanja: '道',
    text: '道\n이 한자의 뜻은 무엇인가요?',
    choices: ['집', '길/도리', '마을', '시장'],
    answer: 1,
    detail: '道(도) — "길" 또는 "도리"를 뜻해요! "길 도". 道路(도로), 武道(무도) 등에 쓰여요.',
    tags: ['道', '도', '일상', '길']
  },
  {
    id: 'e070', difficulty: 'easy', category: 'life',
    hanja: '車',
    text: '車\n이 한자의 뜻은 무엇인가요?',
    choices: ['배', '수레/차', '비행기', '말'],
    answer: 1,
    detail: '車(거/차) — 바퀴 달린 수레의 모양을 본뜬 글자예요! "수레 거(차)". 自動車(자동차), 汽車(기차) 등에 쓰여요.',
    tags: ['車', '차', '일상', '수레', '차']
  },

  // ═══════════════════════════════════════════════
  //  중급 추가 (MEDIUM ADD) — 35문제 m026~m060
  // ═══════════════════════════════════════════════

  // 사계절
  {
    id: 'm026', difficulty: 'medium', category: 'time',
    hanja: '春',
    text: '春\n이 한자의 뜻은 무엇인가요?',
    choices: ['여름', '가을', '봄', '겨울'],
    answer: 2,
    detail: '春(춘) — "봄"을 뜻해요! "봄 춘". 春夏秋冬(춘하추동)의 첫 글자! 춘분(春分)의 춘.',
    tags: ['春', '춘', '시간', '봄', '계절']
  },
  {
    id: 'm027', difficulty: 'medium', category: 'time',
    hanja: '夏',
    text: '夏\n이 한자의 뜻은 무엇인가요?',
    choices: ['봄', '여름', '가을', '겨울'],
    answer: 1,
    detail: '夏(하) — "여름"을 뜻해요! "여름 하". 春夏秋冬(춘하추동)의 夏! 하지(夏至)의 하.',
    tags: ['夏', '하', '시간', '여름', '계절']
  },
  {
    id: 'm028', difficulty: 'medium', category: 'time',
    hanja: '秋',
    text: '秋\n이 한자의 뜻은 무엇인가요?',
    choices: ['봄', '여름', '가을', '겨울'],
    answer: 2,
    detail: '秋(추) — "가을"을 뜻해요! "가을 추". 秋夕(추석), 春秋(춘추) 등에 쓰여요.',
    tags: ['秋', '추', '시간', '가을', '계절']
  },
  {
    id: 'm029', difficulty: 'medium', category: 'time',
    hanja: '冬',
    text: '冬\n이 한자의 뜻은 무엇인가요?',
    choices: ['봄', '여름', '가을', '겨울'],
    answer: 3,
    detail: '冬(동) — "겨울"을 뜻해요! "겨울 동". 春夏秋冬(춘하추동)의 마지막! 동지(冬至)의 동.',
    tags: ['冬', '동', '시간', '겨울', '계절']
  },

  // 색깔 추가
  {
    id: 'm030', difficulty: 'medium', category: 'colors',
    hanja: '黃',
    text: '黃\n이 한자의 뜻은 무엇인가요?',
    choices: ['붉은', '검은', '흰', '누를/노란'],
    answer: 3,
    detail: '黃(황) — "누르다/노란색"을 뜻해요! "누를 황". 黃金(황금), 黃沙(황사) 등에 쓰여요.',
    tags: ['黃', '황', '색깔', '누를', '노란']
  },
  {
    id: 'm031', difficulty: 'medium', category: 'colors',
    hanja: '黑',
    text: '黑\n이 한자의 뜻은 무엇인가요?',
    choices: ['흰', '검은', '붉은', '푸른'],
    answer: 1,
    detail: '黑(흑) — "검다"를 뜻해요! "검을 흑". 黑白(흑백), 黑板(흑판) 등에 쓰여요.',
    tags: ['黑', '흑', '색깔', '검은']
  },
  {
    id: 'm032', difficulty: 'medium', category: 'colors',
    hanja: '綠',
    text: '綠\n이 한자의 뜻은 무엇인가요?',
    choices: ['붉은', '노란', '초록/푸른', '검은'],
    answer: 2,
    detail: '綠(록) — "초록색/푸른색"을 뜻해요! "초록 록(녹)". 綠地(녹지), 常綠樹(상록수) 등에 쓰여요.',
    tags: ['綠', '록', '색깔', '초록']
  },

  // 자연/과학 추가
  {
    id: 'm033', difficulty: 'medium', category: 'nature',
    hanja: '光',
    text: '光\n이 한자의 뜻은 무엇인가요?',
    choices: ['어둠', '그림자', '빛', '소리'],
    answer: 2,
    detail: '光(광) — 사람 위에서 빛이 퍼지는 모양을 본뜬 글자예요! "빛 광". 光明(광명), 光速(광속) 등에 쓰여요.',
    tags: ['光', '광', '자연', '빛']
  },
  {
    id: 'm034', difficulty: 'medium', category: 'nature',
    hanja: '氣',
    text: '氣\n이 한자의 뜻은 무엇인가요?',
    choices: ['물', '불', '기운/공기', '흙'],
    answer: 2,
    detail: '氣(기) — "기운/공기"를 뜻해요! "기운 기". 空氣(공기), 天氣(천기=날씨), 氣力(기력) 등에 쓰여요.',
    tags: ['氣', '기', '자연', '기운']
  },

  // 덕목 추가
  {
    id: 'm035', difficulty: 'medium', category: 'virtue',
    hanja: '孝',
    text: '孝\n이 한자의 뜻은 무엇인가요?',
    choices: ['우정', '효도', '용기', '지혜'],
    answer: 1,
    detail: '孝(효) — 老(늙을 노)의 윗부분과 子(아들 자)가 합쳐진 글자예요! 자식이 어른을 받드는 "효도"를 뜻해요.',
    tags: ['孝', '효', '덕목', '효도']
  },
  {
    id: 'm036', difficulty: 'medium', category: 'virtue',
    hanja: '義',
    text: '義\n이 한자의 뜻은 무엇인가요?',
    choices: ['사랑', '옳을/의리', '믿음', '예의'],
    answer: 1,
    detail: '義(의) — "옳다/의리"를 뜻해요! "옳을 의". 正義(정의), 義理(의리) 등에 쓰여요.',
    tags: ['義', '의', '덕목', '옳을', '의리']
  },
  {
    id: 'm037', difficulty: 'medium', category: 'virtue',
    hanja: '勇',
    text: '勇\n이 한자의 뜻은 무엇인가요?',
    choices: ['두려울', '슬플', '용감할/날랠', '약할'],
    answer: 2,
    detail: '勇(용) — 力(힘 력)이 들어간 글자로 "용감하다/날래다"를 뜻해요! "날랠 용". 勇氣(용기) 등에 쓰여요.',
    tags: ['勇', '용', '덕목', '용감할']
  },
  {
    id: 'm038', difficulty: 'medium', category: 'virtue',
    hanja: '智',
    text: '智\n이 한자의 뜻은 무엇인가요?',
    choices: ['힘', '지혜', '용기', '예의'],
    answer: 1,
    detail: '智(지) — 知(알 지)와 日(날 일)이 합쳐진 글자로 "지혜"를 뜻해요! "슬기 지". 五常(오상)의 하나!',
    tags: ['智', '지', '덕목', '지혜']
  },
  {
    id: 'm039', difficulty: 'medium', category: 'virtue',
    hanja: '禮',
    text: '禮\n이 한자의 뜻은 무엇인가요?',
    choices: ['지혜', '용기', '예도/예절', '믿음'],
    answer: 2,
    detail: '禮(례/예) — "예도/예절"을 뜻해요! "예도 례". 禮儀(예의), 禮節(예절) 등에 쓰여요.',
    tags: ['禮', '례', '덕목', '예도', '예절']
  },
  {
    id: 'm040', difficulty: 'medium', category: 'virtue',
    hanja: '謙',
    text: '謙\n이 한자의 뜻은 무엇인가요?',
    choices: ['교만할', '겸손할', '자랑할', '뽐낼'],
    answer: 1,
    detail: '謙(겸) — 言(말씀 언)이 들어간 글자로 "겸손하다"를 뜻해요! "겸손할 겸". 謙遜(겸손)의 겸!',
    tags: ['謙', '겸', '덕목', '겸손']
  },
  {
    id: 'm041', difficulty: 'medium', category: 'virtue',
    hanja: '勤',
    text: '勤\n이 한자의 뜻은 무엇인가요?',
    choices: ['게으를', '부지런할', '느릴', '쉴'],
    answer: 1,
    detail: '勤(근) — 力(힘)이 들어간 글자로 "부지런하다"를 뜻해요! "부지런할 근". 勤勉(근면), 勤務(근무) 등에 쓰여요.',
    tags: ['勤', '근', '덕목', '부지런할']
  },
  {
    id: 'm042', difficulty: 'medium', category: 'virtue',
    hanja: '愛',
    text: '愛\n이 한자의 뜻은 무엇인가요?',
    choices: ['미울', '사랑', '슬플', '두려울'],
    answer: 1,
    detail: '愛(애) — "사랑"을 뜻해요! "사랑 애". 愛國(애국), 博愛(박애) 등에 쓰여요.',
    tags: ['愛', '애', '덕목', '사랑']
  },

  // 언어/학교 추가
  {
    id: 'm043', difficulty: 'medium', category: 'language',
    hanja: '文',
    text: '文\n이 한자의 뜻은 무엇인가요?',
    choices: ['말씀', '글월/문장', '책', '소리'],
    answer: 1,
    detail: '文(문) — "글월/문장"을 뜻해요! "글월 문". 文字(문자), 文學(문학), 漢文(한문) 등에 쓰여요.',
    tags: ['文', '문', '언어', '글월']
  },
  {
    id: 'm044', difficulty: 'medium', category: 'language',
    hanja: '話',
    text: '話\n이 한자의 뜻은 무엇인가요?',
    choices: ['글자', '말할/이야기', '책', '노래'],
    answer: 1,
    detail: '話(화) — 言(말씀 언)이 들어간 글자로 "말하다"를 뜻해요! "말씀 화". 電話(전화), 童話(동화) 등에 쓰여요.',
    tags: ['話', '화', '언어', '말할']
  },
  {
    id: 'm045', difficulty: 'medium', category: 'language',
    hanja: '讀',
    text: '讀\n이 한자의 뜻은 무엇인가요?',
    choices: ['쓸', '읽을', '가르칠', '배울'],
    answer: 1,
    detail: '讀(독) — "읽다"를 뜻해요! "읽을 독". 讀書(독서), 讀者(독자) 등에 쓰여요.',
    tags: ['讀', '독', '언어', '읽을']
  },
  {
    id: 'm046', difficulty: 'medium', category: 'language',
    hanja: '音',
    text: '音\n이 한자의 뜻은 무엇인가요?',
    choices: ['글자', '소리', '빛', '색깔'],
    answer: 1,
    detail: '音(음) — "소리"를 뜻해요! "소리 음". 音樂(음악), 音聲(음성), 發音(발음) 등에 쓰여요.',
    tags: ['音', '음', '언어', '소리']
  },
  {
    id: 'm047', difficulty: 'medium', category: 'school',
    hanja: '問',
    text: '問\n이 한자의 뜻은 무엇인가요?',
    choices: ['대답할', '물을', '가르칠', '배울'],
    answer: 1,
    detail: '問(문) — 口(입)가 門(문) 안에 있는 모양으로 "묻다"를 뜻해요! "물을 문". 問答(문답), 質問(질문) 등에 쓰여요.',
    tags: ['問', '문', '학교', '물을']
  },
  {
    id: 'm048', difficulty: 'medium', category: 'school',
    hanja: '答',
    text: '答\n이 한자의 뜻은 무엇인가요?',
    choices: ['물을', '대답할', '가르칠', '쓸'],
    answer: 1,
    detail: '答(답) — "대답하다"를 뜻해요! "대답할 답". 問答(문답), 答案(답안) 등에 쓰여요.',
    tags: ['答', '답', '학교', '대답할']
  },
  {
    id: 'm049', difficulty: 'medium', category: 'school',
    hanja: '算',
    text: '算\n이 한자의 뜻은 무엇인가요?',
    choices: ['읽을', '쓸', '셀/셈', '그릴'],
    answer: 2,
    detail: '算(산) — "셈하다/계산하다"를 뜻해요! "셈 산". 算數(산수), 計算(계산) 등에 쓰여요.',
    tags: ['算', '산', '학교', '셈']
  },
  {
    id: 'm050', difficulty: 'medium', category: 'school',
    hanja: '數',
    text: '數\n이 한자의 뜻은 무엇인가요?',
    choices: ['글자', '셀/수', '그림', '소리'],
    answer: 1,
    detail: '數(수) — "수/셈"을 뜻해요! "셀 수". 算數(산수), 數字(숫자) 등에 쓰여요.',
    tags: ['數', '수', '학교', '수', '셈']
  },

  // 생활 추가
  {
    id: 'm051', difficulty: 'medium', category: 'life',
    hanja: '衣',
    text: '衣\n이 한자의 뜻은 무엇인가요?',
    choices: ['밥', '집', '옷', '약'],
    answer: 2,
    detail: '衣(의) — 옷의 앞섶 모양을 본뜬 글자예요! "옷 의". 衣食住(의식주)의 첫 글자!',
    tags: ['衣', '의', '생활', '옷']
  },
  {
    id: 'm052', difficulty: 'medium', category: 'life',
    hanja: '住',
    text: '住\n이 한자의 뜻은 무엇인가요?',
    choices: ['먹을', '살/거주할', '입을', '잠잘'],
    answer: 1,
    detail: '住(주) — "살다/거주하다"를 뜻해요! "살 주". 衣食住(의식주)의 住! 住所(주소)의 주.',
    tags: ['住', '주', '생활', '살']
  },
  {
    id: 'm053', difficulty: 'medium', category: 'life',
    hanja: '病',
    text: '病\n이 한자의 뜻은 무엇인가요?',
    choices: ['약', '병', '건강', '운동'],
    answer: 1,
    detail: '病(병) — "병"을 뜻해요! "병 병". 病院(병원), 看病(간병) 등에 쓰여요.',
    tags: ['病', '병', '생활', '병']
  },
  {
    id: 'm054', difficulty: 'medium', category: 'life',
    hanja: '藥',
    text: '藥\n이 한자의 뜻은 무엇인가요?',
    choices: ['병', '약', '음식', '음료'],
    answer: 1,
    detail: '藥(약) — "약"을 뜻해요! "약 약". 藥局(약국), 藥水(약수) 등에 쓰여요.',
    tags: ['藥', '약', '생활', '약']
  },
  {
    id: 'm055', difficulty: 'medium', category: 'life',
    hanja: '市',
    text: '市\n이 한자의 뜻은 무엇인가요?',
    choices: ['마을', '시장/도시', '학교', '집'],
    answer: 1,
    detail: '市(시) — "시장/도시"를 뜻해요! "저자 시". 市場(시장), 都市(도시), 市民(시민) 등에 쓰여요.',
    tags: ['市', '시', '생활', '시장', '도시']
  },
  {
    id: 'm056', difficulty: 'medium', category: 'life',
    hanja: '村',
    text: '村\n이 한자의 뜻은 무엇인가요?',
    choices: ['도시', '마을', '학교', '공장'],
    answer: 1,
    detail: '村(촌) — 木(나무)와 寸(마디)이 합쳐진 글자로 "마을"을 뜻해요! "마을 촌". 農村(농촌) 등에 쓰여요.',
    tags: ['村', '촌', '생활', '마을']
  },
  {
    id: 'm057', difficulty: 'medium', category: 'people',
    hanja: '友',
    text: '友\n이 한자의 뜻은 무엇인가요?',
    choices: ['적', '벗/친구', '선생님', '가족'],
    answer: 1,
    detail: '友(우) — 손을 잡는 모양으로 "벗/친구"를 뜻해요! "벗 우". 友情(우정), 親友(친우) 등에 쓰여요.',
    tags: ['友', '우', '사람', '벗', '친구']
  },
  {
    id: 'm058', difficulty: 'medium', category: 'time',
    hanja: '古',
    text: '古\n이 한자의 뜻은 무엇인가요?',
    choices: ['새', '옛', '빠를', '느릴'],
    answer: 1,
    detail: '古(고) — "옛날/오래된"을 뜻해요! "옛 고". 古代(고대), 古典(고전) 등에 쓰여요.',
    tags: ['古', '고', '시간', '옛']
  },
  {
    id: 'm059', difficulty: 'medium', category: 'time',
    hanja: '今',
    text: '今\n이 한자의 뜻은 무엇인가요?',
    choices: ['옛', '이제/지금', '내일', '어제'],
    answer: 1,
    detail: '今(금) — "이제/지금"을 뜻해요! "이제 금". 今日(금일), 今年(금년) 등에 쓰여요.',
    tags: ['今', '금', '시간', '이제']
  },
  {
    id: 'm060', difficulty: 'medium', category: 'life',
    hanja: '新',
    text: '新\n이 한자의 뜻은 무엇인가요?',
    choices: ['옛', '새', '낡은', '무거운'],
    answer: 1,
    detail: '新(신) — "새롭다"를 뜻해요! "새 신". 新年(신년), 新聞(신문) 등에 쓰여요.',
    tags: ['新', '신', '생활', '새']
  },

  // ═══════════════════════════════════════════════
  //  고급 추가 (HARD ADD) — 25문제 h026~h050
  // ═══════════════════════════════════════════════

  {
    id: 'h026', difficulty: 'hard', category: 'idiom',
    hanja: '自業自得',
    text: '自業自得(자업자득)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['좋은 일을 하면 복을 받음', '자기가 한 일의 결과를 자기가 받음', '남을 위해 일하면 보람이 있음', '노력하면 반드시 성공함'],
    answer: 1,
    detail: '自業自得(자업자득) — 스스로(自) 한 일(業)을 스스로(自) 얻는다(得). 자기가 한 행동의 결과를 자기가 받는다는 뜻!',
    tags: ['自業自得', '자업자득', '사자성어']
  },
  {
    id: 'h027', difficulty: 'hard', category: 'idiom',
    hanja: '以心傳心',
    text: '以心傳心(이심전심)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['마음으로 마음을 전함', '마음이 맞지 않는 사람들', '말로 표현하는 것이 중요함', '빠르게 생각을 전달함'],
    answer: 0,
    detail: '以心傳心(이심전심) — 마음(心)으로 마음(心)을 전한다(傳). 말하지 않아도 서로의 마음이 통한다는 뜻!',
    tags: ['以心傳心', '이심전심', '사자성어']
  },
  {
    id: 'h028', difficulty: 'hard', category: 'idiom',
    hanja: '竹馬故友',
    text: '竹馬故友(죽마고우)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['말을 잘 타는 친구', '어릴 때부터의 오랜 친구', '고향이 같은 친구', '함께 공부한 친구'],
    answer: 1,
    detail: '竹馬故友(죽마고우) — 대나무(竹) 말(馬)을 타고 함께 놀던 옛(故) 벗(友). 어릴 때부터 함께 자란 오랜 친구!',
    tags: ['竹馬故友', '죽마고우', '사자성어']
  },
  {
    id: 'h029', difficulty: 'hard', category: 'idiom',
    hanja: '有備無患',
    text: '有備無患(유비무환)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['재난은 막을 수 없다', '준비가 있으면 근심이 없다', '걱정이 없으면 행복하다', '열심히 하면 반드시 성공한다'],
    answer: 1,
    detail: '有備無患(유비무환) — 준비(備)가 있으면(有) 근심(患)이 없다(無). 미리 준비하면 어떤 어려움도 없다는 뜻!',
    tags: ['有備無患', '유비무환', '사자성어']
  },
  {
    id: 'h030', difficulty: 'hard', category: 'idiom',
    hanja: '漁父之利',
    text: '漁父之利(어부지리)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['어부는 항상 이익을 얻는다', '두 편이 싸우는 사이 제3자가 이익을 얻음', '열심히 일하면 이익을 얻음', '바다에서 고기를 잡으면 이익이 크다'],
    answer: 1,
    detail: '漁父之利(어부지리) — 어부(漁父)의 이익(利). 도요새와 조개가 싸우는 사이 어부가 둘 다 잡았다는 이야기에서 유래!',
    tags: ['漁父之利', '어부지리', '사자성어']
  },
  {
    id: 'h031', difficulty: 'hard', category: 'idiom',
    hanja: '傍若無人',
    text: '傍若無人(방약무인)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['주변에 아무도 없음', '주위를 의식하지 않고 거리낌 없이 행동함', '혼자 있을 때 편안함', '무리 중에서 혼자 돋보임'],
    answer: 1,
    detail: '傍若無人(방약무인) — 곁(傍)에 사람(人)이 없는(無) 것 같이(若) 행동함. 남을 전혀 의식하지 않고 제멋대로 행동하는 것!',
    tags: ['傍若無人', '방약무인', '사자성어']
  },
  {
    id: 'h032', difficulty: 'hard', category: 'idiom',
    hanja: '結草報恩',
    text: '結草報恩(결초보은)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['풀로 집을 짓는 것', '죽어서도 은혜를 갚음', '자연에 감사하는 마음', '작은 것으로도 은혜를 갚는 것'],
    answer: 1,
    detail: '結草報恩(결초보은) — 풀(草)을 엮어(結) 은혜(恩)를 갚는다(報). 죽어서도 은혜를 잊지 않고 갚는다는 뜻!',
    tags: ['結草報恩', '결초보은', '사자성어']
  },
  {
    id: 'h033', difficulty: 'hard', category: 'idiom',
    hanja: '近墨者黑',
    text: '近墨者黑(근묵자흑)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['먹을 가까이 하면 손이 검어진다', '나쁜 환경에 있으면 나쁜 영향을 받는다', '열심히 공부하면 성공한다', '글씨를 많이 쓰면 잘 쓰게 된다'],
    answer: 1,
    detail: '近墨者黑(근묵자흑) — 먹(墨)을 가까이(近)하는 자(者)는 검어진다(黑). 주변 환경이 사람에게 미치는 영향을 경고해요!',
    tags: ['近墨者黑', '근묵자흑', '사자성어']
  },
  {
    id: 'h034', difficulty: 'hard', category: 'idiom',
    hanja: '三人成虎',
    text: '三人成虎(삼인성호)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['세 사람이 힘을 합치면 호랑이도 이김', '거짓말도 여러 번 들으면 믿게 됨', '세 명이서 호랑이를 사냥함', '무리의 힘은 강하다'],
    answer: 1,
    detail: '三人成虎(삼인성호) — 세(三) 사람(人)이 말하면 호랑이(虎)가 생긴다(成). 근거 없는 말도 여러 사람이 하면 사실처럼 믿힌다는 뜻!',
    tags: ['三人成虎', '삼인성호', '사자성어']
  },
  {
    id: 'h035', difficulty: 'hard', category: 'idiom',
    hanja: '囊中之錐',
    text: '囊中之錐(낭중지추)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['자루 속에 숨어 있는 도둑', '재능 있는 사람은 숨어 있어도 드러남', '위험한 물건은 조심해서 보관해야 함', '작은 것이 큰 역할을 함'],
    answer: 1,
    detail: '囊中之錐(낭중지추) — 자루(囊) 속(中)의 송곳(錐). 뛰어난 재능을 가진 사람은 숨어 있어도 결국 드러난다는 뜻!',
    tags: ['囊中之錐', '낭중지추', '사자성어']
  },
  {
    id: 'h036', difficulty: 'hard', category: 'idiom',
    hanja: '脣亡齒寒',
    text: '脣亡齒寒(순망치한)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['입술과 이가 서로 돕는 관계', '입술이 없으면 이가 시리다 (서로 의지하는 관계)', '가까운 사이에도 예의가 필요함', '작은 부분이 전체에 영향을 미침'],
    answer: 1,
    detail: '脣亡齒寒(순망치한) — 입술(脣)이 없으면(亡) 이(齒)가 시리다(寒). 서로 의존하는 관계에서 한쪽이 없어지면 나머지도 위태롭다는 뜻!',
    tags: ['脣亡齒寒', '순망치한', '사자성어']
  },
  {
    id: 'h037', difficulty: 'hard', category: 'idiom',
    hanja: '一刀兩斷',
    text: '一刀兩斷(일도양단)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['칼로 두 번 베어야 잘린다', '칼 하나로 단번에 둘로 자름 (일을 시원스레 처리함)', '두 사람이 힘을 합쳐 결정함', '서로 의견을 나누어 결정함'],
    answer: 1,
    detail: '一刀兩斷(일도양단) — 칼(刀) 하나(一)로 단번에 둘(兩)로 자름(斷). 일을 단호하고 빠르게 결단함!',
    tags: ['一刀兩斷', '일도양단', '사자성어']
  },
  {
    id: 'h038', difficulty: 'hard', category: 'idiom',
    hanja: '五十步百步',
    text: '五十步百步(오십보백보)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['백 번 노력하면 성공한다', '조금 낫고 못한 것이 본질적으로 같다', '쉬운 것부터 해야 한다', '오십 번 실패 후에 성공한다'],
    answer: 1,
    detail: '五十步百步(오십보백보) — 전쟁터에서 50보 도망친 자가 100보 도망친 자를 비웃는 이야기. 대동소이(大同小異)함을 뜻해요!',
    tags: ['五十步百步', '오십보백보', '사자성어']
  },

  // 고전
  {
    id: 'h039', difficulty: 'hard', category: 'classical',
    hanja: '過猶不及',
    text: '過猶不及(과유불급)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['실수를 반복하지 말라', '지나친 것은 모자란 것과 같다', '너무 앞서가면 위험하다', '많을수록 좋다'],
    answer: 1,
    detail: '過猶不及(과유불급) — 지나침(過)은 오히려(猶) 못 미침(不及)과 같다. 논어(論語)의 말씀으로 중용(中庸)의 중요성을 강조!',
    tags: ['過猶不及', '과유불급', '사자성어', '논어']
  },
  {
    id: 'h040', difficulty: 'hard', category: 'classical',
    hanja: '溫故知新',
    text: '溫故知新(온고지신)\n이 사자성어의 뜻은 무엇인가요?',
    choices: ['따뜻한 날씨에 새 계획을 세움', '옛것을 익혀 새것을 앎', '역사를 공부하면 미래가 보임', '새것을 알려면 옛것을 버려야 함'],
    answer: 1,
    detail: '溫故知新(온고지신) — 옛것(故)을 익혀(溫) 새것(新)을 안다(知). 공자가 스승의 자질을 말한 것! 論語에 나와요.',
    tags: ['溫故知新', '온고지신', '사자성어', '공자', '논어']
  },
  {
    id: 'h041', difficulty: 'hard', category: 'classical',
    hanja: '學而時習之',
    text: '論語의 첫 구절 "學而時習之"\n(학이시습지)의 뜻은?',
    choices: ['공부는 어릴 때 해야 한다', '배우고 때로 익히다', '학문은 평생 해야 한다', '배움에는 끝이 없다'],
    answer: 1,
    detail: '學而時習之(학이시습지) — 배우고(學) 때로(時) 익히니(習之)! 論語(논어)의 첫 구절로 공자의 학문에 대한 기쁨을 표현!',
    tags: ['學而時習之', '학이시습지', '공자', '논어', '고전']
  },
  {
    id: 'h042', difficulty: 'hard', category: 'classical',
    hanja: '格物致知',
    text: '格物致知(격물치지)\n이 구절의 뜻은 무엇인가요?',
    choices: ['물건의 격을 높이면 지혜가 생긴다', '사물의 이치를 연구하여 지식에 이름', '물건을 통해 역사를 배운다', '공부하면 지식이 늘어난다'],
    answer: 1,
    detail: '格物致知(격물치지) — 大學(대학) 8조목의 하나. 사물(物)의 이치를 궁구하여(格) 앎(知)에 이른다(致). 실사구시(實事求是) 정신!',
    tags: ['格物致知', '격물치지', '대학', '유교', '고전']
  },
  {
    id: 'h043', difficulty: 'hard', category: 'classical',
    hanja: '千字文',
    text: '千字文(천자문)에 대한 설명으로\n올바른 것은?',
    choices: ['공자가 저술한 유교 경전', '1000개의 서로 다른 한자로 이루어진 학습서', '한국 고유의 한자 학습 책', '맹자가 쓴 철학서'],
    answer: 1,
    detail: '千字文(천자문) — 중국 양(梁)나라 주흥사(周興嗣)가 지은 책. 중복 없이 1000자의 한자로 이루어진 한자 학습의 기본서!',
    tags: ['千字文', '천자문', '고전', '한자학습']
  },
  {
    id: 'h044', difficulty: 'hard', category: 'classical',
    hanja: '己所不欲 勿施於人',
    text: '"己所不欲 勿施於人"\n(기소불욕 물시어인)의 뜻은?',
    choices: ['자기가 원하는 것을 남에게 베풀어라', '자기가 하기 싫은 것을 남에게 시키지 말라', '남을 위하면 자신도 행복해진다', '공평하게 일을 나누어야 한다'],
    answer: 1,
    detail: '己所不欲 勿施於人(기소불욕 물시어인) — 자기(己)가 하고 싶지 않은(不欲) 것을 남(人)에게 시키지(施) 말라(勿). 공자의 황금률!',
    tags: ['己所不欲', '기소불욕', '공자', '논어', '고전']
  },
  {
    id: 'h045', difficulty: 'hard', category: 'classical',
    hanja: '敬天愛人',
    text: '敬天愛人(경천애인)\n이 구절의 뜻은 무엇인가요?',
    choices: ['하늘은 사람을 사랑한다', '하늘을 공경하고 사람을 사랑하라', '자연을 아끼고 사람을 존중하라', '하늘과 사람은 하나다'],
    answer: 1,
    detail: '敬天愛人(경천애인) — 하늘(天)을 공경(敬)하고 사람(人)을 사랑(愛)하라. 동학의 핵심 사상이기도 해요!',
    tags: ['敬天愛人', '경천애인', '고전', '사상']
  },
  {
    id: 'h046', difficulty: 'hard', category: 'advanced',
    hanja: '龜',
    text: '龜\n이 한자의 뜻과 대표적인 음은?',
    choices: ['뱀/사', '거북/귀', '용/룡', '봉황/봉'],
    answer: 1,
    detail: '龜(귀) — 거북의 모양을 본뜬 글자! "거북 귀". 龜甲(귀갑=거북껍데기), 거북선(龜船)에 쓰여요.',
    tags: ['龜', '귀', '동물', '거북']
  },
  {
    id: 'h047', difficulty: 'hard', category: 'radical',
    hanja: '氵',
    text: '"氵(삼수변)"이 없는 한자는\n어느 것인가요?',
    choices: ['泳(헤엄칠 영)', '洗(씻을 세)', '清(맑을 청)', '明(밝을 명)'],
    answer: 3,
    detail: '明(명)은 日(날 일)+月(달 월)로 이루어진 글자예요! 泳·洗·清에는 모두 氵(삼수변)이 들어가요.',
    tags: ['삼수변', '부수', '氵', '고급']
  },
  {
    id: 'h048', difficulty: 'hard', category: 'radical',
    hanja: '忄',
    text: '"忄(마음심변)"이 들어간\n한자가 아닌 것은?',
    choices: ['情(뜻 정)', '恨(한 한)', '快(쾌할 쾌)', '明(밝을 명)'],
    answer: 3,
    detail: '明(명)은 日+月의 합자로 心변과 관계없어요! 情(정)·恨(한)·快(쾌)에는 모두 忄(심방변)이 들어가요.',
    tags: ['심방변', '부수', '心', '고급']
  },
  {
    id: 'h049', difficulty: 'hard', category: 'classical',
    hanja: '知之爲知之',
    text: '"知之爲知之 不知爲不知\n是知也"의 뜻은?',
    choices: ['아는 것을 알고 모르는 것을 모른다고 하는 것이 앎이다', '공부를 많이 하면 모든 것을 알 수 있다', '지식은 누군가에게 배워야만 얻는다', '어려운 것을 알아야 진짜 안다고 할 수 있다'],
    answer: 0,
    detail: '知之爲知之(지지위지지) — 아는 것을 안다 하고, 모르는 것을 모른다 함, 이것이 앎이다! 공자의 말씀. 논어에 나와요.',
    tags: ['知之爲知之', '지지위지지', '공자', '논어', '고전']
  },
  {
    id: 'h050', difficulty: 'hard', category: 'classical',
    hanja: '吾日三省吾身',
    text: '"吾日三省吾身"\n(오일삼성오신)의 뜻은?',
    choices: ['나는 매일 세 가지를 배운다', '나는 매일 나 자신을 세 가지로 반성한다', '삼 일에 한 번씩 자신을 돌아본다', '스스로 반성하면 성장한다'],
    answer: 1,
    detail: '吾日三省吾身(오일삼성오신) — 나(吾)는 날마다(日) 세 가지로(三) 나 자신(吾身)을 반성(省)한다. 증자(曾子)의 말씀으로 논어에 나와요!',
    tags: ['吾日三省吾身', '오일삼성오신', '증자', '논어', '고전']
  },

];

// =============================================
//  유틸리티 함수
// =============================================

/**
 * 문제 뽑기
 * @param {Object} options
 * @param {string}   options.difficulty - 'easy'(초급) | 'medium'(중급) | 'hard'(고급) | 'all'
 * @param {string}   options.category  - 'nature' | 'numbers' | 'direction' | 'people' | 'body' |
 *                                       'school' | 'colors' | 'time' | 'country' | 'language' |
 *                                       'virtue' | 'life' | 'idiom' | 'advanced' | 'radical' |
 *                                       'classical' | 'all'
 * @param {number}   options.count     - 뽑을 문제 수
 * @returns {Array} 무작위로 섞인 문제 배열
 */
function pickHanjaQuestions({ difficulty = 'all', category = 'all', count = 10 } = {}) {
  let pool = [...HANJA_QUESTIONS];

  if (difficulty !== 'all') {
    pool = pool.filter(q => q.difficulty === difficulty);
  }

  if (category !== 'all') {
    pool = pool.filter(q => q.category === category);
  }

  // 셔플
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, Math.min(count, pool.length));
}

/**
 * 난이도 혼합 뽑기 (예: easy 4 + medium 3 + hard 3)
 * @param {Object} mix - { easy: n, medium: n, hard: n }
 * @returns {Array} 섞인 문제 배열
 */
function pickHanjaMixed(mix = { easy: 4, medium: 3, hard: 3 }) {
  const result = [
    ...pickHanjaQuestions({ difficulty: 'easy',   count: mix.easy   || 0 }),
    ...pickHanjaQuestions({ difficulty: 'medium', count: mix.medium || 0 }),
    ...pickHanjaQuestions({ difficulty: 'hard',   count: mix.hard   || 0 }),
  ];
  // 최종 셔플
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** 전체 통계 */
function hanjaStats() {
  const total = HANJA_QUESTIONS.length;
  const byDiff = {};
  const byCat = {};
  HANJA_QUESTIONS.forEach(q => {
    byDiff[q.difficulty] = (byDiff[q.difficulty] || 0) + 1;
    byCat[q.category]    = (byCat[q.category]    || 0) + 1;
  });
  return { total, byDiff, byCat };
}
