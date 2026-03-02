# 수학 퀴즈 HTML 타입 가이드

---

## 파일 네이밍 규칙

기존 파일을 덮어쓰지 않도록, 파일명에 **날짜+시분초** 타임스탬프를 붙인다.

### 형식

```
{이름}_{YYYYMMDD_HHmmss}.html
```

### 예시

```
math_quiz_20260226_143052.html
math_quiz_soccer_20260226_150830.html
champions_league_quiz_20260227_091500.html
```

### 규칙

1. 같은 이름의 파일이 이미 있어도 타임스탬프가 다르므로 충돌 없음
2. 파일 정렬 시 생성 순서대로 자연 정렬됨
3. 어떤 버전이 최신인지 파일명만으로 확인 가능

---

## 사운드 필수 규칙

> **앞으로 모든 퀴즈 HTML 작성 시 정답/오답 사운드를 반드시 포함한다.**

### 필수 사운드 3종

| 사운드 | 시점 | 설명 |
|--------|------|------|
| `playCorrectSound()` | 정답 선택 시 | 밝은 상승 멜로디 (도-미-솔) |
| `playWrongSound()` | 오답 선택 시 | 낮은 하강 더블톤 (부-붑) |
| `playFanfareSound()` | 결과 화면 진입 시 | 경쾌한 팡파레 (도-미-솔-높은도) |

### 구현 방식: Web Audio API (외부 파일 불필요)

```javascript
// AudioContext 초기화 (지연 생성 — 브라우저 autoplay 정책 대응)
let audioCtx = null;
let soundEnabled = true;

function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}
```

### 정답 사운드 패턴

```javascript
function playCorrectSound() {
    if (!soundEnabled) return;
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 (도-미-솔 상승)
    const durations = [0.12, 0.12, 0.25];

    let t = now;
    notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.35, t + 0.02);
        gain.gain.linearRampToValueAtTime(0, t + durations[i]);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + durations[i] + 0.05);
        t += durations[i];
    });
}
```

### 오답 사운드 패턴

```javascript
function playWrongSound() {
    if (!soundEnabled) return;
    const ctx = getAudioCtx();
    const now = ctx.currentTime;

    // 첫 음: 300Hz → 200Hz 하강
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'square';
    osc1.frequency.setValueAtTime(300, now);
    osc1.frequency.linearRampToValueAtTime(200, now + 0.15);
    gain1.gain.setValueAtTime(0, now);
    gain1.gain.linearRampToValueAtTime(0.2, now + 0.02);
    gain1.gain.linearRampToValueAtTime(0, now + 0.18);
    osc1.connect(gain1).connect(ctx.destination);
    osc1.start(now); osc1.stop(now + 0.2);

    // 두 번째 음: 250Hz → 150Hz 하강
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'square';
    osc2.frequency.setValueAtTime(250, now + 0.2);
    osc2.frequency.linearRampToValueAtTime(150, now + 0.4);
    gain2.gain.setValueAtTime(0, now + 0.2);
    gain2.gain.linearRampToValueAtTime(0.2, now + 0.22);
    gain2.gain.linearRampToValueAtTime(0, now + 0.42);
    osc2.connect(gain2).connect(ctx.destination);
    osc2.start(now + 0.2); osc2.stop(now + 0.45);
}
```

### UI 필수 요소

```html
<!-- 사운드 ON/OFF 토글 버튼 (우상단 고정) -->
<button class="sound-toggle" onclick="toggleSound()">🔊</button>
```

```javascript
function toggleSound() {
    soundEnabled = !soundEnabled;
    document.getElementById('soundToggle').textContent = soundEnabled ? '🔊' : '🔇';
}
```

### 적용 위치

- **Type A**: `selectAnswer()` 내부에서 정답/오답 분기 시 호출
- **Type B**: `submitQuiz()` 내부에서 각 문제 채점 루프 또는 결과 표시 시 호출

---

## 타입 비교 요약

| 구분 | Type A: 즉시 채점 | Type B: 일괄 채점 |
|------|-------------------|-------------------|
| 대표 파일 | `math_quiz.html` | `math_quiz_soccer.html` |
| 문제 표시 | 한 문제씩 순서대로 | 모든 문제 한 화면에 |
| 정답 확인 | 보기 클릭 즉시 | "정답 확인" 버튼 클릭 시 |
| 피드백 시점 | 문제마다 즉시 | 전체 제출 후 한꺼번에 |
| 수정 가능 | 불가 (선택 즉시 확정) | 제출 전까지 자유롭게 변경 |
| 진행 표시 | 프로그레스 바 | 스크롤 (전체 문제 보임) |
| 문제 생성 | JS 랜덤 생성 | HTML 하드코딩 (고정) |

---

## Type A: 즉시 채점 (`math_quiz.html`)

> 한 문제씩 풀고, 클릭하면 바로 정답/오답을 알려주는 방식

### 화면 흐름

```
[문제 1/15] → 보기 클릭 → 즉시 피드백 → 1.2초 후 자동으로 → [문제 2/15] → ... → [결과 화면]
```

### 구조

```
body
└── .container
    ├── #quizArea (퀴즈 진행 중 표시)
    │   ├── 제목 / 부제
    │   ├── .score-display        ← 맞힌 수 / 틀린 수 실시간
    │   ├── .progress-bar         ← 진행률 바
    │   ├── .question-area        ← 문제 1개 표시 영역
    │   │   ├── .question-number
    │   │   ├── .question-text
    │   │   └── .question-hint
    │   ├── .choices              ← 4지선다 버튼 (2x2 그리드)
    │   └── .feedback             ← "정답이에요!" / "아쉬워요!"
    │
    └── #resultArea (퀴즈 완료 후 표시)
        ├── 별점
        ├── 점수
        ├── 메시지
        └── 다시 풀기 버튼
```

