/* =========================================
   Floating Japanese Phrases Animation
========================================= */
const japanesePhrases = [
    "こんにちは", "おはよう", "こんばんは", "ありがとう", "さようなら", "がんばって",
    "はじめまして", "よろしく", "いただきます", "ごちそうさまでした", "すみません", "おやすみ"
];

function spawnPhrase() {
    const phrase = japanesePhrases[Math.floor(Math.random() * japanesePhrases.length)];
    const element = document.createElement('div');
    element.className = 'floating-phrase';
    element.textContent = phrase;
    const posX = Math.random() * 80 + 10;
    const posY = Math.random() * 80 + 10;
    element.style.left = `${posX}%`;
    element.style.top = `${posY}%`;
    const duration = Math.random() * 2 + 3;
    element.style.animationDuration = `${duration}s`;
    document.body.appendChild(element);
    setTimeout(() => { element.remove(); }, duration * 1000);
}

setInterval(spawnPhrase, 800);
for (let i = 0; i < 5; i++) setTimeout(spawnPhrase, i * 400);

/* =========================================
   Flashcard Data and Logic
========================================= */

const data = {
    hiragana: [
        { main: "あ", sub: "a (아)" }, { main: "い", sub: "i (이)" }, { main: "う", sub: "u (우)" }, { main: "え", sub: "e (에)" }, { main: "お", sub: "o (오)" },
        { main: "か", sub: "ka (카)" }, { main: "き", sub: "ki (키)" }, { main: "く", sub: "ku (쿠)" }, { main: "け", sub: "ke (케)" }, { main: "こ", sub: "ko (코)" },
        { main: "さ", sub: "sa (사)" }, { main: "し", sub: "shi (시)" }, { main: "す", sub: "su (스)" }, { main: "せ", sub: "se (세)" }, { main: "そ", sub: "so (소)" },
        { main: "た", sub: "ta (타)" }, { main: "ち", sub: "chi (치)" }, { main: "つ", sub: "tsu (츠)" }, { main: "て", sub: "te (테)" }, { main: "と", sub: "to (토)" },
        { main: "な", sub: "na (나)" }, { main: "に", sub: "ni (니)" }, { main: "ぬ", sub: "nu (누)" }, { main: "ね", sub: "ne (네)" }, { main: "の", sub: "no (노)" },
        { main: "は", sub: "ha (하)" }, { main: "ひ", sub: "hi (히)" }, { main: "ふ", sub: "fu (후)" }, { main: "へ", sub: "he (헤)" }, { main: "ほ", sub: "ho (호)" },
        { main: "ま", sub: "ma (마)" }, { main: "み", sub: "mi (미)" }, { main: "む", sub: "mu (무)" }, { main: "め", sub: "me (메)" }, { main: "も", sub: "mo (모)" },
        { main: "や", sub: "ya (야)" }, { main: "", sub: "" }, { main: "ゆ", sub: "yu (유)" }, { main: "", sub: "" }, { main: "よ", sub: "yo (요)" },
        { main: "ら", sub: "ra (라)" }, { main: "り", sub: "ri (리)" }, { main: "る", sub: "ru (루)" }, { main: "れ", sub: "re (레)" }, { main: "ろ", sub: "ro (로)" },
        { main: "わ", sub: "wa (와)" }, { main: "", sub: "" }, { main: "", sub: "" }, { main: "", sub: "" }, { main: "を", sub: "o (오)" },
        { main: "ん", sub: "n (응)" }, { main: "", sub: "" }, { main: "", sub: "" }, { main: "", sub: "" }, { main: "", sub: "" }
    ],
    katakana: [
        { main: "ア", sub: "a (아)" }, { main: "イ", sub: "i (이)" }, { main: "ウ", sub: "u (우)" }, { main: "エ", sub: "e (에)" }, { main: "オ", sub: "o (오)" },
        { main: "カ", sub: "ka (카)" }, { main: "キ", sub: "ki (키)" }, { main: "ク", sub: "ku (쿠)" }, { main: "ケ", sub: "ke (케)" }, { main: "コ", sub: "ko (코)" },
        { main: "サ", sub: "sa (사)" }, { main: "シ", sub: "shi (시)" }, { main: "ス", sub: "su (스)" }, { main: "セ", sub: "se (세)" }, { main: "ソ", sub: "so (소)" },
        { main: "タ", sub: "ta (타)" }, { main: "チ", sub: "chi (치)" }, { main: "ツ", sub: "tsu (츠)" }, { main: "テ", sub: "te (테)" }, { main: "ト", sub: "to (토)" },
        { main: "ナ", sub: "na (나)" }, { main: "ニ", sub: "ni (니)" }, { main: "ヌ", sub: "nu (누)" }, { main: "ネ", sub: "ne (네)" }, { main: "ノ", sub: "no (노)" },
        { main: "ハ", sub: "ha (하)" }, { main: "ヒ", sub: "hi (히)" }, { main: "フ", sub: "fu (후)" }, { main: "ヘ", sub: "he (헤)" }, { main: "ホ", sub: "ho (호)" },
        { main: "マ", sub: "ma (마)" }, { main: "ミ", sub: "mi (미)" }, { main: "ム", sub: "mu (무)" }, { main: "メ", sub: "me (메)" }, { main: "モ", sub: "mo (모)" },
        { main: "ヤ", sub: "ya (야)" }, { main: "", sub: "" }, { main: "ユ", sub: "yu (유)" }, { main: "", sub: "" }, { main: "ヨ", sub: "yo (요)" },
        { main: "ラ", sub: "ra (라)" }, { main: "リ", sub: "ri (리)" }, { main: "ル", sub: "ru (루)" }, { main: "レ", sub: "re (레)" }, { main: "ロ", sub: "ro (로)" },
        { main: "ワ", sub: "wa (와)" }, { main: "", sub: "" }, { main: "", sub: "" }, { main: "", sub: "" }, { main: "ヲ", sub: "o (오)" },
        { main: "ン", sub: "n (응)" }, { main: "", sub: "" }, { main: "", sub: "" }, { main: "", sub: "" }, { main: "", sub: "" }
    ],
    greetings: [
        { main: "おはよう", sub: "안녕 (아침 반말)" },
        { main: "おはようございます", sub: "안녕하세요 (아침)" },
        { main: "こんにちは", sub: "안녕하세요 (낮)" },
        { main: "こんばんは", sub: "안녕하세요 (저녁)" },
        { main: "ありがとう", sub: "고마워" },
        { main: "ありがとうございます", sub: "감사합니다" },
        { main: "すみません", sub: "죄송합니다 / 저기요" },
        { main: "ごめんなさい", sub: "미안합니다" },
        { main: "さようなら", sub: "안녕히 가세요" },
        { main: "はじめまして", sub: "처음 뵙겠습니다" },
        { main: "よろしくおねがいします", sub: "잘 부탁드립니다" },
        { main: "おやすみなさい", sub: "안녕히 주무세요" },
        { main: "いただきます", sub: "잘 먹겠습니다" },
        { main: "ごちそうさまでした", sub: "잘 먹었습니다" },
        { main: "いってきます", sub: "다녀오겠습니다" },
        { main: "いってらっしゃい", sub: "다녀오세요" },
        { main: "ただいま", sub: "다녀왔습니다" },
        { main: "おかえりなさい", sub: "다녀오셨어요" },
        { main: "おつかれさまでした", sub: "수고하셨습니다" }
    ],
    travel: [
        { main: "いくらですか", sub: "얼마인가요?" },
        { main: "これください", sub: "이거 주세요" },
        { main: "トイレはどこですか", sub: "화장실은 어디인가요?" },
        { main: "たすけて", sub: "도와주세요!" },
        { main: "おいしいです", sub: "맛있어요" },
        { main: "メニューをお願いします", sub: "메뉴판 부탁드립니다" },
        { main: "クレジットカードは使えますか", sub: "신용카드 되나요?" },
        { main: "おすすめは何ですか", sub: "추천 메뉴는 무엇인가요?" },
        { main: "お会計をお願いします", sub: "계산해 주세요" },
        { main: "写真を撮ってもいいですか", sub: "사진 찍어도 될까요?" },
        { main: "日本語がわかりません", sub: "일본어를 모릅니다" },
        { main: "韓国語のメニューはありますか", sub: "한국어 메뉴판 있나요?" },
        { main: "予約しています", sub: "예약했습니다" },
        { main: "駅はどこですか", sub: "역은 어디인가요?" },
        { main: "タクシーを呼んでください", sub: "택시 좀 불러주세요" },
        { main: "チェックインをお願いします", sub: "체크인 부탁드립니다" },
        { main: "荷物を預けてもいいですか", sub: "짐을 맡겨도 될까요?" }
    ],
    hiragana_adv: [
        { main: "が", sub: "ga" }, { main: "ぎ", sub: "gi" }, { main: "ぐ", sub: "gu" }, { main: "げ", sub: "ge" }, { main: "ご", sub: "go" },
        { main: "ざ", sub: "za" }, { main: "じ", sub: "ji" }, { main: "ず", sub: "zu" }, { main: "ぜ", sub: "ze" }, { main: "ぞ", sub: "zo" },
        { main: "だ", sub: "da" }, { main: "ぢ", sub: "ji" }, { main: "づ", sub: "zu" }, { main: "で", sub: "de" }, { main: "ど", sub: "do" },
        { main: "ば", sub: "ba" }, { main: "び", sub: "bi" }, { main: "ぶ", sub: "bu" }, { main: "べ", sub: "be" }, { main: "ぼ", sub: "bo" },
        { main: "ぱ", sub: "pa" }, { main: "ぴ", sub: "pi" }, { main: "ぷ", sub: "pu" }, { main: "ぺ", sub: "pe" }, { main: "ぽ", sub: "po" },
        { main: "きゃ", sub: "kya" }, { main: "きゅ", sub: "kyu" }, { main: "きょ", sub: "kyo" }, { main: "", sub: "" }, { main: "", sub: "" },
        { main: "しゃ", sub: "sha" }, { main: "しゅ", sub: "shu" }, { main: "しょ", sub: "sho" }, { main: "", sub: "" }, { main: "", sub: "" },
        { main: "ちゃ", sub: "cha" }, { main: "ちゅ", sub: "chu" }, { main: "ちょ", sub: "cho" }, { main: "", sub: "" }, { main: "", sub: "" },
        { main: "にゃ", sub: "nya" }, { main: "にゅ", sub: "nyu" }, { main: "にょ", sub: "nyo" }, { main: "", sub: "" }, { main: "", sub: "" }
    ],
    katakana_adv: [
        { main: "ガ", sub: "ga" }, { main: "ギ", sub: "gi" }, { main: "グ", sub: "gu" }, { main: "ゲ", sub: "ge" }, { main: "ゴ", sub: "go" },
        { main: "ザ", sub: "za" }, { main: "ジ", sub: "ji" }, { main: "ズ", sub: "zu" }, { main: "ゼ", sub: "ze" }, { main: "ゾ", sub: "zo" },
        { main: "ダ", sub: "da" }, { main: "ヂ", sub: "ji" }, { main: "ヅ", sub: "zu" }, { main: "デ", sub: "de" }, { main: "ド", sub: "do" },
        { main: "バ", sub: "ba" }, { main: "ビ", sub: "bi" }, { main: "ブ", sub: "bu" }, { main: "ベ", sub: "be" }, { main: "ボ", sub: "bo" },
        { main: "パ", sub: "pa" }, { main: "ピ", sub: "pi" }, { main: "プ", sub: "pu" }, { main: "ペ", sub: "pe" }, { main: "ポ", sub: "po" },
        { main: "キャ", sub: "kya" }, { main: "キュ", sub: "kyu" }, { main: "キョ", sub: "kyo" }, { main: "", sub: "" }, { main: "", sub: "" },
        { main: "シャ", sub: "sha" }, { main: "シュ", sub: "shu" }, { main: "ショ", sub: "sho" }, { main: "", sub: "" }, { main: "", sub: "" }
    ],
    jlpt_n5: [
        { main: "わたし", sub: "나" }, { main: "あなた", sub: "당신" }, { main: "これ", sub: "이것" }, { main: "その", sub: "그" }, { main: "あの", sub: "저" },
        { main: "ひと", sub: "사람" }, { main: "せんせい", sub: "선생님" }, { main: "がくせい", sub: "학생" }, { main: "ともだち", sub: "친구" }, { main: "みず", sub: "물" },
        { main: "あめ", sub: "비" }, { main: "いぬ", sub: "개" }, { main: "ねこ", sub: "고양이" }, { main: "くるま", sub: "차" }, { main: "でんしゃ", sub: "전철" },
        { main: "いえ", sub: "집" }, { main: "へや", sub: "방" }, { main: "ほん", sub: "책" }, { main: "つくえ", sub: "책상" }, { main: "いす", sub: "의자" },
        { main: "えんぴつ", sub: "연필" }, { main: "かばん", sub: "가방" }, { main: "とけい", sub: "시계" }, { main: "かさ", sub: "우산" }, { main: "くつ", sub: "신발" },
        { main: "あさ", sub: "아침" }, { main: "ひる", sub: "낮" }, { main: "ばん", sub: "저녁" }, { main: "きょう", sub: "오늘" }, { main: "あした", sub: "내일" },
        { main: "きのう", sub: "어제" }, { main: "いま", sub: "지금" }, { main: "ごぜん", sub: "오전" }, { main: "ごご", sub: "오후" }, { main: "てんき", sub: "날씨" },
        { main: "はれ", sub: "맑음" }, { main: "くもり", sub: "흐림" }, { main: "ゆき", sub: "눈" }, { main: "かぜ", sub: "바람" }, { main: "みち", sub: "길" },
        { main: "やま", sub: "산" }, { main: "かわ", sub: "강" }, { main: "うみ", sub: "바다" }, { main: "き", sub: "나무" }, { main: "はな", sub: "꽃" },
        { main: "たべる", sub: "먹다" }, { main: "のむ", sub: "마시다" }, { main: "いく", sub: "가다" }, { main: "くる", sub: "오다" }, { main: "する", sub: "하다" }
    ],
    jlpt_n4: [
        { main: "あかちゃん", sub: "아기" }, { main: "あじ", sub: "맛" }, { main: "あせ", sub: "땀" }, { main: "あんぜん", sub: "안전" }, { main: "いけん", sub: "의견" },
        { main: "いと", sub: "실" }, { main: "いのち", sub: "생명" }, { main: "うそ", sub: "거짓말" }, { main: "うで", sub: "팔" }, { main: "うら", sub: "뒷면" },
        { main: "えき", sub: "역" }, { main: "おと", sub: "소리" }, { main: "おもいで", sub: "추억" }, { main: "おもちゃ", sub: "장난감" }, { main: "かがみ", sub: "거울" },
        { main: "かたち", sub: "모양" }, { main: "かど", sub: "모퉁이" }, { main: "かみ", sub: "머리카락" }, { main: "きかい", sub: "기계" }, { main: "きそく", sub: "규칙" },
        { main: "きせつ", sub: "계절" }, { main: "きぶん", sub: "기분" }, { main: "きもち", sub: "마음" }, { main: "くさ", sub: "풀" }, { main: "くび", sub: "목" },
        { main: "けいかく", sub: "계획" }, { main: "けしき", sub: "경치" }, { main: "こころ", sub: "마음" }, { main: "さか", sub: "언덕" }, { main: "しなもの", sub: "물건" },
        { main: "しゃかい", sub: "사회" }, { main: "しゅうかん", sub: "습관" }, { main: "しょうせつ", sub: "소설" }, { main: "しらせ", sub: "알림" }, { main: "すいどう", sub: "수도" },
        { main: "せかい", sub: "세계" }, { main: "せなか", sub: "등" }, { main: "せんそう", sub: "전쟁" }, { main: "ち", sub: "피" }, { main: "ちから", sub: "힘" },
        { main: "つき", sub: "달" }, { main: "てら", sub: "절" }, { main: "どろ", sub: "진흙" }, { main: "なみ", sub: "파도" }, { main: "におい", sub: "냄새" },
        { main: "ねだん", sub: "가격" }, { main: "はたらく", sub: "일하다" }, { main: "あそぶ", sub: "놀다" }, { main: "やすむ", sub: "쉬다" }, { main: "おきる", sub: "일어나다" }
    ],
    jlpt_n3: [
        { main: "あいじょう", sub: "애정" }, { main: "あいて", sub: "상대" }, { main: "あき", sub: "빈 곳" }, { main: "あじわう", sub: "맛보다" }, { main: "あずかる", sub: "맡다" },
        { main: "あたえる", sub: "주다" }, { main: "あつかう", sub: "다루다" }, { main: "あやまり", sub: "잘못" }, { main: "あらわす", sub: "나타내다" }, { main: "あるい", sub: "혹은" },
        { main: "あわてる", sub: "당황하다" }, { main: "あんき", sub: "암기" }, { main: "あんてい", sub: "안정" }, { main: "あんない", sub: "안내" }, { main: "いかす", sub: "살리다" },
        { main: "いきる", sub: "살다" }, { main: "いげん", sub: "위엄" }, { main: "いじ", sub: "유지" }, { main: "いぜん", sub: "이전" }, { main: "いたみ", sub: "아픔" },
        { main: "いち", sub: "위치" }, { main: "いばる", sub: "뽐내다" }, { main: "いや", sub: "싫음" }, { main: "いんしょう", sub: "인상" }, { main: "うけとる", sub: "받다" },
        { main: "うつ", sub: "치다" }, { main: "うったえる", sub: "호소하다" }, { main: "うまる", sub: "묻히다" }, { main: "うむ", sub: "낳다" }, { main: "うわさ", sub: "소문" },
        { main: "えいきょう", sub: "영향" }, { main: "えいぎょう", sub: "영업" }, { main: "えんじょ", sub: "원조" }, { main: "おいこす", sub: "앞지르다" }, { main: "おうえん", sub: "응원" },
        { main: "おおきさ", sub: "크기" }, { main: "おさめる", sub: "거두다" }, { main: "おそろしい", sub: "무섭다" }, { main: "おだやか", sub: "온화함" }, { main: "おとる", sub: "뒤떨어지다" },
        { main: "おどろく", sub: "놀라다" }, { main: "おぼえる", sub: "기억하다" }, { main: "おもいで", sub: "추억" }, { main: "およぼす", sub: "미치다" }, { main: "かたる", sub: "말하다" },
        { main: "かんけい", sub: "관계" }, { main: "りゆう", sub: "이유" }, { main: "けいけん", sub: "경험" }, { main: "きかい", sub: "기회" }, { main: "もくてき", sub: "목적" }
    ],
    jlpt_n2: [
        { main: "あつかう", sub: "취급하다" }, { main: "あやうい", sub: "위태롭다" }, { main: "あれる", sub: "거칠어지다" }, { main: "いばる", sub: "거들먹거리다" }, { main: "うらむ", sub: "원망하다" },
        { main: "おがむ", sub: "배례하다" }, { main: "おさめる", sub: "수습하다" }, { main: "かす", sub: "빌려주다" }, { main: "かゆい", sub: "가렵다" }, { main: "からかう", sub: "조롱하다" },
        { main: "きざむ", sub: "새기다" }, { main: "くずれる", sub: "무너지다" }, { main: "くつろぐ", sub: "편히 쉬다" }, { main: "くやしい", sub: "분하다" }, { main: "くるしむ", sub: "괴로워하다" },
        { main: "けずる", sub: "깎다" }, { main: "こえる", sub: "넘다" }, { main: "こげる", sub: "눋다" }, { main: "こぼれる", sub: "넘쳐흐르다" }, { main: "ささえる", sub: "지탱하다" },
        { main: "ささやく", sub: "속삭이다" }, { main: "さそう", sub: "권유하다" }, { main: "さます", sub: "깨다" }, { main: "しずむ", sub: "가라앉다" }, { main: "しめす", sub: "제시하다" },
        { main: "しめる", sub: "차지하다" }, { main: "すくう", sub: "구하다" }, { main: "すすめる", sub: "권하다" }, { main: "だまる", sub: "침묵하다" }, { main: "ちぢむ", sub: "줄어들다" },
        { main: "つかむ", sub: "잡다" }, { main: "つとめる", sub: "근무하다" }, { main: "つまずく", sub: "발이 걸리다" }, { main: "なぐさめる", sub: "위로하다" }, { main: "なでる", sub: "어루만지다" },
        { main: "なまける", sub: "게으름 피우다" }, { main: "におう", sub: "냄새나다" }, { main: "にぎる", sub: "쥐다" }, { main: "にらむ", sub: "노려보다" }, { main: "ぬがす", sub: "벗기다" },
        { main: "のこる", sub: "남다" }, { main: "はかる", sub: "측정하다" }, { main: "はげます", sub: "격려하다" }, { main: "はずす", sub: "떼다" }, { main: "はぶく", sub: "생략하다" },
        { main: "ひかる", sub: "빛나다" }, { main: "ふさぐ", sub: "막다" }, { main: "ふくむ", sub: "포함하다" }, { main: "ほうる", sub: "던지다" }, { main: "ほえる", sub: "짖다" }
    ],
    jlpt_n1: [
        { main: "あざむく", sub: "속이다" }, { main: "あせり", sub: "초조함" }, { main: "あっせん", sub: "알선" }, { main: "あつりょく", sub: "압력" }, { main: "いぎ", sub: "의의" },
        { main: "いご", sub: "이후" }, { main: "いしょく", sub: "의식" }, { main: "いじょう", sub: "이상" }, { main: "いそん", sub: "의존" }, { main: "いちじるしい", sub: "현저하다" },
        { main: "いならぶ", sub: "늘어서다" }, { main: "いんたい", sub: "은퇴" }, { main: "うながす", sub: "재촉하다" }, { main: "うむ", sub: "유무" }, { main: "うんが", sub: "운하" },
        { main: "えいせい", sub: "위생" }, { main: "えつらん", sub: "열람" }, { main: "えのもの", sub: "사냥감" }, { main: "おごる", sub: "한턱내다" }, { main: "おしなべて", sub: "대체로" },
        { main: "おそれ", sub: "두려움" }, { main: "おだてる", sub: "추켜세우다" }, { main: "おとろえる", sub: "쇠퇴하다" }, { main: "おびやかす", sub: "위협하다" }, { main: "かえりみる", sub: "돌아보다" },
        { main: "かくさ", sub: "격차" }, { main: "かけひき", sub: "흥정" }, { main: "かさばる", sub: "부피가 커지다" }, { main: "かしこい", sub: "현명하다" }, { main: "かたよる", sub: "치우치다" },
        { main: "かつら", sub: "가발" }, { main: "がっち", sub: "합치" }, { main: "かなう", sub: "이루어지다" }, { main: "かみくだく", sub: "알아듣게 설명하다" }, { main: "からむ", sub: "얽히다" },
        { main: "かわす", sub: "주고받다" }, { main: "かんかん", sub: "길길이 뛰는 모양" }, { main: "がんこ", sub: "완고함" }, { main: "かんさん", sub: "환산" }, { main: "きざし", sub: "조짐" },
        { main: "きしょう", sub: "기상" }, { main: "きずな", sub: "유대" }, { main: "きたい", sub: "기대" }, { main: "きたえる", sub: "단련하다" }, { main: "きちょう", sub: "귀중함" },
        { main: "きばく", sub: "기폭" }, { main: "きゃっかん", sub: "객관" }, { main: "きょうれつ", sub: "강렬함" }, { main: "きわだつ", sub: "눈에 띄다" }, { main: "きんみつ", sub: "긴밀함" }
    ]
};

