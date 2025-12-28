// Toast Data (approx 100 entries)
const toasts = [
    { title: "청바지", meaning: "청춘은 바로 지금", tag: ["응원", "회식"] },
    { title: "오징어", meaning: "오래오래 징하게 어울리자", tag: ["친구", "회식"] },
    { title: "사이다", meaning: "사랑합니다 이 세상 다 바쳐", tag: ["회식", "고백"] },
    { title: "나가자", meaning: "나라를 위하여, 가정을 위하여, 자신을 위하여", tag: ["회식", "분위기"] },
    { title: "재건축", meaning: "재밌고 건강하게 축복하며 살자", tag: ["응원", "친구"] },
    { title: "우하하", meaning: "우리는 하늘 아래 하나다", tag: ["회식", "단합"] },
    { title: "이기자", meaning: "이런 기회를 자주 만들자", tag: ["회식", "친구"] },
    { title: "마당발", meaning: "마주앉은 당신의 발전을 위하여", tag: ["회식", "응원"] },
    { title: "당나귀", meaning: "당신과 나의 귀한 만남을 위하여", tag: ["회식", "소개"] },
    { title: "진달래", meaning: "진하고 달콤한 내일을 위하여", tag: ["응원", "미래"] },
    { title: "해당화", meaning: "해가 갈수록 당당하고 화려하게", tag: ["응원", "미래"] },
    { title: "초가집", meaning: "초지일관 가자 집까지, 2차는 없다", tag: ["회식", "귀가"] },
    { title: "주전자", meaning: "주인의식을 갖고 전문성을 갖추고 자신있게 살자", tag: ["응원", "직장"] },
    { title: "고사리", meaning: "고맙습니다 사랑합니다 이해합니다", tag: ["회식", "감사"] },
    { title: "거시기", meaning: "거절하지 말고 시키는대로 기쁘게 먹자", tag: ["회식", "분위기"] },
    { title: "여기저기", meaning: "여기 계신 분들의 기쁨이 저의 기쁨입니다", tag: ["회식", "감사"] },
    { title: "뚝배기", meaning: "뚝심있게 배짱있게 기운차게", tag: ["응원", "직장"] },
    { title: "무한도전", meaning: "무조건 도와주고 한없이 도와주고 도와달라고 하기전에 도와주고 전화걸기전에 도와주자", tag: ["응원", "협력"] },
    { title: "변사또", meaning: "변함없는 사랑으로 또 만납시다", tag: ["친구", "이별"] },
    { title: "통통통", meaning: "의사소통 운수대통 만사형통", tag: ["새해", "응원"] },
    { title: "지화자", meaning: "지금부터 화합하자", tag: ["회식", "단합"] },
    { title: "모바일", meaning: "모두가 바라는대로 일어나라", tag: ["응원", "새해"] },
    { title: "아싸", meaning: "아낌없이 사랑하자", tag: ["연인", "가족"] },
    { title: "명품", meaning: "명쾌하고 품위있게", tag: ["분위기"] },
    { title: "단무지", meaning: "단순 무식하게 지금을 즐기자", tag: ["친구", "분위기"] },
    { title: "소화제", meaning: "소통과 화합이 제일이다", tag: ["회식", "단합"] },
    { title: "박보검", meaning: "박수를 보냅니다 검나(겁나) 수고하셨습니다", tag: ["회식", "감사"] },
    { title: "풀풀풀", meaning: "남자는 파워, 여자는 뷰티, 우리 모두는 풀(Full)", tag: ["분위기"] },
    { title: "너나잘해", meaning: "너와 나의 잘나가는 새해를 위하여", tag: ["새해", "응원"] },
    { title: "상한가", meaning: "상심하지 말고 한탄하지 말고 가슴을 펴자", tag: ["위로", "응원"] },
    { title: "비행기", meaning: "비전을 가지고 행하면 기적을 만든다", tag: ["응원", "직장"] },
    { title: "119", meaning: "1가지 술로 1차까지만 하고 9시 전에 집에 가자", tag: ["회식", "귀가"] },
    { title: "222", meaning: "2가지 술 섞지 말고 2잔 이상 권하지 말고 2차는 절대 없다", tag: ["회식", "귀가"] },
    { title: "892", meaning: "8시에서 9시까지 끝내고 2차는 없다", tag: ["회식", "귀가"] },
    { title: "마무리", meaning: "마음먹은 뜻은 무엇이든 이루자", tag: ["응원", "새해"] },
    { title: "오바마", meaning: "오직 바라는대로 마음먹은대로", tag: ["응원", "새해"] },
    { title: "오바마", meaning: "오빠가 바래다줄게 마시자", tag: ["친구", "작업"] },
    { title: "원더걸스", meaning: "원하는 만큼 더도 말고 걸러서 스스로 마시자", tag: ["회식", "절주"] },
    { title: "소녀시대", meaning: "소중한 여러분 시방(지금) 잔대보자", tag: ["회식", "분위기"] },
    { title: "카라", meaning: "카메라 좀 치워봐 라면 먹게", tag: ["유머"] },
    { title: "아이유", meaning: "아름다운 이 세상 유감없이 살자", tag: ["응원", "인생"] },
    { title: "껄껄껄", meaning: "좀 더 사랑할껄, 좀 더 즐길껄, 좀 더 베풀껄", tag: ["인생", "후회"] },
    { title: "미고사", meaning: "미안해 고마워 사랑해", tag: ["가족", "연인"] },
    { title: "빠삐용", meaning: "빠지거나 삐치거나 따지면 용서하지 않는다", tag: ["회식", "단합"] },
    { title: "고감사", meaning: "고생하셨습니다 감사합니다 사랑합니다", tag: ["회식", "감사"] },
    { title: "남행열차", meaning: "남다른 행동과 열정으로 차세대 리더가 되자", tag: ["응원", "직장"] },
    { title: "어머나", meaning: "어디든 머문 곳에는 나의 발자취를 남기자", tag: ["인생", "응원"] },
    { title: "앗싸", meaning: "아낌없이 사랑하자 (또는) 아낌없이 싸주자", tag: ["가족", "나눔"] },
    { title: "가나다", meaning: "가장 나다운 다짐", tag: ["응원", "자존감"] },
    { title: "우행시", meaning: "우리들의 행복한 시간을 위하여", tag: ["친구", "분위기"] },
    { title: "이멤버 리멤버", meaning: "이 멤버 그대로 기억하자", tag: ["친구", "회식"] },
    { title: "코로나", meaning: "코가 비뚤어지게 로즈(Rose)와인으로 나랑 마시자", tag: ["유머", "와인"] },
    { title: "찬찬찬", meaning: "희망찬 활기찬 가득찬", tag: ["응원", "새해"] },
    { title: "흥청망청", meaning: "흥해도 청춘 망해도 청춘", tag: ["친구", "위로"] },
    { title: "동사무소", meaning: "동료를 사랑하는 것이 무엇보다 소중하다", tag: ["직장", "단합"] },
    { title: "개나리", meaning: "계급장 떼고 나이는 잊고 릴렉스하자", tag: ["회식", "분위기"] },
    { title: "고사리", meaning: "고생하셨습니다 사랑합니다 이해합니다", tag: ["가족", "감사"] },
    { title: "주전자", meaning: "주저하지 말고 전화주세요 자주봅시다", tag: ["친구", "만남"] },
    { title: "새우깡", meaning: "새해에는 우리 깡으로 버티자", tag: ["새해", "응원"] },
    { title: "건배", meaning: "건강은 배려하는 마음에서 온다", tag: ["건강"] },
    { title: "9988", meaning: "99세까지 88하게 살자", tag: ["건강", "장수"] },
    { title: "일십백천만", meaning: "하루에 1번 이상 좋은 일 하고, 10번 이상 웃고, 100자 이상 글을 쓰고, 1000자 이상 읽고, 10000보 이상 걷자", tag: ["건강", "자기계발"] },
    { title: "나그네", meaning: "나 그대 곁에 늘 있겠네", tag: ["연인", "사랑"] },
    { title: "당연하지", meaning: "당신은 연기처럼 사라질 하루살이가 지(지금) 아닙니다", tag: ["위로", "응원"] },
    { title: "비행기", meaning: "비상하라 행운을 빈다 기죽지 마라", tag: ["응원", "졸업"] },
    { title: "오징어", meaning: "오직 징글징글하게 어울리자", tag: ["친구"] },
    { title: "사우나", meaning: "사랑과 우정을 나누자", tag: ["친구", "단합"] },
    { title: "한우갈비", meaning: "한마음으로 우리는 갈수록 비상한다", tag: ["직장", "성장"] },
    { title: "유쾌통쾌상쾌", meaning: "유쾌하게 통쾌하게 상쾌하게", tag: ["분위기"] },
    { title: "CEO", meaning: "시원하게 이끌어주는 오너", tag: ["직장", "리더"] },
    { title: "나살자", meaning: "나이가 들어도 살아있는 자존감", tag: ["중년", "인생"] },
    { title: "반갑다친구야", meaning: "반갑다 갑자기 다가온 친구야", tag: ["친구"] },
    { title: "무조건", meaning: "무지 힘들어도 조금만 참고 건승하자", tag: ["응원", "위로"] },
    { title: "뚝배기", meaning: "뚝딱 배짱 기운", tag: ["응원"] },
    { title: "마술사", meaning: "마음먹은대로 술술 풀리는 사랑", tag: ["연인", "운세"] },
    { title: "아주라", meaning: "아직 주저하는 라(나)를 위해", tag: ["응원"] },
    { title: "여보당신", meaning: "여유롭게 보람차게 당당하게 신나게", tag: ["인생", "응원"] },
    { title: "구구팔팔", meaning: "99세까지 88하게", tag: ["건강"] },
    { title: "이삼사", meaning: "20대처럼 30대처럼 사랑하며", tag: ["청춘", "사랑"] },
    { title: "천만다행", meaning: "천만번 다짐해도 행동이 중요하다", tag: ["교훈"] },
    { title: "백두산", meaning: "백살까지 두발로 산에 가자", tag: ["건강"] },
    { title: "아리랑", meaning: "아름다운 리(이) 강산랑(이랑) 영원하라", tag: ["애국"] },
    { title: "무한도전", meaning: "무모해도 한번 도전해보자", tag: ["응원", "도전"] },
    { title: "사이다", meaning: "사이좋게 이대로 다같이", tag: ["단합"] },
    { title: "콜라", meaning: "코끝까지 라(나)를 사랑해줘", tag: ["연인"] },
    { title: "환영회", meaning: "환상적인 영광의 회식", tag: ["회식"] },
    { title: "송별회", meaning: "송구하지만 별거 아니니 회식이나 합시다", tag: ["유머"] },
    { title: "야호", meaning: "야! 호랑이 기운이 솟아나요", tag: ["응원"] },
    { title: "최고다", meaning: "최선을 다하고 고집부리지 말고 다함께", tag: ["협력"] },
    { title: "화이팅", meaning: "화끈하게 이겨내고 팅팅 붓지말자", tag: ["응원"] },
    { title: "브라보", meaning: "브라보 마이 라이프", tag: ["인생"] },
    { title: "원샷", meaning: "원하는 샷을 위하여", tag: ["골프", "스포츠"] },
    { title: "파이팅", meaning: "파란만장한 이 세상 팅팅 튕기며 살자", tag: ["인생", "유머"] },
    { title: "아우디", meaning: "아줌마 우정 디질때까지", tag: ["친구", "모임"] },
    { title: "BMW", meaning: "Bus Metro Walking (절약하자)", tag: ["절약", "유머"] },
    { title: "고사리", meaning: "고맙고 사랑하고 이해하자", tag: ["가족"] },
    { title: "진달래", meaning: "진짜 달라면 줄래?", tag: ["유머", "19금"] },
    { title: "남존여비", meaning: "남자의 존재 이유는 여자의 비위를 맞추는 것", tag: ["유머", "부부"] },
    { title: "여필종부", meaning: "여자는 필히 종처럼 부려라 (농담)", tag: ["유머", "반전"] } // Careful with these, kept it mild or classic jokes
];