### JS 핵심 로직

```
문제 생성:  generateQuestions() → 7가지 유형의 generator 함수를 셔플하여 15문제 생성
문제 표시:  showQuestion()      → currentIndex 기반으로 1문제씩 렌더링
정답 처리:  selectAnswer()      → 클릭 즉시 정답 판별 → 버튼 비활성화 → 1.2초 후 다음 문제
결과 표시:  showResult()        → 퀴즈 영역 숨기고 결과 영역 표시
```

### 문제 유형 (JS 랜덤 생성)

| 함수명 | 유형 | 예시 | 문항 수 |
|--------|------|------|---------|
| `additionEasy()` | 쉬운 덧셈 (합 ≤ 9) | `3 + 2 = ?` | 3 |
| `additionHard()` | 어려운 덧셈 (합 10~18) | `7 + 6 = ?` | 2 |
| `subtraction()` | 뺄셈 | `8 - 3 = ?` | 3 |
| `missingAddend()` | 빈칸 채우기 | `4 + ☐ = 7` | 2 |
| `compare()` | 크기 비교 | `더 큰 수는?` | 2 |
| `nextNumber()` | 다음 수 | `5, ☐` | 1 |
| `makeTen()` | 10 만들기 | `6 + ☐ = 10` | 2 |

### 특징

- 매번 문제가 랜덤으로 바뀜 (재사용성 높음)
- 정답 선택 시 별 이모지가 떠오르는 애니메이션
- 오답 시 흔들림 + 정답 보기 자동 하이라이트
- 최종 결과에서 점수 비율에 따라 별 1~5개 부여

---

## Type B: 일괄 채점 (`math_quiz_soccer.html`)

> 모든 문제를 한 화면에서 풀고, "정답 확인" 버튼으로 한꺼번에 채점하는 방식

### 화면 흐름

```
[모든 문제 표시] → 각 문제 보기 선택 → "정답 확인" 클릭 → 전체 결과 한번에 표시
```

### 구조

```
body
├── .header                    ← 제목
├── .name-row                  ← 이름 / 날짜 입력
├── .quiz-container            ← 모든 문제 카드 나열
│   ├── .question-card #card-0
│   │   ├── .question-num
│   │   ├── .question-text
│   │   └── .options           ← 4지선다 (radio 라벨)
│   ├── .question-card #card-1
│   │   └── ...
│   └── ... (10문제)
│
├── .submit-area
│   ├── .warn                  ← "답을 고르지 않은 문제가 있어요!"
│   ├── .submit-btn            ← "정답 확인하기!" 버튼
│   └── .retry-btn             ← "다시 풀기" 버튼
│
└── .result-panel              ← 점수 원형 배지 + 별점 + 메시지
```

### JS 핵심 로직

```
정답 관리:  const ANSWERS = [1, 2, 3, 3, 1, 3, 2, 1, 2, 3]  ← 하드코딩
선택 저장:  selected[] 배열에 클릭할 때마다 저장
채점:       submitQuiz() → 미응답 체크 → 전체 순회하며 correct/wrong/show-answer 클래스 부여
초기화:     retryQuiz()  → 선택/결과 모두 리셋
```

### 특징

- 문제가 HTML에 하드코딩 (테마별 맞춤 서술형 문장제)
- 이름/날짜 입력란 (시험지 느낌)
- 제출 전 미응답 문제 경고
- 채점 후 각 문제 카드에 ⭕/❌ 배지 표시
- 오답인 경우 정답 보기가 초록색으로 하이라이트
- 제출 후 보기 클릭 비활성화 (`pointer-events: none`)

---

## 새 퀴즈 제작 시 선택 기준

| 이런 경우에 | 추천 타입 |
|------------|----------|
| 매번 다른 문제를 랜덤으로 풀리고 싶을 때 | **Type A** (즉시 채점) |
| 게임처럼 빠른 템포로 진행하고 싶을 때 | **Type A** (즉시 채점) |
| 시험지/워크시트처럼 출력하거나 사용할 때 | **Type B** (일괄 채점) |
| 서술형 문장제 (스토리 문제)를 낼 때 | **Type B** (일괄 채점) |
| 답을 천천히 고민하고 수정할 수 있게 할 때 | **Type B** (일괄 채점) |
| 전체 결과를 한눈에 리뷰하고 싶을 때 | **Type B** (일괄 채점) |

---

## 코드 패턴 요약

### Type A 보기 처리 (즉시 피드백)

```javascript
// 버튼 클릭 → 즉시 비활성화 → 정답 판별 → 다음 문제 자동 이동
function selectAnswer(selected, btn) {
    allBtns.forEach(b => b.disabled = true);       // 재선택 불가
    if (selected === q.answer) {
        btn.classList.add('correct-answer');        // 초록색
    } else {
        btn.classList.add('wrong-answer');          // 빨간색 + 정답 표시
    }
    setTimeout(() => nextQuestion(), 1200);         // 자동 다음 문제
}
```

### Type B 보기 처리 (일괄 채점)

```javascript
// 선택만 저장 (채점 안 함)
label.addEventListener('click', function () {
    selected[q] = v;                                // 배열에 저장만
    this.classList.add('selected');                  // 노란색 하이라이트
});

// "정답 확인" 버튼 클릭 시 한꺼번에 채점
function submitQuiz() {
    if (unanswered) { showWarning(); return; }      // 미응답 체크
    selected.forEach((ans, q) => {                  // 전체 순회
        if (ans === ANSWERS[q]) correct();          // ⭕
        else wrong();                               // ❌ + 정답 표시
    });
}
```