const categoryTitles = {
    hiragana: "히라가나 학습",
    katakana: "가타카나 학습",
    hiragana_adv: "히라가나 탁음/요음",
    katakana_adv: "가타카나 탁음/요음",
    greetings: "인사말 학습",
    travel: "여행 회화 학습",
    jlpt_n5: "JLPT N5 필수 (초급)",
    jlpt_n4: "JLPT N4 필수 (초중급)",
    jlpt_n3: "JLPT N3 필수 (중급)",
    jlpt_n2: "JLPT N2 핵심 (고급)",
    jlpt_n1: "JLPT N1 심화 (최상급)"
};

let currentCategory = '';
let currentCategoryData = [];
let currentIndex = 0;

let testQuestions = [];
let currentTestIndex = 0;
let testScore = 0;
let TOTAL_QUESTIONS = 10;

/* Elements */
const homeScreen = document.getElementById('home-screen');
const categoryScreen = document.getElementById('category-screen');
const subcategoryScreen = document.getElementById('subcategory-screen');
const studyScreen = document.getElementById('study-screen');
const testScreen = document.getElementById('test-screen');
const resultScreen = document.getElementById('result-screen');
const memoryScreen = document.getElementById('memory-screen');
const arcadeScreen = document.getElementById('arcade-screen');
const survivalScreen = document.getElementById('survival-screen');
const listeningScreen = document.getElementById('listening-screen');
const acidRainScreen = document.getElementById('acid-rain-screen');
const profileScreen = document.getElementById('profile-screen');
const drawScreen = document.getElementById('draw-screen');
const roleplayScreen = document.getElementById('roleplay-screen');
const typingScreen = document.getElementById('typing-screen');

