/**
 * 축구 퀴즈 문제 은행 (Soccer Question Bank)
 *
 * 사용법:
 *   <script src="question_bank_soccer.js"></script>
 *   const picked = pickQuestions({ difficulty: 'hard', count: 10 });
 *
 * 구조:
 *   difficulty: 'easy' | 'medium' | 'hard'
 *   category:   'players' | 'records' | 'history' | 'teams' | 'korea' | 'coaches'
 *   text:       문제 (개행 가능)
 *   choices:    보기 4개 배열
 *   answer:     정답 인덱스 (0~3)
 *   detail:     정답 해설 (피드백에 표시)
 *   tags:       검색용 키워드 배열
 */

const SOCCER_QUESTIONS = [

  // ═══════════════════════════════════════════════
  //  EASY — 25문제
  // ═══════════════════════════════════════════════

  {
    id: 'e001', difficulty: 'easy', category: 'history',
    text: '2022년 카타르 월드컵에서\n우승한 나라는 어디인가요?',
    choices: ['프랑스', '브라질', '아르헨티나', '포르투갈'],
    answer: 2,
    detail: '메시가 이끈 아르헨티나가 결승에서 프랑스를 승부차기로 꺾고 36년 만에 우승!',
    tags: ['월드컵', '2022', '아르헨티나', '메시']
  },
  {
    id: 'e002', difficulty: 'easy', category: 'players',
    text: '크리스티아누 호날두 선수의\n국적은 어느 나라인가요?',
    choices: ['스페인', '브라질', '이탈리아', '포르투갈'],
    answer: 3,
    detail: '호날두는 포르투갈 마데이라 섬 출신이에요!',
    tags: ['호날두', '포르투갈', '국적']
  },
  {
    id: 'e003', difficulty: 'easy', category: 'players',
    text: '\'축구의 왕\' 펠레의 국적은\n어느 나라인가요?',
    choices: ['아르헨티나', '우루과이', '브라질', '콜롬비아'],
    answer: 2,
    detail: '펠레는 브라질 출신으로 월드컵 3회 우승을 이끈 역사상 최고의 선수 중 하나!',
    tags: ['펠레', '브라질', '레전드']
  },
  {
    id: 'e004', difficulty: 'easy', category: 'players',
    text: '\'신의 손\' 골로 유명한\n아르헨티나 레전드는 누구인가요?',
    choices: ['리오넬 메시', '가브리엘 바티스투타', '세르히오 아게로', '디에고 마라도나'],
    answer: 3,
    detail: '마라도나는 1986 월드컵 8강에서 손으로 골을 넣고 "신의 손"이라 했어요!',
    tags: ['마라도나', '신의 손', '1986', '아르헨티나']
  },
  {
    id: 'e005', difficulty: 'easy', category: 'players',
    text: '네이마르 주니오르 선수는\n어느 나라 국적인가요?',
    choices: ['포르투갈', '아르헨티나', '스페인', '브라질'],
    answer: 3,
    detail: '네이마르는 브라질 상파울루 출신이에요!',
    tags: ['네이마르', '브라질']
  },
  {
    id: 'e006', difficulty: 'easy', category: 'records',
    text: '세계 최고 선수에게 주는 상인\n\'발롱도르\'를 가장 많이 받은\n선수는 누구인가요? (8회)',
    choices: ['크리스티아누 호날두', '킬리안 음바페', '리오넬 메시', '즐라탄 이브라히모비치'],
    answer: 2,
    detail: '메시는 발롱도르를 무려 8번 수상해 역대 최다 기록 보유!',
    tags: ['발롱도르', '메시', '수상']
  },
  {
    id: 'e007', difficulty: 'easy', category: 'players',
    text: '크리스티아누 호날두의 유명한\n골 세레모니 "시우우!"는\n어느 나라 말인가요?',
    choices: ['스페인어', '이탈리아어', '포르투갈어', '영어'],
    answer: 2,
    detail: '"시우우(Siuuu)"는 포르투갈어로 "예스!" 라는 감탄사에서 유래했어요!',
    tags: ['호날두', '세레모니', '시우우']
  },
  {
    id: 'e008', difficulty: 'easy', category: 'players',
    text: '파리 생제르맹을 거쳐\n레알 마드리드로 이적한\n프랑스 슈퍼스타는 누구인가요?',
    choices: ['앙투안 그리즈만', '올리비에 지루', '폴 포그바', '킬리안 음바페'],
    answer: 3,
    detail: '음바페는 2024년 레알 마드리드로 이적했어요!',
    tags: ['음바페', '프랑스', '레알 마드리드']
  },
  {
    id: 'e009', difficulty: 'easy', category: 'korea',
    text: '손흥민 선수가 뛰고 있는\n포지션은 무엇인가요?',
    choices: ['골키퍼', '센터백', '수비형 미드필더', '공격수'],
    answer: 3,
    detail: '손흥민은 토트넘 핫스퍼의 왼쪽 공격수로 뛰고 있어요!',
    tags: ['손흥민', '포지션', '공격수']
  },
  {
    id: 'e010', difficulty: 'easy', category: 'records',
    text: 'FIFA 월드컵 역사에서\n가장 많이 우승한 나라는?\n(총 5회)',
    choices: ['독일', '이탈리아', '아르헨티나', '브라질'],
    answer: 3,
    detail: '브라질은 1958·1962·1970·1994·2002년, 총 5회 우승으로 역대 최다!',
    tags: ['월드컵', '우승', '브라질', '최다']
  },
  {
    id: 'e011', difficulty: 'easy', category: 'korea',
    text: '손흥민 선수의 소속팀은\n어디인가요?',
    choices: ['맨체스터 시티', '리버풀', '토트넘 핫스퍼', '아스날'],
    answer: 2,
    detail: '손흥민은 2015년부터 토트넘 핫스퍼에서 뛰고 있어요!',
    tags: ['손흥민', '토트넘', '프리미어리그']
  },
  {
    id: 'e012', difficulty: 'easy', category: 'korea',
    text: '손흥민 선수가 토트넘에서\n달고 있는 등번호는?',
    choices: ['7번', '9번', '10번', '11번'],
    answer: 0,
    detail: '손흥민은 토트넘에서 7번을 달고 활약하고 있어요!',
    tags: ['손흥민', '등번호', '7번']
  },
  {
    id: 'e013', difficulty: 'easy', category: 'teams',
    text: '\'엘 클라시코\'는 어느 두 팀의\n경기를 부르는 말인가요?',
    choices: ['유벤투스 vs AC밀란', '맨유 vs 리버풀', 'FC 바르셀로나 vs 레알 마드리드', '첼시 vs 아스날'],
    answer: 2,
    detail: '엘 클라시코는 스페인 최강 라이벌 바르셀로나와 레알 마드리드의 대결!',
    tags: ['엘 클라시코', '바르셀로나', '레알 마드리드']
  },
  {
    id: 'e014', difficulty: 'easy', category: 'teams',
    text: 'UEFA 챔피언스 리그\n우승 트로피의 별명은?',
    choices: ['골든컵', '빅이어', '챔피언 볼', '유러피언 트로피'],
    answer: 1,
    detail: '귀처럼 크게 펼쳐진 손잡이 때문에 "빅이어(Big Ear)"라고 불려요!',
    tags: ['챔피언스리그', '트로피', '빅이어']
  },
  {
    id: 'e015', difficulty: 'easy', category: 'teams',
    text: '레알 마드리드의\n홈 경기장 이름은?',
    choices: ['캄프 누', '올드 트래포드', '산티아고 베르나베우', '안필드'],
    answer: 2,
    detail: '산티아고 베르나베우는 레알 마드리드의 전 회장 이름에서 따온 경기장이에요!',
    tags: ['레알 마드리드', '경기장', '베르나베우']
  },
  {
    id: 'e016', difficulty: 'easy', category: 'teams',
    text: '\'올드 트래포드\'는\n어느 팀의 홈 경기장인가요?',
    choices: ['리버풀', '맨체스터 유나이티드', '첼시', '아스날'],
    answer: 1,
    detail: '올드 트래포드는 "꿈의 극장"이라 불리는 맨체스터 유나이티드의 홈구장!',
    tags: ['올드 트래포드', '맨체스터 유나이티드', '경기장']
  },
  {
    id: 'e017', difficulty: 'easy', category: 'teams',
    text: '\'안필드\'는 어느 팀의\n홈 경기장인가요?',
    choices: ['에버턴', '맨체스터 시티', '리버풀', '토트넘'],
    answer: 2,
    detail: '"You\'ll Never Walk Alone"이 울려 퍼지는 리버풀의 성지 안필드!',
    tags: ['안필드', '리버풀', '경기장']
  },
  {
    id: 'e018', difficulty: 'easy', category: 'teams',
    text: '스페인 프로 축구 리그의\n이름은 무엇인가요?',
    choices: ['세리에 A', '분데스리가', '라 리가', '리그 1'],
    answer: 2,
    detail: '라 리가(La Liga)는 레알 마드리드, 바르셀로나 등이 속한 스페인 최고 리그!',
    tags: ['라 리가', '스페인', '리그']
  },
  {
    id: 'e019', difficulty: 'easy', category: 'teams',
    text: '이탈리아 프로 축구 리그의\n이름은 무엇인가요?',
    choices: ['분데스리가', '세리에 A', '프리미어리그', '에레디비시'],
    answer: 1,
    detail: '세리에 A는 유벤투스·AC밀란·인터밀란 등이 속한 이탈리아 최고 리그!',
    tags: ['세리에 A', '이탈리아', '리그']
  },
  {
    id: 'e020', difficulty: 'easy', category: 'teams',
    text: '독일 프로 축구 리그의\n이름은 무엇인가요?',
    choices: ['프리메이라 리가', '수페르리가', '분데스리가', '에레디비시'],
    answer: 2,
    detail: '분데스리가는 바이에른 뮌헨·도르트문트 등이 속한 독일 최고 리그!',
    tags: ['분데스리가', '독일', '리그']
  },
  {
    id: 'e021', difficulty: 'easy', category: 'teams',
    text: '축구 경기 정규 시간은\n총 몇 분인가요?',
    choices: ['60분', '80분', '90분', '120분'],
    answer: 2,
    detail: '전반 45분 + 후반 45분 = 총 90분! 추가시간은 별도예요.',
    tags: ['규칙', '경기시간', '90분']
  },
  {
    id: 'e022', difficulty: 'easy', category: 'teams',
    text: '축구에서 한 팀이 경기에\n내보낼 수 있는 선수는 몇 명인가요?',
    choices: ['9명', '10명', '11명', '12명'],
    answer: 2,
    detail: '축구는 한 팀 11명씩, 양팀 합쳐 22명이 뛰어요!',
    tags: ['규칙', '선수 수', '11명']
  },
  {
    id: 'e023', difficulty: 'easy', category: 'teams',
    text: '\'프리미어리그\'는\n어느 나라의 리그인가요?',
    choices: ['스페인', '프랑스', '이탈리아', '잉글랜드'],
    answer: 3,
    detail: '프리미어리그는 세계에서 가장 인기 있는 잉글랜드 프로 축구 리그!',
    tags: ['프리미어리그', '잉글랜드', '리그']
  },
  {
    id: 'e024', difficulty: 'easy', category: 'players',
    text: '리오넬 메시가 2023년에\n이적한 미국 클럽은?',
    choices: ['LA 갤럭시', '뉴욕 시티 FC', '인터 마이애미', 'LAFC'],
    answer: 2,
    detail: '메시는 2023년 PSG를 떠나 MLS 인터 마이애미로 이적해 미국 축구 붐을 일으켰어요!',
    tags: ['메시', '인터 마이애미', 'MLS', '미국']
  },
  {
    id: 'e025', difficulty: 'easy', category: 'players',
    text: '호날두가 알 나스르(사우디아라비아)\n이전에 마지막으로 속했던\n유럽 클럽은?',
    choices: ['유벤투스', '레알 마드리드', '맨체스터 유나이티드', 'PSG'],
    answer: 2,
    detail: '호날두는 2022년 맨체스터 유나이티드를 떠나 사우디아라비아 알 나스르로 이적했어요!',
    tags: ['호날두', '맨체스터 유나이티드', '알 나스르']
  },

  // ═══════════════════════════════════════════════
  //  MEDIUM — 20문제
  // ═══════════════════════════════════════════════

  {
    id: 'm001', difficulty: 'medium', category: 'history',
    text: '2010 남아공 월드컵에서\n우승한 나라는 어디인가요?',
    choices: ['브라질', '독일', '스페인', '네덜란드'],
    answer: 2,
    detail: '스페인은 이니에스타의 연장 결승골로 네덜란드를 1-0으로 꺾고 첫 우승!',
    tags: ['월드컵', '2010', '스페인', '남아공']
  },
  {
    id: 'm002', difficulty: 'medium', category: 'history',
    text: '2014 브라질 월드컵에서\n우승한 나라는 어디인가요?',
    choices: ['아르헨티나', '브라질', '독일', '네덜란드'],
    answer: 2,
    detail: '독일은 결승에서 아르헨티나를 연장 1-0으로 꺾고 24년 만에 우승!',
    tags: ['월드컵', '2014', '독일', '브라질']
  },
  {
    id: 'm003', difficulty: 'medium', category: 'history',
    text: '1998 프랑스 월드컵에서\n우승한 나라는 어디인가요?',
    choices: ['이탈리아', '독일', '브라질', '프랑스'],
    answer: 3,
    detail: '프랑스는 자국에서 열린 1998 월드컵에서 브라질을 3-0으로 꺾고 첫 우승!',
    tags: ['월드컵', '1998', '프랑스']
  },
  {
    id: 'm004', difficulty: 'medium', category: 'history',
    text: '2006 독일 월드컵에서\n우승한 나라는 어디인가요?',
    choices: ['독일', '프랑스', '포르투갈', '이탈리아'],
    answer: 3,
    detail: '이탈리아는 결승에서 프랑스를 승부차기 끝에 꺾고 4번째 우승!',
    tags: ['월드컵', '2006', '이탈리아', '독일']
  },
  {
    id: 'm005', difficulty: 'medium', category: 'records',
    text: 'UEFA 챔피언스 리그에서\n역대 가장 많이 우승한 팀은?\n(총 15회)',
    choices: ['FC 바르셀로나', 'AC 밀란', '리버풀', '레알 마드리드'],
    answer: 3,
    detail: '레알 마드리드는 챔피언스 리그에서 15회 우승한 역대 최다 우승 팀!',
    tags: ['챔피언스리그', '레알 마드리드', '최다 우승']
  },
  {
    id: 'm006', difficulty: 'medium', category: 'players',
    text: '즐라탄 이브라히모비치의\n국적은 어느 나라인가요?',
    choices: ['덴마크', '핀란드', '노르웨이', '스웨덴'],
    answer: 3,
    detail: '즐라탄은 스웨덴 말뫼 출신으로 바르셀로나·PSG·맨유·AC밀란 등을 거친 레전드!',
    tags: ['즐라탄', '스웨덴', '국적']
  },
  {
    id: 'm007', difficulty: 'medium', category: 'korea',
    text: '2002 한일 월드컵에서\n한국을 4강으로 이끈\n감독의 국적은?',
    choices: ['독일', '프랑스', '이탈리아', '네덜란드'],
    answer: 3,
    detail: '히딩크 감독은 네덜란드 출신으로 대한민국을 사상 첫 4강으로 이끌었어요!',
    tags: ['히딩크', '2002', '한국', '월드컵', '네덜란드']
  },
  {
    id: 'm008', difficulty: 'medium', category: 'records',
    text: '네이마르가 2017년 바르셀로나에서\nPSG로 이적할 때 기록한\n역대 최고 이적료는?',
    choices: ['1억 유로', '1억 5000만 유로', '2억 유로', '2억 2200만 유로'],
    answer: 3,
    detail: '네이마르의 이적료 2억 2200만 유로는 아직도 세계 역대 최고 이적료예요!',
    tags: ['네이마르', 'PSG', '이적료', '기록']
  },
  {
    id: 'm009', difficulty: 'medium', category: 'teams',
    text: 'FC 바르셀로나의\n홈 경기장 이름은?',
    choices: ['산티아고 베르나베우', '올드 트래포드', '캄프 노우', '에티하드 스타디움'],
    answer: 2,
    detail: '캄프 노우(Camp Nou)는 유럽에서 가장 큰 경기장 중 하나로 수용 인원 약 10만 명!',
    tags: ['바르셀로나', '캄프 노우', '경기장']
  },
  {
    id: 'm010', difficulty: 'medium', category: 'coaches',
    text: '"더 스페셜 원(The Special One)"이라는\n별명으로 유명한\n포르투갈 출신 감독은?',
    choices: ['루이스 필리페 스콜라리', '페르난도 산토스', '주제 무리뉴', '카를로 안첼로티'],
    answer: 2,
    detail: '무리뉴는 2004년 챔피언스리그 우승 직후 기자회견에서 "나는 스페셜 원"이라고 선언!',
    tags: ['무리뉴', '더 스페셜 원', '포르투갈', '감독']
  },
  {
    id: 'm011', difficulty: 'medium', category: 'players',
    text: '호날두가 맨체스터 유나이티드에서\n처음 이적한 빅클럽은?',
    choices: ['유벤투스', '레알 마드리드', '인터 밀란', 'PSG'],
    answer: 1,
    detail: '호날두는 2009년 맨유에서 레알 마드리드로 당시 세계 최고 이적료에 이적!',
    tags: ['호날두', '레알 마드리드', '이적']
  },
  {
    id: 'm012', difficulty: 'medium', category: 'records',
    text: '아르헨티나의 FIFA 월드컵\n총 우승 횟수는 몇 번인가요?',
    choices: ['1회', '2회', '3회', '4회'],
    answer: 2,
    detail: '아르헨티나는 1978년·1986년·2022년, 총 3회 우승했어요!',
    tags: ['아르헨티나', '월드컵', '우승']
  },
  {
    id: 'm013', difficulty: 'medium', category: 'teams',
    text: '바이에른 뮌헨의\n홈 경기장 이름은?',
    choices: ['베스트팔렌 스타디움', '볼스파렌 아레나', '알리안츠 아레나', '레드불 아레나'],
    answer: 2,
    detail: '알리안츠 아레나는 밤에 하얗게 빛나는 독특한 외관으로 유명해요!',
    tags: ['바이에른 뮌헨', '알리안츠 아레나', '경기장']
  },
  {
    id: 'm014', difficulty: 'medium', category: 'records',
    text: '프리미어리그 역대\n한 시즌 최다 득점 기록자는?\n(36골, 2022-23)',
    choices: ['모하메드 살라', '해리 케인', '에를링 홀란', '디미타르 베르바토프'],
    answer: 2,
    detail: '노르웨이 출신 에를링 홀란이 2022-23 시즌 맨시티에서 36골로 신기록!',
    tags: ['홀란', '프리미어리그', '최다 득점', '기록']
  },
  {
    id: 'm015', difficulty: 'medium', category: 'players',
    text: '레반도프스키가 바이에른 뮌헨을\n떠나 2022년 이적한 팀은?',
    choices: ['맨체스터 유나이티드', 'PSG', 'FC 바르셀로나', '레알 마드리드'],
    answer: 2,
    detail: '레반도프스키는 2022년 FC 바르셀로나로 이적해 첫 시즌부터 맹활약!',
    tags: ['레반도프스키', '바르셀로나', '이적']
  },
  {
    id: 'm016', difficulty: 'medium', category: 'players',
    text: '에를링 홀란의 국적은\n어느 나라인가요?',
    choices: ['덴마크', '스웨덴', '핀란드', '노르웨이'],
    answer: 3,
    detail: '홀란은 노르웨이 출신으로 맨체스터 시티에서 맹활약 중인 현세대 최고 스트라이커!',
    tags: ['홀란', '노르웨이', '국적']
  },
  {
    id: 'm017', difficulty: 'medium', category: 'players',
    text: '벨기에 대표팀의 핵심으로\n맨체스터 시티에서 활약하는\n\'창조적인 미드필더\'는?',
    choices: ['롬멜 루카쿠', '에당 아자르', '케빈 데브라위너', '얀 페어통언'],
    answer: 2,
    detail: '케빈 데브라위너는 세계 최고의 창조적 미드필더 중 하나로 패스 능력이 탁월해요!',
    tags: ['데브라위너', '벨기에', '맨체스터 시티']
  },
  {
    id: 'm018', difficulty: 'medium', category: 'history',
    text: '2005 UEFA 챔피언스 리그 결승에서\n3-0으로 뒤지다 역전한\n"이스탄불의 기적" 팀은?',
    choices: ['첼시', '아스날', '리버풀', '맨체스터 유나이티드'],
    answer: 2,
    detail: '리버풀은 AC밀란에 3-0으로 뒤지다 스티분 제라드 등의 활약으로 3-3 동점 후 승부차기 우승!',
    tags: ['리버풀', '이스탄불의 기적', '2005', '챔피언스리그']
  },
  {
    id: 'm019', difficulty: 'medium', category: 'korea',
    text: '손흥민이 프리미어리그에서\n아시아 선수 최초로 달성한 기록은?',
    choices: ['리그 100골', '시즌 공동 득점왕', '해트트릭 5회', '연속 10경기 득점'],
    answer: 1,
    detail: '손흥민은 2021-22 시즌 모하메드 살라와 함께 23골로 공동 득점왕을 차지! 아시아 최초!',
    tags: ['손흥민', '득점왕', '프리미어리그', '아시아 최초']
  },
  {
    id: 'm020', difficulty: 'medium', category: 'teams',
    text: 'AC 밀란과 인터 밀란의 더비를\n무엇이라고 부르나요?',
    choices: ['데르비 델 솔레', '데르비 달리탈리아', '데르비 델라 마돈니나', '데르비 디 밀라노'],
    answer: 2,
    detail: '밀라노 대성당(두오모 성당)에서 이름을 따 "데르비 델라 마돈니나"라고 불러요!',
    tags: ['AC밀란', '인터밀란', '더비', '밀라노']
  },

  // ═══════════════════════════════════════════════
  //  HARD — 35문제
  // ═══════════════════════════════════════════════

  {
    id: 'h001', difficulty: 'hard', category: 'records',
    text: 'UEFA 챔피언스 리그 역사상\n최다 득점 기록자는 누구인가요?',
    choices: ['리오넬 메시', '크리스티아누 호날두', '라울 곤살레스', '카림 벤제마'],
    answer: 1,
    detail: '호날두는 챔피언스 리그에서 통산 140골 이상을 기록한 역대 최다 득점자!',
    tags: ['챔피언스리그', '호날두', '최다 득점', '기록']
  },
  {
    id: 'h002', difficulty: 'hard', category: 'records',
    text: '2011-12시즌 클럽 한 해 최다 골인\n91골을 기록하며 역사를 쓴 선수는?',
    choices: ['크리스티아누 호날두', '즐라탄 이브라히모비치', '리오넬 메시', '게르트 뮐러'],
    answer: 2,
    detail: '메시는 2011-12시즌 FC 바르셀로나에서 단 한 해에 91골을 넣으며 세계 신기록 달성!',
    tags: ['메시', '91골', '2012', '기록', '최다']
  },
  {
    id: 'h003', difficulty: 'hard', category: 'records',
    text: 'FIFA 월드컵 역대 최다 득점자는?\n(통산 16골)',
    choices: ['호나우두 (브라질)', '미로슬라프 클로제 (독일)', '게르트 뮐러 (독일)', '펠레 (브라질)'],
    answer: 1,
    detail: '클로제는 2002·2006·2010·2014년 월드컵에 출전해 총 16골을 기록해요!',
    tags: ['클로제', '월드컵', '최다 득점', '16골']
  },
  {
    id: 'h004', difficulty: 'hard', category: 'korea',
    text: '손흥민이 바이어 레버쿠젠으로 이적 전\n유럽 첫 번째로 입단한 팀은?',
    choices: ['함부르크 SV', '도르트문트', '샬케 04', '볼프스부르크'],
    answer: 0,
    detail: '손흥민은 2010년 함부르크 SV 유소년팀으로 유럽에 진출, 2013년 레버쿠젠으로 이적!',
    tags: ['손흥민', '함부르크', '유럽', '첫 팀']
  },
  {
    id: 'h005', difficulty: 'hard', category: 'history',
    text: '2010 남아공 월드컵 결승에서\n스페인이 연장 1-0으로 꺾은 나라는?',
    choices: ['브라질', '독일', '아르헨티나', '네덜란드'],
    answer: 3,
    detail: '이니에스타의 연장 결승골로 스페인이 네덜란드를 꺾고 역사상 첫 월드컵 우승!',
    tags: ['2010', '월드컵', '스페인', '네덜란드', '이니에스타']
  },
  {
    id: 'h006', difficulty: 'hard', category: 'records',
    text: '크리스티아누 호날두가\n레알 마드리드 시절 기록한\n통산 득점은 몇 골인가요?',
    choices: ['311골', '352골', '401골', '450골'],
    answer: 3,
    detail: '호날두는 레알 마드리드에서 438경기 출전해 무려 450골을 기록했어요!',
    tags: ['호날두', '레알 마드리드', '450골', '기록']
  },
  {
    id: 'h007', difficulty: 'hard', category: 'players',
    text: '"원 클럽 맨"의 대명사로\n평생 AS 로마만을 위해 뛴\n이탈리아 레전드 10번은?',
    choices: ['알레산드로 델 피에로', '로베르토 바조', '프란체스코 토티', '필리포 인자기'],
    answer: 2,
    detail: '토티는 AS 로마에서 25년간 뛰며 307골을 기록한 원 클럽 맨의 영원한 상징!',
    tags: ['토티', 'AS 로마', '원클럽맨', '이탈리아']
  },
  {
    id: 'h008', difficulty: 'hard', category: 'history',
    text: '2018 러시아 월드컵 결승에서\n크로아티아를 4-2로 꺾고 우승한 나라는?',
    choices: ['브라질', '벨기에', '잉글랜드', '프랑스'],
    answer: 3,
    detail: '프랑스는 음바페·그리즈만 등을 앞세워 크로아티아를 4-2로 꺾고 20년 만에 우승!',
    tags: ['2018', '월드컵', '프랑스', '크로아티아']
  },
  {
    id: 'h009', difficulty: 'hard', category: 'players',
    text: '스웨덴 출신으로 바르셀로나·PSG·\nAC 밀란·맨유 등을 두루 거친\n전설적인 스트라이커는?',
    choices: ['헨릭 라르손', '프레드릭 융베리', '즐라탄 이브라히모비치', '빅토르 링쾰프'],
    answer: 2,
    detail: '즐라탄은 전 세계 명문 클럽을 거치며 통산 600골 이상을 기록한 자타공인 레전드!',
    tags: ['즐라탄', '스웨덴', '바르셀로나', 'PSG', 'AC밀란']
  },
  {
    id: 'h010', difficulty: 'hard', category: 'teams',
    text: '이탈리아 명문 "유벤투스 FC"의\n홈 도시는 어디인가요?',
    choices: ['밀라노', '로마', '토리노', '나폴리'],
    answer: 2,
    detail: '유벤투스는 이탈리아 북부 토리노에 위치하며 세리에 A 최다 우승 클럽!',
    tags: ['유벤투스', '토리노', '이탈리아']
  },
  {
    id: 'h011', difficulty: 'hard', category: 'records',
    text: '메시가 FC 바르셀로나에서\n공식 경기에 기록한\n통산 득점은 몇 골인가요?',
    choices: ['578골', '627골', '672골', '700골'],
    answer: 2,
    detail: '메시는 바르셀로나에서 778경기 출전, 672골을 기록한 역대 클럽 최다 득점자!',
    tags: ['메시', '바르셀로나', '672골', '기록']
  },
  {
    id: 'h012', difficulty: 'hard', category: 'history',
    text: '1994 미국 월드컵 결승 승부차기에서\n마지막 실축으로 이탈리아의 패배를\n결정지은 이탈리아 레전드는?',
    choices: ['파올로 말디니', '알베르토 코스타쿠르타', '로베르토 바조', '도나도니'],
    answer: 2,
    detail: '바조의 실축 장면은 축구 역사상 가장 슬프고 아름다운 패배로 기억돼요.',
    tags: ['바조', '1994', '월드컵', '실축', '이탈리아']
  },
  {
    id: 'h013', difficulty: 'hard', category: 'coaches',
    text: '맨체스터 유나이티드를 1998-99시즌\n리그+FA컵+챔피언스리그\n트레블로 이끈 감독은?',
    choices: ['케빈 키건', '알렉스 퍼거슨', '아르센 벵거', '제라르 울리에'],
    answer: 1,
    detail: '퍼거슨 경은 챔스 결승 종료 2분 전 두 골로 역전해 트레블을 달성한 축구 역사의 명장!',
    tags: ['퍼거슨', '맨체스터 유나이티드', '트레블', '1999']
  },
  {
    id: 'h014', difficulty: 'hard', category: 'records',
    text: '프리미어리그 역대\n최다 득점 기록자는?\n(통산 260골)',
    choices: ['앨런 시어러', '웨인 루니', '앤드루 콜', '프랭크 램파드'],
    answer: 0,
    detail: '앨런 시어러는 뉴캐슬·블랙번에서 통산 260골로 프리미어리그 역대 최다 득점 기록 보유!',
    tags: ['앨런 시어러', '프리미어리그', '260골', '최다 득점']
  },
  {
    id: 'h015', difficulty: 'hard', category: 'coaches',
    text: 'FC 바르셀로나의 "티키타카" 축구를\n완성해 2008-12년 무적 시대를\n연 감독은 누구인가요?',
    choices: ['루이스 엔리케', '요한 크루이프', '프랑크 레이카르트', '펩 과르디올라'],
    answer: 3,
    detail: '펩 과르디올라는 바르셀로나 감독 4년간 14개 트로피를 획득한 역대 최고의 감독 중 하나!',
    tags: ['펩 과르디올라', '바르셀로나', '티키타카', '감독']
  },
  {
    id: 'h016', difficulty: 'hard', category: 'records',
    text: '2020-21 분데스리가 시즌,\n한 시즌 41골로 역대 최다 기록을\n경신한 선수는?',
    choices: ['에를링 홀란', '로베르트 레반도프스키', '토마스 뮐러', '로베르트 피르미노'],
    answer: 1,
    detail: '레반도프스키는 게르트 뮐러의 40년 된 기록(40골)을 1골 차로 경신했어요!',
    tags: ['레반도프스키', '분데스리가', '41골', '기록']
  },
  {
    id: 'h017', difficulty: 'hard', category: 'korea',
    text: '2002 한일 월드컵에서\n대한민국을 4강으로 이끈\n네덜란드 출신 감독은?',
    choices: ['딕 아드보카트', '핌 베르베이크', '거스 히딩크', '요 보나프레'],
    answer: 2,
    detail: '히딩크 감독은 대한민국을 사상 첫 월드컵 4강으로 이끌며 국민 영웅이 됐어요!',
    tags: ['히딩크', '2002', '한국', '4강', '네덜란드']
  },
  {
    id: 'h018', difficulty: 'hard', category: 'history',
    text: '2014 브라질 월드컵 결승에서\n독일의 우승 결승골을 넣은 선수는?',
    choices: ['미로슬라프 클로제', '토마스 뮐러', '마리오 게체', '필리프 람'],
    answer: 2,
    detail: '게체는 연장 후반 8분에 결승골을 터뜨려 독일에게 24년 만의 월드컵 우승을 안겼어요!',
    tags: ['마리오 게체', '2014', '독일', '결승골']
  },
  {
    id: 'h019', difficulty: 'hard', category: 'history',
    text: '1998 프랑스 월드컵 결승에서\n브라질을 꺾은 프랑스의 스코어는?',
    choices: ['1-0', '2-0', '3-0', '4-1'],
    answer: 2,
    detail: '지단 2골, 페팃 1골로 프랑스가 브라질을 3-0으로 꺾고 사상 첫 우승!',
    tags: ['1998', '월드컵', '프랑스', '브라질', '3-0']
  },
  {
    id: 'h020', difficulty: 'hard', category: 'records',
    text: '잉글랜드가 유일하게 FIFA 월드컵을\n우승한 연도는?',
    choices: ['1958년', '1962년', '1966년', '1970년'],
    answer: 2,
    detail: '잉글랜드는 자국에서 개최된 1966년 월드컵에서 서독을 4-2로 꺾고 첫이자 유일한 우승!',
    tags: ['잉글랜드', '1966', '월드컵', '우승']
  },
  {
    id: 'h021', difficulty: 'hard', category: 'records',
    text: 'FC 바르셀로나 역대 최다 출전 선수는?\n(공식 경기 767경기)',
    choices: ['리오넬 메시', '안드레스 이니에스타', '샤비 에르난데스', '카를레스 푸욜'],
    answer: 2,
    detail: '샤비는 바르셀로나에서 767경기로 최다 출전 기록을 보유한 전설!',
    tags: ['샤비', '바르셀로나', '최다 출전', '기록']
  },
  {
    id: 'h022', difficulty: 'hard', category: 'records',
    text: '호날두가 A매치(국가대표) 경기에서\n기록한 역대 최다 득점은?\n(역대 1위)',
    choices: ['100골 이상', '110골 이상', '120골 이상', '130골 이상'],
    answer: 3,
    detail: '호날두는 포르투갈 국가대표로 130골 이상을 기록한 역대 국제 A매치 최다 득점자!',
    tags: ['호날두', '국가대표', '130골', '기록']
  },
  {
    id: 'h023', difficulty: 'hard', category: 'history',
    text: '2014 브라질 월드컵 준결승에서\n브라질이 독일에게 당한\n충격적인 패배의 스코어는?',
    choices: ['3-0', '5-1', '6-0', '7-1'],
    answer: 3,
    detail: '브라질이 자국 월드컵 준결승에서 독일에 7-1로 대패한 이 경기는 "미네이로의 비극"!',
    tags: ['2014', '브라질', '독일', '7-1', '미네이로']
  },
  {
    id: 'h024', difficulty: 'hard', category: 'players',
    text: '\'크루이프 턴\'으로 유명하며\n\'토털 풋볼\'을 완성한\n네덜란드의 축구 철학자는?',
    choices: ['루트 흘릿', '마르코 판 바스텐', '요한 크루이프', '프랑크 레이카르트'],
    answer: 2,
    detail: '요한 크루이프는 선수와 감독 모두로 축구 역사에 혁명을 일으킨 네덜란드의 전설!',
    tags: ['크루이프', '네덜란드', '토털 풋볼', '레전드']
  },
  {
    id: 'h025', difficulty: 'hard', category: 'records',
    text: '메시가 발롱도르를\n처음 수상한 연도는?',
    choices: ['2007년', '2008년', '2009년', '2010년'],
    answer: 2,
    detail: '메시는 2009년 처음 발롱도르를 수상했으며, 이후 2023년까지 총 8회 수상!',
    tags: ['메시', '발롱도르', '2009', '첫 수상']
  },
  {
    id: 'h026', difficulty: 'hard', category: 'coaches',
    text: '이탈리아 출신으로 레알 마드리드를\n2022·2024 챔피언스리그 우승으로\n이끈 감독은 누구인가요?',
    choices: ['마우리시오 포체티노', '주제 무리뉴', '카를로 안첼로티', '시메오네'],
    answer: 2,
    detail: '카를로 안첼로티는 AC밀란·첼시·맨시티·레알에서 감독하며 역대 최다 챔스 우승 감독!',
    tags: ['안첼로티', '레알 마드리드', '챔피언스리그', '이탈리아']
  },
  {
    id: 'h027', difficulty: 'hard', category: 'records',
    text: '스페인 리그(라 리가) 역대\n한 시즌 최다 득점 기록은 몇 골인가요?\n(메시 2011-12시즌)',
    choices: ['43골', '46골', '50골', '55골'],
    answer: 2,
    detail: '메시는 2011-12 라 리가 시즌 단 38경기에서 50골을 넣어 라 리가 역대 최다 기록!',
    tags: ['메시', '라 리가', '50골', '기록']
  },
  {
    id: 'h028', difficulty: 'hard', category: 'history',
    text: '1986 멕시코 월드컵 준결승에서\n마라도나가 잉글랜드를 상대로\n"세기의 골"을 몇 분에 넣었나요?',
    choices: ['45분', '51분', '55분', '63분'],
    answer: 2,
    detail: '마라도나의 드리블 돌파 세기의 골은 51분에 터졌으며, 약 11초 동안 6명을 제쳤어요!',
    tags: ['마라도나', '1986', '세기의 골', '잉글랜드', '51분']
  },
  {
    id: 'h029', difficulty: 'hard', category: 'records',
    text: '2023-24 UEFA 챔피언스 리그\n우승 팀은 어디인가요?',
    choices: ['맨체스터 시티', '바이에른 뮌헨', '레알 마드리드', 'PSG'],
    answer: 2,
    detail: '레알 마드리드는 2024년 챔스 결승에서 도르트문트를 2-0으로 꺾고 15번째 우승!',
    tags: ['챔피언스리그', '2024', '레알 마드리드', '우승']
  },
  {
    id: 'h030', difficulty: 'hard', category: 'records',
    text: '리버풀의 UEFA 챔피언스 리그\n총 우승 횟수는 몇 번인가요?',
    choices: ['4회', '5회', '6회', '7회'],
    answer: 2,
    detail: '리버풀은 1977·1978·1981·1984·2005·2019년, 총 6회 챔스 우승!',
    tags: ['리버풀', '챔피언스리그', '6회', '우승']
  },
  {
    id: 'h031', difficulty: 'hard', category: 'history',
    text: '2006 독일 월드컵에서\n득점왕(5골)을 차지한 선수는?',
    choices: ['호나우두 (브라질)', '클린스만 (독일)', '미로슬라프 클로제 (독일)', '페르난도 토레스 (스페인)'],
    answer: 2,
    detail: '클로제는 2006 자국 독일 월드컵에서 5골을 넣어 득점왕 차지!',
    tags: ['클로제', '2006', '독일', '월드컵', '득점왕']
  },
  {
    id: 'h032', difficulty: 'hard', category: 'players',
    text: '호날두가 레알 마드리드를 떠나\n2018년 이적한 이탈리아 클럽은?',
    choices: ['AC 밀란', '인터 밀란', '나폴리', '유벤투스'],
    answer: 3,
    detail: '호날두는 2018년 레알을 떠나 유벤투스로 이적, 세리에 A에서도 활약을 이어갔어요!',
    tags: ['호날두', '유벤투스', '이적', '2018']
  },
  {
    id: 'h033', difficulty: 'hard', category: 'teams',
    text: '레알 마드리드의 라이벌\n아틀레티코 마드리드 감독으로\n오래 재임한 아르헨티나 출신 감독은?',
    choices: ['디에고 시메오네', '마르셀로 빌라스 보아스', '마우리시오 포체티노', '에메리'],
    answer: 0,
    detail: '디에고 시메오네는 아틀레티코 마드리드를 라 리가 2회·챔스 결승 2회 등으로 이끈 명장!',
    tags: ['시메오네', '아틀레티코 마드리드', '아르헨티나', '감독']
  },
  {
    id: 'h034', difficulty: 'hard', category: 'records',
    text: '손흥민이 2021-22 프리미어리그에서\n공동 득점왕을 나눈 선수는?',
    choices: ['해리 케인', '크리스티안 에릭센', '사디오 마네', '모하메드 살라'],
    answer: 3,
    detail: '손흥민과 살라 모두 23골을 기록해 공동 득점왕! 손흥민은 아시아 최초의 쾌거!',
    tags: ['손흥민', '살라', '득점왕', '2022', '공동']
  },
  {
    id: 'h035', difficulty: 'hard', category: 'history',
    text: '아르헨티나가 자국에서 월드컵을\n첫 우승한 연도는?',
    choices: ['1966년', '1974년', '1978년', '1982년'],
    answer: 2,
    detail: '아르헨티나는 1978년 자국 개최 월드컵에서 네덜란드를 꺾고 첫 우승!',
    tags: ['아르헨티나', '1978', '월드컵', '첫 우승']
  },

];

