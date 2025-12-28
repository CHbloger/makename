// Data Arrays
const adjKo = [
    "배고픈", "화가난", "귀여운", "킹받는", "즐거운", "슬픈", "우울한", "신나는", "용감한", "소심한",
    "똑똑한", "멍청한", "게으른", "부지런한", "섹시한", "청순한", "더러운", "깨끗한", "이상한", "평범한",
    "가난한", "부유한", "행복한", "불행한", "시끄러운", "조용한", "빠른", "느린", "차가운", "따뜻한",
    "매운", "싱거운", "짠", "단", "쓴", "신", "거대한", "작은", "뚱뚱한", "마른", "예쁜",
    "못생긴", "멋진", "강한", "약한", "미친", "제정신인", "순수한", "타락한", "야한", "건전한",
    "졸린", "피곤한", "상쾌한", "찝찝한", "답답한", "시원한", "어설픈", "완벽한", "친절한", "불친절한",
    "무서운", "웃긴", "진지한", "가벼운", "무거운", "딱딱한", "부드러운", "거친", "매끄러운", "새로운",
    "젊은", "늙은", "어린", "성숙한", "단순한", "복잡한", "유명한", "무명의", "수상한", "확실한",
    "애매한", "지루한", "재밌는", "황당한", "당당한", "비겁한", "야비한", "치사한", "너그러운", "쪼잔한",
    "알뜰한", "낭비하는", "배부른", "목마른", "배아픈", "머리아픈", "건강한", "아픈", "튼튼한", "부실한",
    "성실한", "불성실한", "침착한", "당황한", "수줍은", "뻔뻔한", "겸손한", "거만한", "솔직한", "거짓된",
    // Short / Prefixes (adjectival)
    "왕", "갓", "킹", "핵", "찐", "큰", "새", "헌", "첫", "옛", "참", "맨", "헛", "잔", "날", "돌"
];

const nounKo = [
    "쿼카", "부장님", "코딩노예", "다람쥐", "개발자", "디자이너", "기획자", "대표님", "인턴", "백수",
    "건물주", "고양이", "강아지", "호랑이", "사자", "토끼", "거북이", "나무늘보", "독수리", "참새",
    "비둘기", "치킨", "피자", "햄버거", "국밥", "떡볶이", "라면", "김밥", "삼겹살", "소주", "맥주",
    "콜라", "사이다", "커피", "아메리카노", "라떼", "바나나", "사과", "딸기", "포도", "수박", "복숭아",
    "감자", "고구마", "오이", "당근", "양파", "마늘", "대파", "고추", "호박", "가지", "토마토",
    "로봇", "외계인", "유령", "좀비", "드라큘라", "마법사", "전사", "궁수", "도적", "성직자", "용사",
    "마왕", "공주", "왕자", "여왕", "왕", "노비", "천재", "바보", "멍청이", "똥개", "해커", "게이머",
    "오타쿠", "덕후", "머글", "관종", "인싸", "아싸", "혼모노", "빌런", "히어로", "요정", "천사", "악마",
    "도깨비", "망령", "괴물", "짐승", "벌레", "미생물", "세균", "바이러스", "컴퓨터", "키보드", "마우스",
    "모니터", "노트북", "핸드폰", "지갑", "통장", "카드", "주식", "코인", "부자", "거지", "선생님", "학생",
    "군인", "경찰", "소방관", "의사", "간호사", "변호사", "판사", "검사", "대통령", "연예인", "아이돌",
    // Short Nouns
    "꿈", "별", "달", "해", "산", "강", "비", "눈", "꽃", "풀", "돌", "흙", "물", "불", "빛", "밤", "낮", "집", "방", "문"
];

const adjEn = [
    "Happy", "Sad", "Angry", "Cute", "Sexy", "Crazy", "Lazy", "Smart", "Dumb", "Rich",
    "Poor", "Fast", "Slow", "Cool", "Hot", "Cold", "Sweet", "Salty", "Bitter", "Sour",
    "Big", "Small", "Fat", "Thin", "Pretty", "Ugly", "Strong", "Weak", "Pure", "Dirty",
    "Clean", "Fresh", "Tired", "Brave", "Shy", "Kind", "Rude", "Funny", "Serious", "Simple",
    "Hard", "Soft", "Rough", "Smooth", "New", "Old", "Young", "Wild", "Calm", "Loud",
    "Busy", "Free", "Dark", "Bright", "Sharp", "Dull", "Lucky", "Unlucky", "Good", "Bad",
    "Mad", "Glad", "Rad", "Lit", "Fit", "Wet", "Dry", "Red", "Blue", "Gold"
];