const startBtn = document.getElementById('start-btn');
const arcadeBtn = document.getElementById('arcade-btn');
const fullTestBtn = document.getElementById('full-test-btn');
const backToHomeBtn = document.getElementById('back-to-home');
const backToCategoryFromArcadeBtn = document.getElementById('back-to-category-from-arcade');
const backToCategoryBtn = document.getElementById('back-to-category');
const backToCategoryFromSubBtn = document.getElementById('back-to-category-from-sub');

const categoryBtns = document.querySelectorAll('.category-btn');
const subcategoryGrid = document.getElementById('subcategory-grid');

const studyTitle = document.getElementById('study-title');
const studyMainText = document.getElementById('study-main-text');
const studySubText = document.getElementById('study-sub-text');
const studyProgress = document.getElementById('study-progress');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const testBtn = document.getElementById('test-btn');
const quitTestBtn = document.getElementById('quit-test-btn');
const retryTestBtn = document.getElementById('retry-test-btn');
const finishTestBtn = document.getElementById('finish-test-btn');
const retryWrongBtn = document.getElementById('retry-wrong-btn');
const arcadeMemoryBtn = document.getElementById('arcade-memory-btn');
const arcadeSurvivalBtn = document.getElementById('arcade-survival-btn');
const arcadeListeningBtn = document.getElementById('arcade-listening-btn');
const arcadeAcidHiraBtn = document.getElementById('arcade-acid-hira-btn');
const arcadeAcidKataBtn = document.getElementById('arcade-acid-kata-btn');
const quitMemoryBtn = document.getElementById('quit-memory-btn');
const quitSurvivalBtn = document.getElementById('quit-survival-btn');
const quitListeningBtn = document.getElementById('quit-listening-btn');
const quitAcidBtn = document.getElementById('quit-acid-btn');