// =============================================
//  유틸리티 함수
// =============================================

/**
 * 문제 뽑기
 * @param {Object} options
 * @param {string}   options.difficulty - 'easy' | 'medium' | 'hard' | 'all'
 * @param {string}   options.category  - 'players' | 'records' | 'history' | 'teams' | 'korea' | 'coaches' | 'all'
 * @param {number}   options.count     - 뽑을 문제 수
 * @returns {Array} 무작위로 섞인 문제 배열
 */
function pickQuestions({ difficulty = 'all', category = 'all', count = 10 } = {}) {
  let pool = [...SOCCER_QUESTIONS];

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
 * 난이도 혼합 뽑기 (예: easy 3 + medium 3 + hard 4)
 * @param {Object} mix - { easy: n, medium: n, hard: n }
 * @returns {Array} 섞인 문제 배열
 */
function pickMixed(mix = { easy: 3, medium: 3, hard: 4 }) {
  const result = [
    ...pickQuestions({ difficulty: 'easy',   count: mix.easy   || 0 }),
    ...pickQuestions({ difficulty: 'medium', count: mix.medium || 0 }),
    ...pickQuestions({ difficulty: 'hard',   count: mix.hard   || 0 }),
  ];
  // 최종 셔플
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** 전체 통계 */
function bankStats() {
  const total = SOCCER_QUESTIONS.length;
  const byDiff = {};
  const byCat = {};
  SOCCER_QUESTIONS.forEach(q => {
    byDiff[q.difficulty] = (byDiff[q.difficulty] || 0) + 1;
    byCat[q.category]    = (byCat[q.category]    || 0) + 1;
  });
  return { total, byDiff, byCat };
}
