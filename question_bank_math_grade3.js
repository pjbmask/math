/**
 * 초등학교 3학년 수학 문제 은행 (Math Grade 3 Question Bank)
 *
 * 사용법:
 *   <script src="question_bank_math_grade3.js"></script>
 *   const picked = pickQuestions({ category: 'addition', difficulty: 'easy', count: 10 });
 *
 * 구조:
 *   id:         고유 식별자
 *   difficulty: 'easy' | 'medium' | 'hard'
 *   category:   'addition' | 'subtraction' | 'multiplication' | 'division' | 'fractions' | 'measurement'
 *   text:       문제 (개행 가능)
 *   choices:    보기 4개 배열 (string)
 *   answer:     정답 인덱스 (0~3)
 *   detail:     정답 해설
 *   tags:       검색용 키워드 배열
 *
 * 총 110문제:
 *   덧셈(addition)       20문제  easy 8 / medium 7 / hard 5
 *   뺄셈(subtraction)    20문제  easy 8 / medium 8 / hard 4
 *   곱셈(multiplication) 20문제  easy 5 / medium 10 / hard 5
 *   나눗셈(division)     20문제  easy 8 / medium 7 / hard 5
 *   분수·소수(fractions) 15문제  easy 5 / medium 5 / hard 5
 *   측정(measurement)    15문제  easy 5 / medium 5 / hard 5
 */