const showProfileBtn = document.getElementById('show-profile-btn');
const closeProfileBtn = document.getElementById('close-profile-btn');
const openRoleplayBtn = document.getElementById('open-roleplay-btn');
const quitRoleplayBtn = document.getElementById('quit-roleplay-btn');
const openDrawBtn = document.getElementById('open-draw-btn');
const quitDrawBtn = document.getElementById('quit-draw-btn');
const openTypingBtn = document.getElementById('open-typing-btn');
const quitTypingBtn = document.getElementById('quit-typing-btn');

/* User Profile Stats */
let userProfile = {
    exp: 0,
    words: 0,
    acid: 0,
    role: 0
};

function addExp(amount) {
    userProfile.exp += amount;
    document.getElementById('profile-exp').textContent = userProfile.exp;
    document.getElementById('stat-exp').textContent = userProfile.exp;
}
function updateProfileStats() {
    document.getElementById('stat-words').textContent = userProfile.words;
    document.getElementById('stat-acid').textContent = userProfile.acid;
    document.getElementById('stat-role').textContent = userProfile.role;
}

/* Functions */
function playAudio(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = 'ja-JP';
    msg.rate = 1.0;
    window.speechSynthesis.speak(msg);
}

function showScreen(screenToShow) {
    const screens = [homeScreen, categoryScreen, subcategoryScreen, studyScreen, testScreen, resultScreen, memoryScreen, arcadeScreen, survivalScreen, listeningScreen, acidRainScreen, profileScreen, drawScreen, roleplayScreen, typingScreen];
    screens.forEach(s => {
        if (s) {
            s.classList.add('hidden');
            s.classList.remove('active');
        }
    });

    screenToShow.classList.remove('hidden');
    screenToShow.classList.add('active');
}

function updateCard() {
    if (!currentCategoryData || currentCategoryData.length === 0) return;
    
    // Wrap around index
    if (currentIndex < 0) currentIndex = currentCategoryData.length - 1;
    if (currentIndex >= currentCategoryData.length) currentIndex = 0;

    const item = currentCategoryData[currentIndex];
    studyMainText.textContent = item.main;
    
    // Adjust font size based on category and character length
    if (currentCategory === 'hiragana' || currentCategory === 'katakana') {
        studyMainText.style.fontSize = "8rem";
        studySubText.style.fontSize = "2.5rem";
    } else {
        // Smaller sizes for phrases
        if (item.main.length >= 10) {
            studyMainText.style.fontSize = "2.2rem";
        } else if (item.main.length >= 5) {
            studyMainText.style.fontSize = "3rem";
        } else {
            studyMainText.style.fontSize = "4rem";
        }
        studySubText.style.fontSize = "1.5rem";
    }
    
    studySubText.textContent = item.sub;
    studyProgress.textContent = `${currentIndex + 1} / ${currentCategoryData.length}`;
}

function startSubcategorySelection(category) {
    currentCategory = category;
    subcategoryGrid.innerHTML = '';
    
    const arr = data[category];
    
    if (category.startsWith('jlpt_')) {
        for (let i = 0; i < arr.length; i += 10) {
            const chunk = arr.slice(i, i + 10).filter(item => item.main !== "");
            if(chunk.length === 0) continue;
            const btn = document.createElement('button');
            btn.className = 'category-btn';
            btn.textContent = `Day ${i/10 + 1}`;
            btn.addEventListener('click', () => {
                currentCategoryData = chunk;
                currentIndex = 0;
                studyTitle.textContent = `${categoryTitles[category]} - Day ${i/10 + 1}`;
                if(testBtn) testBtn.style.display = 'block'; 
                updateCard();
                showScreen(studyScreen);
            });
            subcategoryGrid.appendChild(btn);
        }
    } else {
        const rowNames = (category === 'hiragana' || category === 'hiragana_adv') ? 
            ["행 1", "행 2", "행 3", "행 4", "행 5", "행 6", "행 7", "행 8", "행 9", "행 10", "행 11"] :
            ["행 1", "행 2", "행 3", "행 4", "행 5", "행 6", "행 7", "행 8", "행 9", "행 10", "행 11"];
        
        let chunkIndex = 0;
        for (let i = 0; i < arr.length; i += 5) {
            const chunk = arr.slice(i, i + 5).filter(item => item.main !== "");
            if (chunk.length === 0) continue;
            
            const btn = document.createElement('button');
            btn.className = 'category-btn';
            const defaultName = (category === 'hiragana' || category === 'katakana') ? 
                ["A", "Ka", "Sa", "Ta", "Na", "Ha", "Ma", "Ya", "Ra", "Wa", "N"][chunkIndex] : `Part ${chunkIndex + 1}`;
            
            btn.innerHTML = `${defaultName || 'Part'} <br><span style="font-size:1rem">${chunk[0].main}~</span>`;
            btn.addEventListener('click', () => {
                currentCategoryData = chunk;
                currentIndex = 0;
                studyTitle.textContent = `${categoryTitles[category]}`;
                if(testBtn) testBtn.style.display = 'block';
                updateCard();
                showScreen(studyScreen);
            });
            subcategoryGrid.appendChild(btn);
            chunkIndex++;
        }
    }
    showScreen(subcategoryScreen);
}

function startStudy(category) {
    if (category === 'hiragana' || category === 'katakana' || category.startsWith('hiragana_adv') || category.startsWith('katakana_adv') || category.startsWith('jlpt_')) {
        startSubcategorySelection(category);
    } else {
        currentCategory = category;
        currentCategoryData = data[category];
        currentIndex = 0;
        studyTitle.textContent = categoryTitles[category];
        if(testBtn) testBtn.style.display = 'none'; // No test button for phrases
        updateCard();
        showScreen(studyScreen);
    }
}

function startFullTest() {
    currentCategory = 'full';
    currentCategoryData = data['hiragana'].concat(data['katakana']).filter(x => x.main !== "");
    startTest(true);
}