const nounEn = [
    "Cat", "Dog", "Tiger", "Lion", "Rabbit", "Turtle", "Bear", "Wolf", "Fox", "Panda",
    "Koala", "Monkey", "Bird", "Eagle", "Owl", "Shark", "Whale", "Dolphin", "Fish", "Bug",
    "Ant", "Bee", "Fly", "Spider", "Snake", "Dragon", "Ghost", "Zombie", "Robot", "Alien",
    "King", "Queen", "Prince", "Princess", "Hero", "Villain", "Wizard", "Witch", "Knight", "Ninja",
    "Pirate", "Boy", "Girl", "Man", "Woman", "Boss", "Baby", "Star", "Moon", "Sun",
    "Sky", "Sea", "Car", "Bus", "Jet", "God", "Dev", "Bot", "Elf", "Orc"
];

// Elements
const resultEl = document.getElementById('result');
const btnGenerate = document.getElementById('btn-generate');
const btnCopy = document.getElementById('btn-copy');
const feedbackEl = document.getElementById('copy-feedback');

const opt2Char = document.getElementById('opt-2char');
const opt3Char = document.getElementById('opt-3char');
const optEnglish = document.getElementById('opt-english');

// Utility to get random item
function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Logic
function generateNickname() {
    const isEnglish = optEnglish.checked;
    const is2Char = opt2Char.checked;
    const is3Char = opt3Char.checked;

    let adjectives = isEnglish ? adjEn : adjKo;
    let nouns = isEnglish ? nounEn : nounKo;
    let result = "";

    // If options are mutually exclusive or specific logic needed:
    // "2 char" -> in Korean, total length 2. e.g. "큰" + "곰" (excluding space? or "큰곰"?)
    // Let's assume standard is "Adj + Space + Noun".
    // If "2 char" is checked, we try to find a combo where (adj + noun).length === 2 (Korean) or maybe just 2 syllable total?
    // Korean characters are syllables.
    // "큰" (1) + "곰" (1) = 2.
    // If English, "2 char" is very hard (Adj+Noun >= 2 chars). Maybe ignored or treated as words?
    // Let's assume char count for Korean, and maybe word count or just ignore for English?
    // The prompt asked for "2 letters only", "3 letters only". I'll apply strict length check on the result string (excluding space).

    let maxAttempts = 100;
    let found = false;

    // Handle exclusive checkboxes if user checks both (take smaller?)
    let targetLen = 0;
    if (is2Char) targetLen = 2;
    else if (is3Char) targetLen = 3;

    if (targetLen > 0 && !isEnglish) {
        // Attempt to find a combination
        for (let i = 0; i < maxAttempts; i++) {
            const adj = getRandomItem(adjectives);
            const noun = getRandomItem(nouns);
            // Check length (excluding space)
            const len = adj.length + noun.length;
            if (len === targetLen) {
                result = `${adj} ${noun}`;
                found = true;
                break;
            }
        }
        if (!found) {
            // Fallback: Just pick a noun of that length? Or force a short combo?
            // If we can't find Adj+Noun, let's try just Noun or just Adj (as nickname).
            // Actually, "Adj + Noun" is the requirement.
            // If failed, I'll relax the rule or show a message.
            // Let's try to find a noun of length targetLen.
            const matchingNouns = nouns.filter(n => n.length === targetLen);
            if (matchingNouns.length > 0) {
                result = getRandomItem(matchingNouns);
                found = true;
            } else {
                 result = "조건에 맞는 닉네임 없음";
                 found = true; // technically found a message
            }
        }
    } else if (targetLen > 0 && isEnglish) {
         // English 2/3 chars is very short. e.g. "Hi" (2). "Big" (3).
         // Adj+Noun will be > 3 usually.
         // If user wants 2/3 chars in English, maybe they mean 2/3 words?
         // Assuming "letters":
         // "Big Al" -> 3+2 = 5.
         // It's unlikely to get 2-3 chars Adj+Noun in English.
         // I will ignore length filter for English or apply it loosely?
         // Let's imply the filter is for Korean mainly. Or maybe show just a short word.
         // I'll try to generate normally.
         const adj = getRandomItem(adjectives);
         const noun = getRandomItem(nouns);
         result = `${adj} ${noun}`;
    } else {
        // No length restriction
        const adj = getRandomItem(adjectives);
        const noun = getRandomItem(nouns);
        result = `${adj} ${noun}`;
    }

    resultEl.textContent = result;
}

// Copy Logic
function copyToClipboard() {
    const text = resultEl.textContent.trim();
    if (!text || text === "???") return;

    navigator.clipboard.writeText(text).then(() => {
        feedbackEl.classList.remove('opacity-0');
        setTimeout(() => {
            feedbackEl.classList.add('opacity-0');
        }, 2000);
    }).catch(err => {
        console.error('Copy failed', err);
        alert('복사에 실패했습니다.');
    });
}

// Event Listeners
btnGenerate.addEventListener('click', generateNickname);
btnCopy.addEventListener('click', copyToClipboard);

// Exclusive Checkboxes (optional UX)
opt2Char.addEventListener('change', () => { if(opt2Char.checked) opt3Char.checked = false; });
opt3Char.addEventListener('change', () => { if(opt3Char.checked) opt2Char.checked = false; });

// Initial Generate
// generateNickname();