const MATH_GRADE3_QUESTIONS = [

  // ═══════════════════════════════════════════════
  //  덧셈 (ADDITION) — 20문제
  // ═══════════════════════════════════════════════

  // --- easy: 세 자리 수 덧셈 (받아올림 없음) ---
  {
    id: 'a001', difficulty: 'easy', category: 'addition',
    text: '234 + 152 = ?',
    choices: ['376', '386', '396', '486'],
    answer: 1,
    detail: '일의 자리: 4+2=6, 십의 자리: 3+5=8, 백의 자리: 2+1=3 → 386',
    tags: ['덧셈', '세자리수', '받아올림없음']
  },
  {
    id: 'a002', difficulty: 'easy', category: 'addition',
    text: '312 + 245 = ?',
    choices: ['547', '557', '567', '657'],
    answer: 1,
    detail: '일의 자리: 2+5=7, 십의 자리: 1+4=5, 백의 자리: 3+2=5 → 557',
    tags: ['덧셈', '세자리수', '받아올림없음']
  },
  {
    id: 'a003', difficulty: 'easy', category: 'addition',
    text: '421 + 163 = ?',
    choices: ['574', '594', '684', '584'],
    answer: 3,
    detail: '일의 자리: 1+3=4, 십의 자리: 2+6=8, 백의 자리: 4+1=5 → 584',
    tags: ['덧셈', '세자리수', '받아올림없음']
  },
  {
    id: 'a004', difficulty: 'easy', category: 'addition',
    text: '143 + 234 = ?',
    choices: ['377', '367', '387', '477'],
    answer: 0,
    detail: '일의 자리: 3+4=7, 십의 자리: 4+3=7, 백의 자리: 1+2=3 → 377',
    tags: ['덧셈', '세자리수', '받아올림없음']
  },
  {
    id: 'a005', difficulty: 'easy', category: 'addition',
    text: '251 + 328 = ?',
    choices: ['569', '589', '679', '579'],
    answer: 3,
    detail: '일의 자리: 1+8=9, 십의 자리: 5+2=7, 백의 자리: 2+3=5 → 579',
    tags: ['덧셈', '세자리수', '받아올림없음']
  },
  {
    id: 'a006', difficulty: 'easy', category: 'addition',
    text: '132 + 215 = ?',
    choices: ['337', '447', '347', '357'],
    answer: 2,
    detail: '일의 자리: 2+5=7, 십의 자리: 3+1=4, 백의 자리: 1+2=3 → 347',
    tags: ['덧셈', '세자리수', '받아올림없음']
  },
  {
    id: 'a007', difficulty: 'easy', category: 'addition',
    text: '341 + 246 = ?',
    choices: ['577', '687', '597', '587'],
    answer: 3,
    detail: '일의 자리: 1+6=7, 십의 자리: 4+4=8, 백의 자리: 3+2=5 → 587',
    tags: ['덧셈', '세자리수', '받아올림없음']
  },
  {
    id: 'a008', difficulty: 'easy', category: 'addition',
    text: '213 + 365 = ?',
    choices: ['578', '568', '588', '678'],
    answer: 0,
    detail: '일의 자리: 3+5=8, 십의 자리: 1+6=7, 백의 자리: 2+3=5 → 578',
    tags: ['덧셈', '세자리수', '받아올림없음']
  },

  // --- medium: 세 자리 수 덧셈 (받아올림 있음) ---
  {
    id: 'a009', difficulty: 'medium', category: 'addition',
    text: '167 + 248 = ?',
    choices: ['415', '405', '425', '515'],
    answer: 0,
    detail: '7+8=15(1 받아올림), 6+4+1=11(1 받아올림), 1+2+1=4 → 415',
    tags: ['덧셈', '세자리수', '받아올림']
  },
  {
    id: 'a010', difficulty: 'medium', category: 'addition',
    text: '285 + 137 = ?',
    choices: ['412', '432', '522', '422'],
    answer: 3,
    detail: '5+7=12(1 받아올림), 8+3+1=12(1 받아올림), 2+1+1=4 → 422',
    tags: ['덧셈', '세자리수', '받아올림']
  },
  {
    id: 'a011', difficulty: 'medium', category: 'addition',
    text: '364 + 278 = ?',
    choices: ['632', '652', '742', '642'],
    answer: 3,
    detail: '4+8=12(1 받아올림), 6+7+1=14(1 받아올림), 3+2+1=6 → 642',
    tags: ['덧셈', '세자리수', '받아올림']
  },
  {
    id: 'a012', difficulty: 'medium', category: 'addition',
    text: '456 + 187 = ?',
    choices: ['633', '643', '653', '743'],
    answer: 1,
    detail: '6+7=13(1 받아올림), 5+8+1=14(1 받아올림), 4+1+1=6 → 643',
    tags: ['덧셈', '세자리수', '받아올림']
  },
  {
    id: 'a013', difficulty: 'medium', category: 'addition',
    text: '573 + 259 = ?',
    choices: ['822', '842', '832', '932'],
    answer: 2,
    detail: '3+9=12(1 받아올림), 7+5+1=13(1 받아올림), 5+2+1=8 → 832',
    tags: ['덧셈', '세자리수', '받아올림']
  },
  {
    id: 'a014', difficulty: 'medium', category: 'addition',
    text: '387 + 246 = ?',
    choices: ['633', '623', '643', '733'],
    answer: 0,
    detail: '7+6=13(1 받아올림), 8+4+1=13(1 받아올림), 3+2+1=6 → 633',
    tags: ['덧셈', '세자리수', '받아올림']
  },
  {
    id: 'a015', difficulty: 'medium', category: 'addition',
    text: '475 + 368 = ?',
    choices: ['853', '833', '943', '843'],
    answer: 3,
    detail: '5+8=13(1 받아올림), 7+6+1=14(1 받아올림), 4+3+1=8 → 843',
    tags: ['덧셈', '세자리수', '받아올림']
  },

  // --- hard: 세 자리 수 덧셈 (받아올림 연속) ---
  {
    id: 'a016', difficulty: 'hard', category: 'addition',
    text: '594 + 267 = ?',
    choices: ['851', '861', '871', '961'],
    answer: 1,
    detail: '4+7=11(1 받아올림), 9+6+1=16(1 받아올림), 5+2+1=8 → 861',
    tags: ['덧셈', '세자리수', '받아올림연속']
  },
  {
    id: 'a017', difficulty: 'hard', category: 'addition',
    text: '678 + 245 = ?',
    choices: ['913', '923', '933', '823'],
    answer: 1,
    detail: '8+5=13(1 받아올림), 7+4+1=12(1 받아올림), 6+2+1=9 → 923',
    tags: ['덧셈', '세자리수', '받아올림연속']
  },
  {
    id: 'a018', difficulty: 'hard', category: 'addition',
    text: '794 + 168 = ?',
    choices: ['952', '972', '1062', '962'],
    answer: 3,
    detail: '4+8=12(1 받아올림), 9+6+1=16(1 받아올림), 7+1+1=9 → 962',
    tags: ['덧셈', '세자리수', '받아올림연속']
  },
  {
    id: 'a019', difficulty: 'hard', category: 'addition',
    text: '567 + 389 = ?',
    choices: ['946', '956', '966', '1056'],
    answer: 1,
    detail: '7+9=16(1 받아올림), 6+8+1=15(1 받아올림), 5+3+1=9 → 956',
    tags: ['덧셈', '세자리수', '받아올림연속']
  },
  {
    id: 'a020', difficulty: 'hard', category: 'addition',
    text: '689 + 247 = ?',
    choices: ['926', '936', '946', '1036'],
    answer: 1,
    detail: '9+7=16(1 받아올림), 8+4+1=13(1 받아올림), 6+2+1=9 → 936',
    tags: ['덧셈', '세자리수', '받아올림연속']
  },

  // ═══════════════════════════════════════════════
  //  뺄셈 (SUBTRACTION) — 20문제
  // ═══════════════════════════════════════════════

  // --- easy: 세 자리 수 뺄셈 (받아내림 없음) ---
  {
    id: 's001', difficulty: 'easy', category: 'subtraction',
    text: '358 - 124 = ?',
    choices: ['224', '234', '244', '334'],
    answer: 1,
    detail: '8-4=4, 5-2=3, 3-1=2 → 234',
    tags: ['뺄셈', '세자리수', '받아내림없음']
  },
  {
    id: 's002', difficulty: 'easy', category: 'subtraction',
    text: '479 - 235 = ?',
    choices: ['244', '234', '254', '344'],
    answer: 0,
    detail: '9-5=4, 7-3=4, 4-2=2 → 244',
    tags: ['뺄셈', '세자리수', '받아내림없음']
  },
  {
    id: 's003', difficulty: 'easy', category: 'subtraction',
    text: '567 - 341 = ?',
    choices: ['216', '226', '236', '326'],
    answer: 1,
    detail: '7-1=6, 6-4=2, 5-3=2 → 226',
    tags: ['뺄셈', '세자리수', '받아내림없음']
  },
  {
    id: 's004', difficulty: 'easy', category: 'subtraction',
    text: '689 - 456 = ?',
    choices: ['233', '223', '243', '333'],
    answer: 0,
    detail: '9-6=3, 8-5=3, 6-4=2 → 233',
    tags: ['뺄셈', '세자리수', '받아내림없음']
  },
  {
    id: 's005', difficulty: 'easy', category: 'subtraction',
    text: '784 - 362 = ?',
    choices: ['412', '432', '422', '522'],
    answer: 2,
    detail: '4-2=2, 8-6=2, 7-3=4 → 422',
    tags: ['뺄셈', '세자리수', '받아내림없음']
  },
  {
    id: 's006', difficulty: 'easy', category: 'subtraction',
    text: '896 - 453 = ?',
    choices: ['433', '443', '453', '543'],
    answer: 1,
    detail: '6-3=3, 9-5=4, 8-4=4 → 443',
    tags: ['뺄셈', '세자리수', '받아내림없음']
  },
  {
    id: 's007', difficulty: 'easy', category: 'subtraction',
    text: '675 - 243 = ?',
    choices: ['422', '442', '532', '432'],
    answer: 3,
    detail: '5-3=2, 7-4=3, 6-2=4 → 432',
    tags: ['뺄셈', '세자리수', '받아내림없음']
  },
  {
    id: 's008', difficulty: 'easy', category: 'subtraction',
    text: '987 - 564 = ?',
    choices: ['413', '423', '433', '523'],
    answer: 1,
    detail: '7-4=3, 8-6=2, 9-5=4 → 423',
    tags: ['뺄셈', '세자리수', '받아내림없음']
  },

  // --- medium: 세 자리 수 뺄셈 (받아내림 있음) ---
  {
    id: 's009', difficulty: 'medium', category: 'subtraction',
    text: '532 - 178 = ?',
    choices: ['344', '364', '454', '354'],
    answer: 3,
    detail: '2-8: 받아내림→12-8=4, 십의 자리 3-1=2→2-7: 받아내림→12-7=5, 5-1-1=3 → 354',
    tags: ['뺄셈', '세자리수', '받아내림']
  },
  {
    id: 's010', difficulty: 'medium', category: 'subtraction',
    text: '614 - 285 = ?',
    choices: ['319', '329', '339', '429'],
    answer: 1,
    detail: '4-5: 받아내림→14-5=9, 십의 자리 1-1=0→0-8: 받아내림→10-8=2, 6-1-2=3 → 329',
    tags: ['뺄셈', '세자리수', '받아내림']
  },
  {
    id: 's011', difficulty: 'medium', category: 'subtraction',
    text: '743 - 367 = ?',
    choices: ['366', '476', '386', '376'],
    answer: 3,
    detail: '3-7: 받아내림→13-7=6, 십의 자리 4-1=3→3-6: 받아내림→13-6=7, 7-1-3=3 → 376',
    tags: ['뺄셈', '세자리수', '받아내림']
  },
  {
    id: 's012', difficulty: 'medium', category: 'subtraction',
    text: '821 - 456 = ?',
    choices: ['355', '375', '365', '465'],
    answer: 2,
    detail: '1-6: 받아내림→11-6=5, 십의 자리 2-1=1→1-5: 받아내림→11-5=6, 8-1-4=3 → 365',
    tags: ['뺄셈', '세자리수', '받아내림']
  },
  {
    id: 's013', difficulty: 'medium', category: 'subtraction',
    text: '905 - 348 = ?',
    choices: ['547', '567', '657', '557'],
    answer: 3,
    detail: '5-8: 십의 자리가 0이므로 백에서 먼저 받아내림→15-8=7, 9-4=5, 8-3=5... 아니면: 905-348 = 557',
    tags: ['뺄셈', '세자리수', '0포함', '받아내림']
  },
  {
    id: 's014', difficulty: 'medium', category: 'subtraction',
    text: '700 - 348 = ?',
    choices: ['362', '342', '452', '352'],
    answer: 3,
    detail: '700-348: 700=699+1처럼 생각 → 699-348=351, 351+1=352',
    tags: ['뺄셈', '세자리수', '0포함', '받아내림']
  },
  {
    id: 's015', difficulty: 'medium', category: 'subtraction',
    text: '803 - 567 = ?',
    choices: ['226', '246', '236', '336'],
    answer: 2,
    detail: '803-567: 받아내림 연속. 3-7→받아내림(0이 10으로)→13-7=6, 9-6=3... 실제로 803-567=236',
    tags: ['뺄셈', '세자리수', '0포함', '받아내림']
  },
  {
    id: 's016', difficulty: 'medium', category: 'subtraction',
    text: '600 - 247 = ?',
    choices: ['343', '363', '353', '453'],
    answer: 2,
    detail: '600-247: 받아내림 연속. 600-247=353',
    tags: ['뺄셈', '세자리수', '0포함', '받아내림']
  },

  // --- hard: 1000에서 빼기, 받아내림 연속 ---
  {
    id: 's017', difficulty: 'hard', category: 'subtraction',
    text: '1000 - 456 = ?',
    choices: ['554', '534', '644', '544'],
    answer: 3,
    detail: '456 + 544 = 1000 이므로 정답은 544',
    tags: ['뺄셈', '1000', '받아내림연속']
  },
  {
    id: 's018', difficulty: 'hard', category: 'subtraction',
    text: '1000 - 387 = ?',
    choices: ['613', '603', '623', '713'],
    answer: 0,
    detail: '387 + 613 = 1000 이므로 정답은 613',
    tags: ['뺄셈', '1000', '받아내림연속']
  },
  {
    id: 's019', difficulty: 'hard', category: 'subtraction',
    text: '1000 - 752 = ?',
    choices: ['238', '258', '348', '248'],
    answer: 3,
    detail: '752 + 248 = 1000 이므로 정답은 248',
    tags: ['뺄셈', '1000', '받아내림연속']
  },
  {
    id: 's020', difficulty: 'hard', category: 'subtraction',
    text: '501 - 278 = ?',
    choices: ['213', '233', '323', '223'],
    answer: 3,
    detail: '501-278: 1-8→받아내림(0이 10으로)→11-8=3, 9-7=2, 4-2=2 → 223',
    tags: ['뺄셈', '세자리수', '0포함', '받아내림']
  },

  // ═══════════════════════════════════════════════
  //  곱셈 (MULTIPLICATION) — 20문제
  // ═══════════════════════════════════════════════

  // --- easy: 구구단 6~9단 ---
  {
    id: 'm001', difficulty: 'easy', category: 'multiplication',
    text: '6 × 7 = ?',
    choices: ['36', '48', '42', '54'],
    answer: 2,
    detail: '6×7=42 (6단: 6, 12, 18, 24, 30, 36, 42)',
    tags: ['곱셈', '구구단', '6단']
  },
  {
    id: 'm002', difficulty: 'easy', category: 'multiplication',
    text: '7 × 8 = ?',
    choices: ['48', '56', '63', '64'],
    answer: 1,
    detail: '7×8=56 (7단: 7, 14, 21, 28, 35, 42, 49, 56)',
    tags: ['곱셈', '구구단', '7단']
  },
  {
    id: 'm003', difficulty: 'easy', category: 'multiplication',
    text: '8 × 9 = ?',
    choices: ['81', '72', '64', '90'],
    answer: 1,
    detail: '8×9=72 (8단: 8, 16, 24, 32, 40, 48, 56, 64, 72)',
    tags: ['곱셈', '구구단', '8단']
  },
  {
    id: 'm004', difficulty: 'easy', category: 'multiplication',
    text: '6 × 9 = ?',
    choices: ['63', '56', '54', '48'],
    answer: 2,
    detail: '6×9=54 (6단: 6, 12, 18, 24, 30, 36, 42, 48, 54)',
    tags: ['곱셈', '구구단', '6단']
  },
  {
    id: 'm005', difficulty: 'easy', category: 'multiplication',
    text: '7 × 7 = ?',
    choices: ['42', '49', '48', '56'],
    answer: 1,
    detail: '7×7=49 (7단: 7, 14, 21, 28, 35, 42, 49)',
    tags: ['곱셈', '구구단', '7단']
  },

  // --- medium: 두 자리 수 × 한 자리 수 ---
  {
    id: 'm006', difficulty: 'medium', category: 'multiplication',
    text: '12 × 4 = ?',
    choices: ['44', '52', '56', '48'],
    answer: 3,
    detail: '2×4=8, 1×4=4 → 48',
    tags: ['곱셈', '두자리×한자리']
  },
  {
    id: 'm007', difficulty: 'medium', category: 'multiplication',
    text: '23 × 3 = ?',
    choices: ['63', '66', '72', '69'],
    answer: 3,
    detail: '3×3=9, 2×3=6 → 69',
    tags: ['곱셈', '두자리×한자리']
  },
  {
    id: 'm008', difficulty: 'medium', category: 'multiplication',
    text: '21 × 4 = ?',
    choices: ['80', '84', '82', '88'],
    answer: 1,
    detail: '1×4=4, 2×4=8 → 84',
    tags: ['곱셈', '두자리×한자리']
  },
  {
    id: 'm009', difficulty: 'medium', category: 'multiplication',
    text: '32 × 3 = ?',
    choices: ['93', '90', '99', '96'],
    answer: 3,
    detail: '2×3=6, 3×3=9 → 96',
    tags: ['곱셈', '두자리×한자리']
  },
  {
    id: 'm010', difficulty: 'medium', category: 'multiplication',
    text: '11 × 8 = ?',
    choices: ['96', '88', '80', '99'],
    answer: 1,
    detail: '1×8=8, 1×8=8 → 88',
    tags: ['곱셈', '두자리×한자리']
  },
  {
    id: 'm011', difficulty: 'medium', category: 'multiplication',
    text: '14 × 7 = ?',
    choices: ['91', '112', '98', '105'],
    answer: 2,
    detail: '4×7=28(받아올림 2), 1×7+2=9 → 98',
    tags: ['곱셈', '두자리×한자리', '받아올림']
  },
  {
    id: 'm012', difficulty: 'medium', category: 'multiplication',
    text: '16 × 5 = ?',
    choices: ['85', '90', '75', '80'],
    answer: 3,
    detail: '6×5=30(받아올림 3), 1×5+3=8 → 80',
    tags: ['곱셈', '두자리×한자리', '받아올림']
  },
  {
    id: 'm013', difficulty: 'medium', category: 'multiplication',
    text: '25 × 4 = ?',
    choices: ['95', '105', '100', '110'],
    answer: 2,
    detail: '5×4=20(받아올림 2), 2×4+2=10 → 100',
    tags: ['곱셈', '두자리×한자리', '받아올림']
  },
  {
    id: 'm014', difficulty: 'medium', category: 'multiplication',
    text: '38 × 2 = ?',
    choices: ['74', '72', '78', '76'],
    answer: 3,
    detail: '8×2=16(받아올림 1), 3×2+1=7 → 76',
    tags: ['곱셈', '두자리×한자리', '받아올림']
  },
  {
    id: 'm015', difficulty: 'medium', category: 'multiplication',
    text: '17 × 6 = ?',
    choices: ['96', '102', '100', '108'],
    answer: 1,
    detail: '7×6=42(받아올림 4), 1×6+4=10 → 102',
    tags: ['곱셈', '두자리×한자리', '받아올림']
  },

  // --- hard: 두 자리 × 한 자리 (세 자리 결과) ---
  {
    id: 'm016', difficulty: 'hard', category: 'multiplication',
    text: '24 × 4 = ?',
    choices: ['88', '100', '92', '96'],
    answer: 3,
    detail: '4×4=16(받아올림 1), 2×4+1=9 → 96',
    tags: ['곱셈', '두자리×한자리', '받아올림']
  },
  {
    id: 'm017', difficulty: 'hard', category: 'multiplication',
    text: '35 × 3 = ?',
    choices: ['99', '108', '102', '105'],
    answer: 3,
    detail: '5×3=15(받아올림 1), 3×3+1=10 → 105',
    tags: ['곱셈', '두자리×한자리', '받아올림']
  },
  {
    id: 'm018', difficulty: 'hard', category: 'multiplication',
    text: '27 × 4 = ?',
    choices: ['104', '108', '100', '112'],
    answer: 1,
    detail: '7×4=28(받아올림 2), 2×4+2=10 → 108',
    tags: ['곱셈', '두자리×한자리', '받아올림']
  },
  {
    id: 'm019', difficulty: 'hard', category: 'multiplication',
    text: '46 × 3 = ?',
    choices: ['135', '141', '138', '132'],
    answer: 2,
    detail: '6×3=18(받아올림 1), 4×3+1=13 → 138',
    tags: ['곱셈', '두자리×한자리', '받아올림']
  },
  {
    id: 'm020', difficulty: 'hard', category: 'multiplication',
    text: '52 × 4 = ?',
    choices: ['206', '204', '210', '208'],
    answer: 3,
    detail: '2×4=8, 5×4=20 → 208',
    tags: ['곱셈', '두자리×한자리']
  },

  // ═══════════════════════════════════════════════
  //  나눗셈 (DIVISION) — 20문제
  // ═══════════════════════════════════════════════

  // --- easy: 구구단 기반 나눗셈 ---
  {
    id: 'd001', difficulty: 'easy', category: 'division',
    text: '12 ÷ 3 = ?',
    choices: ['3', '6', '4', '5'],
    answer: 2,
    detail: '3 × 4 = 12 이므로 12 ÷ 3 = 4',
    tags: ['나눗셈', '구구단', '3단']
  },
  {
    id: 'd002', difficulty: 'easy', category: 'division',
    text: '15 ÷ 5 = ?',
    choices: ['4', '3', '2', '5'],
    answer: 1,
    detail: '5 × 3 = 15 이므로 15 ÷ 5 = 3',
    tags: ['나눗셈', '구구단', '5단']
  },
  {
    id: 'd003', difficulty: 'easy', category: 'division',
    text: '20 ÷ 4 = ?',
    choices: ['4', '6', '7', '5'],
    answer: 3,
    detail: '4 × 5 = 20 이므로 20 ÷ 4 = 5',
    tags: ['나눗셈', '구구단', '4단']
  },
  {
    id: 'd004', difficulty: 'easy', category: 'division',
    text: '24 ÷ 6 = ?',
    choices: ['3', '4', '5', '6'],
    answer: 1,
    detail: '6 × 4 = 24 이므로 24 ÷ 6 = 4',
    tags: ['나눗셈', '구구단', '6단']
  },
  {
    id: 'd005', difficulty: 'easy', category: 'division',
    text: '28 ÷ 7 = ?',
    choices: ['5', '3', '6', '4'],
    answer: 3,
    detail: '7 × 4 = 28 이므로 28 ÷ 7 = 4',
    tags: ['나눗셈', '구구단', '7단']
  },
  {
    id: 'd006', difficulty: 'easy', category: 'division',
    text: '36 ÷ 9 = ?',
    choices: ['3', '5', '4', '6'],
    answer: 2,
    detail: '9 × 4 = 36 이므로 36 ÷ 9 = 4',
    tags: ['나눗셈', '구구단', '9단']
  },
  {
    id: 'd007', difficulty: 'easy', category: 'division',
    text: '32 ÷ 8 = ?',
    choices: ['3', '4', '5', '6'],
    answer: 1,
    detail: '8 × 4 = 32 이므로 32 ÷ 8 = 4',
    tags: ['나눗셈', '구구단', '8단']
  },
  {
    id: 'd008', difficulty: 'easy', category: 'division',
    text: '42 ÷ 6 = ?',
    choices: ['6', '8', '7', '9'],
    answer: 2,
    detail: '6 × 7 = 42 이므로 42 ÷ 6 = 7',
    tags: ['나눗셈', '구구단', '6단']
  },

  // --- medium: 구구단 기반 나눗셈 (7~9단) ---
  {
    id: 'd009', difficulty: 'medium', category: 'division',
    text: '56 ÷ 7 = ?',
    choices: ['6', '7', '9', '8'],
    answer: 3,
    detail: '7 × 8 = 56 이므로 56 ÷ 7 = 8',
    tags: ['나눗셈', '구구단', '7단']
  },
  {
    id: 'd010', difficulty: 'medium', category: 'division',
    text: '48 ÷ 8 = ?',
    choices: ['5', '6', '7', '8'],
    answer: 1,
    detail: '8 × 6 = 48 이므로 48 ÷ 8 = 6',
    tags: ['나눗셈', '구구단', '8단']
  },
  {
    id: 'd011', difficulty: 'medium', category: 'division',
    text: '63 ÷ 9 = ?',
    choices: ['6', '7', '8', '9'],
    answer: 1,
    detail: '9 × 7 = 63 이므로 63 ÷ 9 = 7',
    tags: ['나눗셈', '구구단', '9단']
  },
  {
    id: 'd012', difficulty: 'medium', category: 'division',
    text: '72 ÷ 8 = ?',
    choices: ['7', '8', '9', '10'],
    answer: 2,
    detail: '8 × 9 = 72 이므로 72 ÷ 8 = 9',
    tags: ['나눗셈', '구구단', '8단']
  },
  {
    id: 'd013', difficulty: 'medium', category: 'division',
    text: '45 ÷ 9 = ?',
    choices: ['4', '5', '6', '7'],
    answer: 1,
    detail: '9 × 5 = 45 이므로 45 ÷ 9 = 5',
    tags: ['나눗셈', '구구단', '9단']
  },
  {
    id: 'd014', difficulty: 'medium', category: 'division',
    text: '54 ÷ 6 = ?',
    choices: ['7', '9', '8', '10'],
    answer: 1,
    detail: '6 × 9 = 54 이므로 54 ÷ 6 = 9',
    tags: ['나눗셈', '구구단', '6단']
  },
  {
    id: 'd015', difficulty: 'medium', category: 'division',
    text: '40 ÷ 5 = ?',
    choices: ['6', '7', '8', '9'],
    answer: 2,
    detail: '5 × 8 = 40 이므로 40 ÷ 5 = 8',
    tags: ['나눗셈', '구구단', '5단']
  },

  // --- hard: 두 자리 결과 나눗셈 ---
  {
    id: 'd016', difficulty: 'hard', category: 'division',
    text: '60 ÷ 4 = ?',
    choices: ['12', '13', '14', '15'],
    answer: 3,
    detail: '4 × 15 = 60 이므로 60 ÷ 4 = 15',
    tags: ['나눗셈', '두자리결과']
  },
  {
    id: 'd017', difficulty: 'hard', category: 'division',
    text: '84 ÷ 7 = ?',
    choices: ['11', '12', '13', '14'],
    answer: 1,
    detail: '7 × 12 = 84 이므로 84 ÷ 7 = 12',
    tags: ['나눗셈', '두자리결과']
  },
  {
    id: 'd018', difficulty: 'hard', category: 'division',
    text: '96 ÷ 8 = ?',
    choices: ['10', '11', '12', '13'],
    answer: 2,
    detail: '8 × 12 = 96 이므로 96 ÷ 8 = 12',
    tags: ['나눗셈', '두자리결과']
  },
  {
    id: 'd019', difficulty: 'hard', category: 'division',
    text: '75 ÷ 5 = ?',
    choices: ['13', '15', '14', '16'],
    answer: 1,
    detail: '5 × 15 = 75 이므로 75 ÷ 5 = 15',
    tags: ['나눗셈', '두자리결과']
  },
  {
    id: 'd020', difficulty: 'hard', category: 'division',
    text: '66 ÷ 6 = ?',
    choices: ['9', '10', '11', '12'],
    answer: 2,
    detail: '6 × 11 = 66 이므로 66 ÷ 6 = 11',
    tags: ['나눗셈', '두자리결과']
  },

  // ═══════════════════════════════════════════════
  //  분수·소수 (FRACTIONS & DECIMALS) — 15문제
  // ═══════════════════════════════════════════════

  // --- easy ---
  {
    id: 'f001', difficulty: 'easy', category: 'fractions',
    text: '1/2 + 1/2 = ?',
    choices: ['1/4', '1/2', '1', '2'],
    answer: 2,
    detail: '분모가 같은 분수의 덧셈: 분자끼리만 더하면 2/2 = 1',
    tags: ['분수', '동분모', '덧셈']
  },
  {
    id: 'f002', difficulty: 'easy', category: 'fractions',
    text: '2/5 + 1/5 = ?',
    choices: ['3/10', '3/5', '1/5', '4/5'],
    answer: 1,
    detail: '분모가 같으므로 분자끼리: 2+1=3 → 3/5',
    tags: ['분수', '동분모', '덧셈']
  },
  {
    id: 'f003', difficulty: 'easy', category: 'fractions',
    text: '3/4 - 1/4 = ?',
    choices: ['1/4', '2/4', '3/4', '1'],
    answer: 1,
    detail: '분모가 같으므로 분자끼리: 3-1=2 → 2/4',
    tags: ['분수', '동분모', '뺄셈']
  },
  {
    id: 'f004', difficulty: 'easy', category: 'fractions',
    text: '분수 5/8에서\n분자는 무엇인가요?',
    choices: ['1', '3', '5', '8'],
    answer: 2,
    detail: '분수 □/△에서 □는 분자, △는 분모입니다. 5/8의 분자는 5',
    tags: ['분수', '분자', '분모', '개념']
  },
  {
    id: 'f005', difficulty: 'easy', category: 'fractions',
    text: '분수 5/8에서\n분모는 무엇인가요?',
    choices: ['3', '5', '7', '8'],
    answer: 3,
    detail: '분수 □/△에서 △는 분모입니다. 5/8의 분모는 8',
    tags: ['분수', '분자', '분모', '개념']
  },

  // --- medium ---
  {
    id: 'f006', difficulty: 'medium', category: 'fractions',
    text: '1/2와 크기가 같은\n분수는 무엇인가요?',
    choices: ['1/3', '2/3', '2/4', '3/4'],
    answer: 2,
    detail: '1/2 = 2/4 (분자와 분모를 같은 수로 곱하면 크기가 같습니다)',
    tags: ['분수', '동치분수', '크기비교']
  },
  {
    id: 'f007', difficulty: 'medium', category: 'fractions',
    text: '0.1이 7개이면\n얼마인가요?',
    choices: ['0.07', '0.7', '7', '70'],
    answer: 1,
    detail: '0.1이 7개 → 0.1 × 7 = 0.7',
    tags: ['소수', '0.1단위', '개념']
  },
  {
    id: 'f008', difficulty: 'medium', category: 'fractions',
    text: '0.3 + 0.5 = ?',
    choices: ['0.08', '0.8', '8', '0.35'],
    answer: 1,
    detail: '소수끼리 더하기: 3+5=8이므로 0.3+0.5=0.8',
    tags: ['소수', '덧셈']
  },
  {
    id: 'f009', difficulty: 'medium', category: 'fractions',
    text: '1.2 + 0.5 = ?',
    choices: ['1.5', '1.7', '2.0', '1.25'],
    answer: 1,
    detail: '소수점 자리를 맞춰 더하기: 1.2 + 0.5 = 1.7',
    tags: ['소수', '덧셈']
  },
  {
    id: 'f010', difficulty: 'medium', category: 'fractions',
    text: '1보다 작은 분수를\n고르세요.',
    choices: ['5/3', '7/4', '3/5', '8/5'],
    answer: 2,
    detail: '분자 < 분모이면 1보다 작습니다. 3/5는 분자 3 < 분모 5',
    tags: ['분수', '크기비교', '진분수']
  },

  // --- hard ---
  {
    id: 'f011', difficulty: 'hard', category: 'fractions',
    text: '1.8 - 0.6 = ?',
    choices: ['1.0', '1.2', '1.4', '1.8'],
    answer: 1,
    detail: '소수점 자리를 맞춰 빼기: 1.8 - 0.6 = 1.2',
    tags: ['소수', '뺄셈']
  },
  {
    id: 'f012', difficulty: 'hard', category: 'fractions',
    text: '0.9 + 0.4 = ?',
    choices: ['1.1', '1.3', '1.4', '0.13'],
    answer: 1,
    detail: '9+4=13이므로 0.9+0.4=1.3 (1 넘어감에 주의)',
    tags: ['소수', '덧셈', '받아올림']
  },
  {
    id: 'f013', difficulty: 'hard', category: 'fractions',
    text: '2.5 - 1.3 = ?',
    choices: ['1.0', '1.1', '1.2', '1.3'],
    answer: 2,
    detail: '소수점 자리를 맞춰 빼기: 2.5 - 1.3 = 1.2',
    tags: ['소수', '뺄셈']
  },
  {
    id: 'f014', difficulty: 'hard', category: 'fractions',
    text: '단위분수 중 가장 큰\n분수를 고르세요.\n(단위분수: 분자가 1인 분수)',
    choices: ['1/5', '1/4', '1/3', '1/2'],
    answer: 3,
    detail: '단위분수는 분모가 작을수록 큽니다. 1/2 > 1/3 > 1/4 > 1/5',
    tags: ['분수', '단위분수', '크기비교']
  },
  {
    id: 'f015', difficulty: 'hard', category: 'fractions',
    text: '4/6 - 2/6 = ?',
    choices: ['2/6', '3/6', '1/6', '4/6'],
    answer: 0,
    detail: '분모가 같으므로 분자끼리: 4-2=2 → 2/6',
    tags: ['분수', '동분모', '뺄셈']
  },

  // ═══════════════════════════════════════════════
  //  측정 (MEASUREMENT) — 15문제
  // ═══════════════════════════════════════════════

  // --- easy: 단위 변환 기본 ---
  {
    id: 'mes001', difficulty: 'easy', category: 'measurement',
    text: '1 km는 몇 m인가요?',
    choices: ['10m', '100m', '1000m', '10000m'],
    answer: 2,
    detail: '1km = 1000m (킬로=1000)',
    tags: ['측정', '길이', '단위변환', 'km', 'm']
  },
  {
    id: 'mes002', difficulty: 'easy', category: 'measurement',
    text: '1시간은 몇 분인가요?',
    choices: ['50분', '60분', '70분', '80분'],
    answer: 1,
    detail: '1시간 = 60분',
    tags: ['측정', '시간', '단위변환']
  },
  {
    id: 'mes003', difficulty: 'easy', category: 'measurement',
    text: '1 L는 몇 mL인가요?',
    choices: ['100mL', '500mL', '1000mL', '2000mL'],
    answer: 2,
    detail: '1L = 1000mL',
    tags: ['측정', '들이', '단위변환', 'L', 'mL']
  },
  {
    id: 'mes004', difficulty: 'easy', category: 'measurement',
    text: '1 kg는 몇 g인가요?',
    choices: ['100g', '500g', '1000g', '10000g'],
    answer: 2,
    detail: '1kg = 1000g',
    tags: ['측정', '무게', '단위변환', 'kg', 'g']
  },
  {
    id: 'mes005', difficulty: 'easy', category: 'measurement',
    text: '1분은 몇 초인가요?',
    choices: ['30초', '50초', '60초', '100초'],
    answer: 2,
    detail: '1분 = 60초',
    tags: ['측정', '시간', '단위변환']
  },

  // --- medium: 단위 변환 응용 ---
  {
    id: 'mes006', difficulty: 'medium', category: 'measurement',
    text: '1시간 30분은\n몇 분인가요?',
    choices: ['80분', '85분', '90분', '95분'],
    answer: 2,
    detail: '1시간 = 60분이므로 60 + 30 = 90분',
    tags: ['측정', '시간', '단위변환']
  },
  {
    id: 'mes007', difficulty: 'medium', category: 'measurement',
    text: '2 km 500 m는\n몇 m인가요?',
    choices: ['250m', '2050m', '2500m', '25000m'],
    answer: 2,
    detail: '2km = 2000m이므로 2000 + 500 = 2500m',
    tags: ['측정', '길이', '단위변환']
  },
  {
    id: 'mes008', difficulty: 'medium', category: 'measurement',
    text: '3 kg 200 g은\n몇 g인가요?',
    choices: ['320g', '3020g', '3200g', '32000g'],
    answer: 2,
    detail: '3kg = 3000g이므로 3000 + 200 = 3200g',
    tags: ['측정', '무게', '단위변환']
  },
  {
    id: 'mes009', difficulty: 'medium', category: 'measurement',
    text: '2 L 300 mL는\n몇 mL인가요?',
    choices: ['230mL', '2030mL', '2300mL', '23000mL'],
    answer: 2,
    detail: '2L = 2000mL이므로 2000 + 300 = 2300mL',
    tags: ['측정', '들이', '단위변환']
  },
  {
    id: 'mes010', difficulty: 'medium', category: 'measurement',
    text: '1 m 50 cm는\n몇 cm인가요?',
    choices: ['105cm', '150cm', '155cm', '500cm'],
    answer: 1,
    detail: '1m = 100cm이므로 100 + 50 = 150cm',
    tags: ['측정', '길이', '단위변환', 'm', 'cm']
  },

  // --- hard: 시간 계산, 혼합 계산 ---
  {
    id: 'mes011', difficulty: 'hard', category: 'measurement',
    text: '오전 10시에서\n3시간 후는 몇 시?',
    choices: ['오전 12시', '오후 1시', '오후 2시', '오후 3시'],
    answer: 1,
    detail: '오전 10시 + 3시간 = 오전 13시 → 오후 1시',
    tags: ['측정', '시간', '덧셈']
  },
  {
    id: 'mes012', difficulty: 'hard', category: 'measurement',
    text: '500 g짜리 책 4권의\n무게는 몇 g인가요?',
    choices: ['1000g', '1500g', '2000g', '2500g'],
    answer: 2,
    detail: '500 × 4 = 2000g',
    tags: ['측정', '무게', '곱셈응용']
  },
  {
    id: 'mes013', difficulty: 'hard', category: 'measurement',
    text: '3시간 20분 + 1시간 50분\n= 몇 시간 몇 분?',
    choices: ['4시간 70분', '5시간 10분', '5시간 20분', '4시간 10분'],
    answer: 1,
    detail: '4시간 70분 = 4시간 + 1시간 10분 = 5시간 10분',
    tags: ['측정', '시간', '덧셈']
  },
  {
    id: 'mes014', difficulty: 'hard', category: 'measurement',
    text: '2 m 80 cm - 1 m 30 cm\n= 몇 m 몇 cm?',
    choices: ['1m 40cm', '1m 50cm', '1m 60cm', '2m 50cm'],
    answer: 1,
    detail: '2m 80cm - 1m 30cm: m끼리 2-1=1, cm끼리 80-30=50 → 1m 50cm',
    tags: ['측정', '길이', '뺄셈']
  },
  {
    id: 'mes015', difficulty: 'hard', category: 'measurement',
    text: '하루는 몇 시간인가요?',
    choices: ['12시간', '20시간', '24시간', '36시간'],
    answer: 2,
    detail: '하루 = 24시간 (오전 12시간 + 오후 12시간)',
    tags: ['측정', '시간', '개념']
  },

];

// ═══════════════════════════════════════════════════
//  유틸리티 함수
// ═══════════════════════════════════════════════════

/**
 * 문제를 무작위로 선택합니다.
 * @param {Object} options
 * @param {string} [options.category]   - 'addition' | 'subtraction' | 'multiplication' | 'division' | 'fractions' | 'measurement'
 * @param {string} [options.difficulty] - 'easy' | 'medium' | 'hard'
 * @param {number} [options.count=10]   - 가져올 문제 수
 * @returns {Array} 선택된 문제 배열
 */
function pickQuestions({ category, difficulty, count = 10 } = {}) {
  let pool = MATH_GRADE3_QUESTIONS;
  if (category)   pool = pool.filter(q => q.category === category);
  if (difficulty) pool = pool.filter(q => q.difficulty === difficulty);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * 카테고리별 문제 수 반환
 */
function getStats() {
  const stats = {};
  MATH_GRADE3_QUESTIONS.forEach(q => {
    if (!stats[q.category]) stats[q.category] = { easy: 0, medium: 0, hard: 0, total: 0 };
    stats[q.category][q.difficulty]++;
    stats[q.category].total++;
  });
  return stats;
}