function startTest(isFullRandom = false) {
    testQuestions = [];
    currentTestIndex = 0;
    testScore = 0;
    
    if (isFullRandom) {
        TOTAL_QUESTIONS = currentCategory === 'full' ? 30 : 20;
        let allItems = currentCategoryData;
        for(let i=0; i<TOTAL_QUESTIONS; i++) {
            const correctItem = allItems[Math.floor(Math.random() * allItems.length)];
            const askMain = Math.random() > 0.5;
            let questionText = askMain ? correctItem.main : correctItem.sub.split(" ")[0];
            let correctAnswer = askMain ? correctItem.sub.split(" ")[0] : correctItem.main;
            
            let options = [correctAnswer];
            let maxAttempts = 50; 
            while(options.length < 4 && maxAttempts > 0) {
                maxAttempts--;
                let randItem = allItems[Math.floor(Math.random() * allItems.length)];
                let opt = askMain ? randItem.sub.split(" ")[0] : randItem.main;
                if(!options.includes(opt)) options.push(opt);
            }
            options.sort(() => Math.random() - 0.5);
            testQuestions.push({ question: questionText, answer: correctAnswer, options: options });
        }
    } else {
        // Create precisely non-repeating questions
        currentCategoryData.forEach(item => {
            // Question Main -> Sub
            let optionsMain = [item.sub.split(" ")[0]];
            let optionsSub = [item.main];
            let allItems = data[currentCategory].filter(x => x.main !== "");
            
            // Fill distractor options
            let attempts = 0;
            while(optionsMain.length < 4 && attempts < 50) {
                attempts++;
                let randItem = allItems[Math.floor(Math.random() * allItems.length)];
                let opt = randItem.sub.split(" ")[0];
                if(!optionsMain.includes(opt)) optionsMain.push(opt);
            }
            attempts = 0;
            while(optionsSub.length < 4 && attempts < 50) {
                attempts++;
                let randItem = allItems[Math.floor(Math.random() * allItems.length)];
                let opt = randItem.main;
                if(!optionsSub.includes(opt)) optionsSub.push(opt);
            }
            
            optionsMain.sort(() => Math.random() - 0.5);
            optionsSub.sort(() => Math.random() - 0.5);
            
            testQuestions.push({ question: item.main, answer: item.sub.split(" ")[0], options: optionsMain });
            testQuestions.push({ question: item.sub.split(" ")[0], answer: item.main, options: optionsSub });
        });
        testQuestions.sort(() => Math.random() - 0.5); // Shuffle entirely
        TOTAL_QUESTIONS = testQuestions.length;
    }
    
    updateTestScreen();
    showScreen(testScreen);
}

function updateTestScreen() {
    const q = testQuestions[currentTestIndex];
    document.getElementById('test-title').textContent = `테스트 (${currentTestIndex + 1} / ${TOTAL_QUESTIONS})`;
    document.getElementById('test-question').textContent = q.question;
    
    const optionsContainer = document.getElementById('test-options');
    optionsContainer.innerHTML = '';
    
    const feedbackContainer = document.getElementById('test-feedback-container');
    const feedbackText = document.getElementById('test-feedback-text');
    const nextBtn = document.getElementById('test-next-btn');
    
    feedbackContainer.style.display = 'none';
    
    let answered = false;
    
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.style.width = '100%';
        btn.style.padding = '1.5rem';
        btn.style.fontSize = '2.5rem';
        btn.textContent = opt;
        
        btn.addEventListener('click', () => {
            if (answered) return; // Prevent multiple clicks
            answered = true;
            q.userAnswer = opt; // Save the user's choice for the wrong answer note
            
            if (opt === q.answer) {
                testScore++;
                btn.classList.add('correct');
                feedbackText.textContent = "🎉 잘했어요! 정답입니다.";
                feedbackText.style.color = "#2ecc71"; // Green
            } else {
                btn.classList.add('incorrect');
                feedbackText.textContent = `🥲 아쉬워요.. 정답은 '${q.answer}' 입니다.`;
                feedbackText.style.color = "#e74c3c"; // Red
                // Highlight correct answer as well
                Array.from(optionsContainer.children).forEach(childBtn => {
                    if (childBtn.textContent === q.answer) {
                        childBtn.classList.add('correct');
                    }
                });
            }
            
            feedbackContainer.style.display = 'flex';
        });
        
        optionsContainer.appendChild(btn);
    });
    
    // Set up next button logic (clean up old event listeners by replacing clone)
    const newNextBtn = nextBtn.cloneNode(true);
    nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
    
    newNextBtn.addEventListener('click', () => {
        currentTestIndex++;
        if (currentTestIndex >= TOTAL_QUESTIONS) {
            showResult();
        } else {
            updateTestScreen();
        }
    });
}

function showResult() {
    const finalScore = Math.round((testScore / TOTAL_QUESTIONS) * 100);
    document.getElementById('result-score').textContent = `${finalScore}점`;
    
    // Populate wrong answers note
    const wrongAnswersContainer = document.getElementById('wrong-answers-container');
    const wrongAnswersList = document.getElementById('wrong-answers-list');
    wrongAnswersList.innerHTML = '';
    
    let wrongCount = 0;
    testQuestions.forEach((q, idx) => {
        if (q.userAnswer !== q.answer) {
            wrongCount++;
            const div = document.createElement('div');
            div.style.background = 'rgba(231, 76, 60, 0.2)';
            div.style.padding = '1rem';
            div.style.borderRadius = '10px';
            div.style.fontSize = '1.2rem';
            
            div.innerHTML = `
                <div style="font-weight: bold; margin-bottom: 0.5rem; color: #fff;">Q${idx + 1}. ${q.question}</div>
                <div style="color: #eee;">나의 답: <span style="text-decoration: line-through; color: #ff9999; margin-right: 1rem;">${q.userAnswer || '미선택'}</span>
                     정답: <span style="color: #2ecc71; font-weight: bold; font-size:1.3rem;">${q.answer}</span></div>
            `;
            wrongAnswersList.appendChild(div);
        }
    });
    
    if (wrongCount > 0) {
        wrongAnswersContainer.style.display = 'block';
        if(retryWrongBtn) retryWrongBtn.style.display = 'block';
    } else {
        wrongAnswersContainer.style.display = 'none';
        if(retryWrongBtn) retryWrongBtn.style.display = 'none';
        
        // Add a perfect score Easter egg message if they get 100
        const div = document.createElement('div');
        div.style.background = 'rgba(46, 204, 113, 0.2)';
        div.style.padding = '1rem';
        div.style.borderRadius = '10px';
        div.style.fontSize = '1.5rem';
        div.style.color = '#fff';
        div.style.textAlign = 'center';
        div.innerHTML = `완벽해요! 모두 다 외우셨군요 🎉`;
        wrongAnswersList.appendChild(div);
        wrongAnswersContainer.style.display = 'block';
    }
    
    showScreen(resultScreen);
}

function startRetryWrong() {
    testQuestions = testQuestions.filter(q => q.userAnswer !== q.answer);
    testQuestions.forEach(q => delete q.userAnswer); // reset choice
    TOTAL_QUESTIONS = testQuestions.length;
    currentTestIndex = 0;
    testScore = 0;
    testQuestions.sort(() => Math.random() - 0.5);
    updateTestScreen();
    showScreen(testScreen);
}

/* Memory Game Logic */
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
const TOTAL_PAIRS = 8;

function startMemoryGame() {
    const allHiragana = data['hiragana'].filter(x => x.main !== "");
    let selected = [];
    while(selected.length < TOTAL_PAIRS) {
        let randItem = allHiragana[Math.floor(Math.random() * allHiragana.length)];
        if(!selected.includes(randItem)) {
            selected.push(randItem);
        }
    }
    
    memoryCards = [];
    selected.forEach(item => {
        memoryCards.push({ id: item.main, text: item.main, type: 'main' });
        memoryCards.push({ id: item.main, text: item.sub.split(" ")[0], type: 'sub' });
    });
    
    memoryCards.sort(() => Math.random() - 0.5);
    
    flippedCards = [];
    matchedPairs = 0;
    document.getElementById('memory-score').textContent = `남은 쌍: ${TOTAL_PAIRS}`;
    
    const grid = document.getElementById('memory-grid');
    grid.innerHTML = '';
    
    memoryCards.forEach((card, index) => {
        const el = document.createElement('div');
        el.className = 'memory-card';
        el.textContent = '?';
        el.dataset.index = index;
        
        el.addEventListener('click', () => {
            if(el.classList.contains('flipped') || el.classList.contains('matched') || flippedCards.length >= 2) return;
            
            el.classList.add('flipped');
            el.textContent = card.text;
            playAudio(card.type === 'main' ? card.text : card.id); // Speak main sound
            
            flippedCards.push({ card, el });
            
            if(flippedCards.length === 2) {
                setTimeout(checkMemoryMatch, 800);
            }
        });
        grid.appendChild(el);
    });
    showScreen(memoryScreen);
}