// Elements
const toastCard = document.getElementById('toast-card');
const toastTitle = document.getElementById('toast-title');
const toastMeaning = document.getElementById('toast-meaning');
const btnRandom = document.getElementById('btn-random');
const copyOverlay = document.getElementById('copy-overlay');
const tagFilters = document.getElementById('tag-filters');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = "전체";

// Tag Mapping for UI buttons to Data tags
const tagMapping = {
    "상사": ["회식", "직장", "감사", "응원"], // Tags suitable for Boss/Work
    "친구": ["친구", "우정", "연인", "19금", "이별"],
    "분위기 띄우기": ["분위기", "유머", "단합", "새해", "건강", "대박"]
};

// Function to get filtered toasts
function getFilteredToasts() {
    if (currentFilter === "전체") {
        return toasts;
    }

    // Check if there is a mapping for the current filter
    if (tagMapping[currentFilter]) {
        const targetTags = tagMapping[currentFilter];
        return toasts.filter(t => t.tag.some(tag => targetTags.includes(tag)));
    }

    // Fallback if no mapping (direct match)
    return toasts.filter(t => t.tag.includes(currentFilter));
}

// Function to show random toast
function showRandomToast() {
    const filtered = getFilteredToasts();
    if (filtered.length === 0) {
        toastTitle.textContent = "없음";
        toastMeaning.textContent = "해당 태그의 건배사가 없습니다.";
        return;
    }

    // Animation reset
    toastCard.classList.remove('card-enter');
    void toastCard.offsetWidth; // trigger reflow
    toastCard.classList.add('card-enter');

    const randomToast = filtered[Math.floor(Math.random() * filtered.length)];
    toastTitle.textContent = randomToast.title;
    toastMeaning.textContent = randomToast.meaning;
}

// Filter Click Handler
tagFilters.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        // Update active state
        filterBtns.forEach(btn => {
            btn.classList.remove('bg-yellow-500', 'text-white');
            btn.classList.add('bg-gray-100', 'text-gray-600');
        });
        e.target.classList.remove('bg-gray-100', 'text-gray-600');
        e.target.classList.add('bg-yellow-500', 'text-white');

        currentFilter = e.target.dataset.tag;
        showRandomToast();
    }
});

// Copy Handler
toastCard.addEventListener('click', () => {
    const textToCopy = `${toastTitle.textContent}\n: ${toastMeaning.textContent}`;

    navigator.clipboard.writeText(textToCopy).then(() => {
        // Show overlay
        copyOverlay.classList.remove('opacity-0');
        setTimeout(() => {
            copyOverlay.classList.add('opacity-0');
        }, 1000);
    }).catch(err => {
        console.error('Copy failed', err);
    });
});

// Random Button Handler
btnRandom.addEventListener('click', (e) => {
    // Prevent bubbling if inside card (it's outside in HTML, but good practice)
    showRandomToast();
});

// Initial Load
showRandomToast();