function checkMemoryMatch() {
    const [first, second] = flippedCards;
    if(first.card.id === second.card.id) {
        first.el.classList.add('matched');
        second.el.classList.add('matched');
        matchedPairs++;
        document.getElementById('memory-score').textContent = `남은 쌍: ${TOTAL_PAIRS - matchedPairs}`;
        if(matchedPairs === TOTAL_PAIRS) {
            setTimeout(() => {
                alert("축하합니다! 짝맞추기 게임을 모두 완료했습니다! 🎉");
                showScreen(arcadeScreen);
            }, 500);
        }
    } else {
        first.el.classList.remove('flipped');
        second.el.classList.remove('flipped');
        first.el.textContent = '?';
        second.el.textContent = '?';
    }
    flippedCards = [];
}

/* Speed Survival Mode Logic */
let survivalScore = 0;
let survivalTimer = null;
let survivalTimeLeft = 100;
const SURVIVAL_MAX_TIME = 3000;
let currentSurvivalInterval = 30;
let survivalItemPool = [];

function startSpeedSurvival() {
    survivalItemPool = data['hiragana'].concat(data['katakana']).filter(x => x.main !== "");
    survivalScore = 0;
    document.getElementById('survival-score').textContent = `점수: 0`;
    nextSurvivalQuestion();
    showScreen(survivalScreen);
}

function nextSurvivalQuestion() {
    clearInterval(survivalTimer);
    survivalTimeLeft = 100;
    const timerBar = document.getElementById('survival-timer-bar');
    timerBar.style.width = '100%';
    timerBar.style.background = '#2ecc71';
    
    const correctItem = survivalItemPool[Math.floor(Math.random() * survivalItemPool.length)];
    const askMain = Math.random() > 0.5;
    const questionText = askMain ? correctItem.main : correctItem.sub.split(" ")[0];
    const correctAnswer = askMain ? correctItem.sub.split(" ")[0] : correctItem.main;
    
    document.getElementById('survival-question').textContent = questionText;
    
    let options = [correctAnswer];
    while(options.length < 4) {
        let randItem = survivalItemPool[Math.floor(Math.random() * survivalItemPool.length)];
        let opt = askMain ? randItem.sub.split(" ")[0] : randItem.main;
        if(!options.includes(opt)) options.push(opt);
    }
    options.sort(() => Math.random() - 0.5);
    
    const optionsContainer = document.getElementById('survival-options');
    optionsContainer.innerHTML = '';
    
    let isAnswered = false;
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.style.width = '100%';
        btn.style.padding = '1.5rem';
        btn.style.fontSize = '2.5rem';
        btn.textContent = opt;
        
        btn.addEventListener('click', () => {
            if (isAnswered) return;
            isAnswered = true;
            clearInterval(survivalTimer);
            if (opt === correctAnswer) {
                survivalScore++;
                document.getElementById('survival-score').textContent = `점수: ${survivalScore}`;
                playAudio(askMain ? questionText : correctAnswer);
                btn.classList.add('correct');
                setTimeout(nextSurvivalQuestion, 300);
            } else {
                btn.classList.add('incorrect');
                endSurvival("오답입니다!");
            }
        });
        optionsContainer.appendChild(btn);
    });
    
    let descentRate = 100 / (SURVIVAL_MAX_TIME / currentSurvivalInterval);
    descentRate = descentRate * (1 + Math.floor(survivalScore / 5) * 0.1);

    survivalTimer = setInterval(() => {
        if(isAnswered) return;
        survivalTimeLeft -= descentRate;
        timerBar.style.width = `${Math.max(0, survivalTimeLeft)}%`;
        if (survivalTimeLeft < 50) timerBar.style.background = '#f1c40f';
        if (survivalTimeLeft < 20) timerBar.style.background = '#e74c3c';
        
        if (survivalTimeLeft <= 0) {
            clearInterval(survivalTimer);
            isAnswered = true;
            endSurvival("시간 초과!");
        }
    }, currentSurvivalInterval);
}

function endSurvival(reason) {
    if(survivalTimer) clearInterval(survivalTimer);
    setTimeout(() => {
        alert(`💥 게임 오버! (${reason})\n🔥 최종 점수: ${survivalScore}점`);
        showScreen(arcadeScreen);
    }, 500);
}

/* Listening Quiz Logic */
let listeningQuestions = [];
let currentListeningIndex = 0;
let listeningScore = 0;
let listeningPool = [];

function startListeningQuiz() {
    listeningPool = data['hiragana'].concat(data['katakana']).filter(x => x.main !== "");
    listeningQuestions = [];
    currentListeningIndex = 0;
    listeningScore = 0;
    
    for(let i=0; i<10; i++) {
        let correctItem = listeningPool[Math.floor(Math.random() * listeningPool.length)];
        let options = [correctItem.main];
        let attempts = 0;
        while(options.length < 4 && attempts < 50) {
            attempts++;
            let randItem = listeningPool[Math.floor(Math.random() * listeningPool.length)];
            let opt = randItem.main;
            if(!options.includes(opt)) options.push(opt);
        }
        options.sort(() => Math.random() - 0.5);
        listeningQuestions.push({ answerItem: correctItem, options: options });
    }
    
    updateListeningScreen();
    showScreen(listeningScreen);
}

function updateListeningScreen() {
    const q = listeningQuestions[currentListeningIndex];
    document.getElementById('listening-progress').textContent = `${currentListeningIndex + 1} / 10`;
    
    const playBtn = document.getElementById('listening-play-btn');
    playBtn.onclick = () => playAudio(q.answerItem.main);
    
    // Auto play initially
    setTimeout(() => playAudio(q.answerItem.main), 500);
    
    const optionsContainer = document.getElementById('listening-options');
    optionsContainer.innerHTML = '';
    
    let answered = false;
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.style.width = '100%';
        btn.style.padding = '1.5rem';
        btn.style.fontSize = '3rem';
        btn.textContent = opt;
        
        btn.addEventListener('click', () => {
            if(answered) return;
            answered = true;
            if(opt === q.answerItem.main) {
                btn.classList.add('correct');
                listeningScore++;
            } else {
                btn.classList.add('incorrect');
                // Highlight correct
                Array.from(optionsContainer.children).forEach(childBtn => {
                    if (childBtn.textContent === q.answerItem.main) childBtn.classList.add('correct');
                });
            }
            // Move next after 1.5 sec
            setTimeout(() => {
                currentListeningIndex++;
                if(currentListeningIndex >= 10) {
                    alert(`🎧 리스닝 퀴즈 완료!\n맞춘 개수: ${listeningScore} / 10`);
                    showScreen(arcadeScreen);
                } else {
                    updateListeningScreen();
                }
            }, 1500);
        });
        optionsContainer.appendChild(btn);
    });
}

/* Event Listeners */
if(studyMainText) studyMainText.addEventListener('click', () => playAudio(studyMainText.textContent));
if(document.getElementById('test-question')) {
    document.getElementById('test-question').addEventListener('click', () => playAudio(document.getElementById('test-question').textContent));
}

startBtn.addEventListener('click', () => showScreen(categoryScreen));
if(arcadeBtn) arcadeBtn.addEventListener('click', () => showScreen(arcadeScreen));
if(fullTestBtn) fullTestBtn.addEventListener('click', startFullTest);
backToHomeBtn.addEventListener('click', () => showScreen(homeScreen));
if(backToCategoryFromArcadeBtn) backToCategoryFromArcadeBtn.addEventListener('click', () => showScreen(categoryScreen));
backToCategoryBtn.addEventListener('click', () => showScreen(categoryScreen));
if(backToCategoryFromSubBtn) {
    backToCategoryFromSubBtn.addEventListener('click', () => showScreen(categoryScreen));
}

if(testBtn) testBtn.addEventListener('click', () => startTest(false));
if(quitTestBtn) quitTestBtn.addEventListener('click', () => showScreen(studyScreen));
if(retryTestBtn) retryTestBtn.addEventListener('click', () => startTest(true)); // if arbitrary
if(finishTestBtn) finishTestBtn.addEventListener('click', () => showScreen(categoryScreen));
if(retryWrongBtn) retryWrongBtn.addEventListener('click', startRetryWrong);

if(arcadeMemoryBtn) arcadeMemoryBtn.addEventListener('click', startMemoryGame);
if(arcadeSurvivalBtn) arcadeSurvivalBtn.addEventListener('click', startSpeedSurvival);
if(arcadeListeningBtn) arcadeListeningBtn.addEventListener('click', startListeningQuiz);
if(arcadeAcidHiraBtn) arcadeAcidHiraBtn.addEventListener('click', () => startAcidRain('hiragana'));
if(arcadeAcidKataBtn) arcadeAcidKataBtn.addEventListener('click', () => startAcidRain('katakana'));

if(quitMemoryBtn) quitMemoryBtn.addEventListener('click', () => showScreen(arcadeScreen));
if(quitSurvivalBtn) quitSurvivalBtn.addEventListener('click', () => { if(survivalTimer) clearInterval(survivalTimer); showScreen(arcadeScreen); });
if(quitListeningBtn) quitListeningBtn.addEventListener('click', () => showScreen(arcadeScreen));
if(quitAcidBtn) quitAcidBtn.addEventListener('click', () => { if(acidInterval) clearInterval(acidInterval); acidWordObj = null; showScreen(arcadeScreen); });

if(showProfileBtn) showProfileBtn.addEventListener('click', () => { updateProfileStats(); showScreen(profileScreen); });
if(closeProfileBtn) closeProfileBtn.addEventListener('click', () => showScreen(categoryScreen));
if(openRoleplayBtn) openRoleplayBtn.addEventListener('click', startRoleplay);
if(quitRoleplayBtn) quitRoleplayBtn.addEventListener('click', () => showScreen(categoryScreen));
if(openDrawBtn) openDrawBtn.addEventListener('click', startDrawingMode);
if(quitDrawBtn) quitDrawBtn.addEventListener('click', () => showScreen(categoryScreen));
if(openTypingBtn) openTypingBtn.addEventListener('click', startTypingMode);
if(quitTypingBtn) quitTypingBtn.addEventListener('click', () => showScreen(categoryScreen));
document.getElementById('draw-clear-btn')?.addEventListener('click', clearDraw);
document.getElementById('draw-next-btn')?.addEventListener('click', nextDrawTarget);

categoryBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const category = e.currentTarget.getAttribute('data-category');
        if (category) startStudy(category);
    });
});

/* Acid Rain Mode Logic */
let acidMode = 'hiragana';
let acidLives = 3;
let acidLevel = 1;
let acidScore = 0;
let acidInterval;
let acidWordObj = null;
let acidPool = [];

function startAcidRain(mode) {
    acidMode = mode;
    acidPool = data[mode].filter(x => x.main !== "");
    acidLives = 3;
    acidLevel = 1;
    acidScore = 0;
    
    document.getElementById('acid-title').textContent = `🌧️ 산성비 방어 (${mode === 'hiragana' ? '히라가나' : '가타카나'})`;
    updateAcidHUD();
    
    showScreen(acidRainScreen);
    spawnAcidWord();
    
    if(acidInterval) clearInterval(acidInterval);
    acidInterval = setInterval(gameLoopAcid, 30);
}

function spawnAcidWord() {
    if (acidLives <= 0 || acidLevel > 5) return;
    
    const canvas = document.getElementById('acid-canvas');
    canvas.innerHTML = ''; 
    const item = acidPool[Math.floor(Math.random() * acidPool.length)];
    
    const wordEl = document.createElement('div');
    wordEl.textContent = item.main;
    wordEl.style.position = 'absolute';
    const maxX = Math.max(10, canvas.clientWidth - 80); 
    wordEl.style.left = (Math.random() * maxX) + 'px';
    wordEl.style.top = '0px';
    wordEl.style.fontSize = '4.5rem';
    wordEl.style.fontWeight = 'bold';
    wordEl.style.color = '#fff';
    wordEl.style.textShadow = '0 0 10px rgba(255,255,255,0.8)';
    
    canvas.appendChild(wordEl);
    acidWordObj = { el: wordEl, y: 0, item: item };
    
    updateAcidOptions(item);
}

function updateAcidOptions(correctItem) {
    const optionsContainer = document.getElementById('acid-options');
    optionsContainer.innerHTML = '';
    
    const correctAnswer = correctItem.sub.split(" ")[0];
    let options = [correctAnswer];
    let maxAttempts = 50;
    while(options.length < 4 && maxAttempts > 0) {
        maxAttempts--;
        let randItem = acidPool[Math.floor(Math.random() * acidPool.length)];
        let opt = randItem.sub.split(" ")[0];
        if(!options.includes(opt)) options.push(opt);
    }
    options.sort(() => -0.5 + Math.random());
    
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.style.width = '100%';
        btn.style.padding = '1.2rem';
        btn.style.fontSize = '2.5rem';
        btn.textContent = opt;
        
        btn.onclick = () => {
            if(!acidWordObj) return;
            if (opt === correctAnswer) {
                // play audio
                playAudio(acidWordObj.item.main);
                
                acidWordObj.el.style.color = '#2ecc71';
                acidWordObj.el.style.transform = 'scale(1.5)';
                acidWordObj.el.style.transition = 'all 0.2s';
                acidWordObj.el.style.opacity = '0';
                
                acidWordObj = null; // stop dropping
                
                acidScore += 10 * acidLevel;
                checkAcidLevelUp();
                updateAcidHUD();
                
                setTimeout(() => {
                    spawnAcidWord();
                }, 200);
            } else {
                btn.classList.add('incorrect');
                setTimeout(() => btn.classList.remove('incorrect'), 300);
            }
        };
        optionsContainer.appendChild(btn);
    });
}

function gameLoopAcid() {
    if (!acidWordObj || acidLives <= 0 || acidLevel > 5) return;
    
    const canvas = document.getElementById('acid-canvas');
    // Height scaled speed (pixels per 30ms).
    const speed = (canvas.clientHeight / 200) * (0.8 + acidLevel * 0.35); 
    acidWordObj.y += speed;
    acidWordObj.el.style.top = acidWordObj.y + 'px';
    
    if (acidWordObj.y > canvas.clientHeight - 60) {
        acidWordObj = null;
        acidLives--;
        updateAcidHUD();
        if(acidLives <= 0) {
            endAcidGame("비에 맞아 게임 오버!");
        } else {
            // Flash red
            canvas.style.background = 'rgba(231, 76, 60, 0.5)';
            setTimeout(() => canvas.style.background = 'rgba(0,0,0,0.3)', 200);
            spawnAcidWord();
        }
    }
}

function checkAcidLevelUp() {
    let nextThreshold = [0, 50, 150, 300, 500, 750][acidLevel];
    if (acidScore >= nextThreshold) {
        acidLevel++;
        if (acidLevel > userProfile.acid) userProfile.acid = acidLevel;
        if(acidLevel > 5) {
            endAcidGame("모든 단계를 클리어했습니다! 방어 성공! 🎉");
        } else {
            const lvlEl = document.getElementById('acid-level');
            lvlEl.style.color = '#f1c40f';
            setTimeout(() => lvlEl.style.color = '#fff', 1000);
        }
    }
}

function updateAcidHUD() {
    document.getElementById('acid-score').textContent = `점수: ${acidScore}`;
    document.getElementById('acid-level').textContent = `단계: ${acidLevel > 5 ? 5 : acidLevel} / 5`;
    document.getElementById('acid-lives').textContent = `목숨: ${'❤️'.repeat(Math.max(0, acidLives))}${'💔'.repeat(3 - Math.max(0, acidLives))}`;
}

function endAcidGame(reason) {
    if(acidInterval) clearInterval(acidInterval);
    acidWordObj = null;
    setTimeout(() => {
        alert(`💥 ${reason}\n🔥 최종 점수: ${acidScore}점`);
        addExp(Math.floor(acidScore / 2));
        showScreen(arcadeScreen);
    }, 500);
}

/* --- Roleplay Logic --- */
const roleplayScenarios = [
    {
        npc: "やっほー！今日ひま？",
        options: [
            { text: "ひまだよ！あそぼう！", isCorrect: true },
            { text: "これください", isCorrect: false },
            { text: "すみません", isCorrect: false },
            { text: "ありがとう", isCorrect: false }
        ],
        successText: "やったー！駅で待ち合わせね！"
    },
    {
        npc: "おなかすいたー。何食べる？🍜",
        options: [
            { text: "ラーメンがいいな！", isCorrect: true },
            { text: "さようなら！", isCorrect: false },
            { text: "はい、使えます", isCorrect: false },
            { text: "いくらですか", isCorrect: false }
        ],
        successText: "いいね！ラーメン行こう！"
    },
    {
        npc: "明日、テストだね…勉強した？💦",
        options: [
            { text: "ぜんぜんしてない！やばい！", isCorrect: true },
            { text: "駅はどこですか", isCorrect: false },
            { text: "おいしいですね", isCorrect: false },
            { text: "たすけて", isCorrect: false }
        ],
        successText: "私も！今から一緒にやろう！💪"
    },
    {
        npc: "週末、映画見に行かない？🍿",
        options: [
            { text: "いいよ！何見る？", isCorrect: true },
            { text: "トイレはどこですか", isCorrect: false },
            { text: "いってきます", isCorrect: false },
            { text: "いただきます", isCorrect: false }
        ],
        successText: "最近話題のアニメはどうかな？"
    }
];

let roleplayIndex = 0;

function startRoleplay() {
    roleplayIndex = 0;
    updateRoleplayScreen();
    showScreen(roleplayScreen);
}

function updateRoleplayScreen() {
    if (roleplayIndex >= roleplayScenarios.length) {
        alert("🎉 모든 상황극을 완벽하게 마쳤습니다! 실전 회화 준비 완료!");
        userProfile.role++;
        addExp(100);
        showScreen(categoryScreen);
        return;
    }
    
    const s = roleplayScenarios[roleplayIndex];
    document.getElementById('roleplay-npc-text').textContent = s.npc;
    const subElem = document.getElementById('roleplay-npc-sub');
    if(subElem) subElem.style.display = 'none'; // Hide subtitles completely!
    playAudio(s.npc);
    
    const optionsContainer = document.getElementById('roleplay-options');
    optionsContainer.innerHTML = '';
    
    const chatContainer = document.getElementById('roleplay-chat');
    // Remove previous user bubbles
    Array.from(chatContainer.children).forEach(child => {
        if (child.id === 'user-bubble' || child.id === 'npc-reply') chatContainer.removeChild(child);
    });

    let answered = false;
    let shuffledOptions = [...s.options].sort(() => Math.random() - 0.5);
    
    shuffledOptions.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.style.width = '100%';
        btn.textContent = opt.text;
        
        btn.onclick = () => {
            if (answered) return;
            answered = true;
            
            // Add user bubble
            const uBubble = document.createElement('div');
            uBubble.id = 'user-bubble';
            uBubble.style.background = '#fef01b'; // KakaoTalk Yellow
            uBubble.style.color = '#333';
            uBubble.style.padding = '0.8rem 1rem';
            uBubble.style.borderRadius = '15px';
            uBubble.style.marginBottom = '1rem';
            uBubble.style.alignSelf = 'flex-end';
            uBubble.style.maxWidth = '80%';
            uBubble.textContent = opt.text;
            chatContainer.appendChild(uBubble);
            const pureJp = opt.text.split(" ")[0];
            playAudio(pureJp);
            
            if (opt.isCorrect) {
                btn.classList.add('correct');
                setTimeout(() => {
                    // Add NPC reply
                    const rBubble = document.createElement('div');
                    rBubble.id = 'npc-reply';
                    rBubble.style.background = '#fff';
                    rBubble.style.color = '#333';
                    rBubble.style.padding = '0.8rem 1rem';
                    rBubble.style.borderRadius = '15px';
                    rBubble.style.marginBottom = '1rem';
                    rBubble.style.alignSelf = 'flex-start';
                    rBubble.style.maxWidth = '80%';
                    rBubble.textContent = s.successText;
                    chatContainer.appendChild(rBubble);
                    
                    let replyJp = s.successText.split("。")[0] || s.successText;
                    playAudio(replyJp);
                    addExp(20);
                    
                    setTimeout(() => {
                        roleplayIndex++;
                        updateRoleplayScreen();
                    }, 2500);
                }, 1000);
            } else {
                btn.classList.add('incorrect');
                setTimeout(() => {
                    alert("❌ 상황에 맞지 않는 말입니다. 처음부터 다시 해보세요!");
                    roleplayIndex = 0;
                    updateRoleplayScreen();
                }, 1000);
            }
        };
        optionsContainer.appendChild(btn);
    });
}

/* --- Drawing Tracing Logic --- */
const drawPool = data['hiragana'].concat(data['katakana']).filter(x => x.main !== "" && x.main.length === 1);
let drawCanvas, drawCtx;
let isDrawing = false;
let drawPointsCount = 0;

function initDraw() {
    drawCanvas = document.getElementById('write-canvas');
    drawCtx = drawCanvas.getContext('2d');
    drawCtx.lineWidth = 15;
    drawCtx.lineCap = 'round';
    drawCtx.strokeStyle = '#fff';
    
    const getPos = (e) => {
        const rect = drawCanvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const startDraw = (e) => {
        if(e.button !== undefined && e.button !== 0) return;
        isDrawing = true;
        drawPointsCount = 0;
        const pos = getPos(e);
        drawCtx.beginPath();
        drawCtx.moveTo(pos.x, pos.y);
    };

    const draw = (e) => {
        if (!isDrawing) return;
        drawPointsCount++;
        const pos = getPos(e);
        drawCtx.lineTo(pos.x, pos.y);
        drawCtx.stroke();
    };

    const stopDraw = () => {
        if (!isDrawing) return;
        isDrawing = false;
        if(drawPointsCount < 8) {
            alert("틀렸습니다! 너무 짧게 그렸거나 대충 쓰셨어요! 제대로 써주세요. 😠");
            clearDraw();
            return;
        }
        addExp(1);
    };

    drawCanvas.addEventListener('mousedown', startDraw);
    drawCanvas.addEventListener('mousemove', draw);
    drawCanvas.addEventListener('mouseup', stopDraw);
    drawCanvas.addEventListener('mouseleave', stopDraw);
    
    drawCanvas.addEventListener('touchstart', (e) => { e.preventDefault(); startDraw(e); }, {passive: false});
    drawCanvas.addEventListener('touchmove', (e) => { e.preventDefault(); draw(e); }, {passive: false});
    drawCanvas.addEventListener('touchend', stopDraw);
}

function startDrawingMode() {
    if (!drawCtx) initDraw();
    nextDrawTarget();
    showScreen(drawScreen);
}

function nextDrawTarget() {
    const item = drawPool[Math.floor(Math.random() * drawPool.length)];
    document.getElementById('draw-target').textContent = item.main;
    playAudio(item.main);
    clearDraw();
}

/* --- Typing Logic --- */
let typingData = [];
let typingIndex = 0;

function startTypingMode() {
    let combined = data['hiragana'].concat(data['katakana']);
    typingData = combined.filter(x => x.main !== "" && x.sub !== "").sort(() => Math.random() - 0.5).slice(0, 20);
    typingIndex = 0;
    document.getElementById('typing-input').value = "";
    updateTypingScreen();
    showScreen(typingScreen);
}

function updateTypingScreen() {
    if(typingIndex >= typingData.length) {
        alert("🎉 타자 연습 완료!");
        addExp(100);
        showScreen(categoryScreen);
        return;
    }
    const tgt = document.getElementById('typing-target');
    const prog = document.getElementById('typing-progress');
    if(tgt) tgt.textContent = typingData[typingIndex].main;
    if(prog) prog.textContent = `${typingIndex + 1} / ${typingData.length}`;
}

const typeInput = document.getElementById('typing-input');
if(typeInput) {
    typeInput.addEventListener('keyup', (e) => {
        if(e.key === 'Enter') {
            const val = e.target.value.toLowerCase().trim();
            const correct = typingData[typingIndex].sub.split(' ')[0].trim();
            
            if(val === correct || (val === "n" && correct === "n")) {
                playAudio(typingData[typingIndex].main);
                addExp(5);
                typingIndex++;
                e.target.value = "";
                e.target.style.borderColor = "#2ecc71";
                setTimeout(() => { e.target.style.borderColor = "#f39c12"; updateTypingScreen(); }, 200);
            } else {
                e.target.style.borderColor = "#e74c3c";
                e.target.value = "";
                setTimeout(() => { e.target.style.borderColor = "#f39c12"; }, 300);
            }
        }
    });
}

function clearDraw() {
    if(!drawCtx) return;
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
}

prevBtn.addEventListener('click', () => {
    currentIndex--;
    updateCard();
});

nextBtn.addEventListener('click', () => {
    currentIndex++;
    updateCard();
});

// Arrow key support
document.addEventListener('keydown', (e) => {
    if (studyScreen.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            currentIndex--;
            updateCard();
        } else if (e.key === 'ArrowRight' || e.key === ' ') {
            currentIndex++;
            updateCard();
        }
    }
});
