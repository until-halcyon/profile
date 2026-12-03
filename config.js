/* ┌──────────────────── KABI · SETTINGS (config.js) ────────────────────┐
   바꿀 값은 전부 여기 있어요. GitHub에서 이 파일만 연필(✏️)로 수정하면 됩니다.
   ※ 따옴표 "" 와 쉼표 , 는 지우지 않게 조심! */
window.KABI_CONFIG = {
  /* ── 배치 방식 (그대로 두세요) ── */
  mountMode: "fullscreen",

  /* ── 크기 (px) ── */
  containerMaxWidth: 440,     // 메인 창 너비
  modalMaxWidth: 420,

  /* ── 입장 화면 ──
     별똥별이 떨어지는 첫 화면 → 클릭(터치)하면 BGM이 재생되며 메인으로 넘어감
     (브라우저 자동재생 제한 때문에 음악은 '클릭' 이후에만 재생할 수 있어요) */
  intro: true,
  introText: "auto",          // "auto" = PC는 click to enter / 모바일은 tap to enter, 또는 원하는 문구

  /* ── 커서 · 파비콘 ── */
  customCursor: true,         // 코발트 별빛 커서 (마우스 사용 환경에서만)
  cursorGlow: true,           // 커서를 따라다니는 은은한 빛
  selectionGlow: true,        // 글자를 드래그하면 선택 영역이 흐릿하게 번지는 블러 효과
  favicon: false,             // 탭 아이콘은 index.html 의 assets/favicon 파일로 지정돼 있어요

  /* ── 애니메이션 전체 on/off (OS의 '동작 줄이기' 설정은 자동 반영) ── */
  animations: true,
  glitch: true,               // 가끔 스치는 미세한 화면 밀림

  /* ── 메인 비주얼 ──
     mainVisualType : "graphic" | "image" | "gif" | "loop"
       graphic → 아래 fallbackGraphicMode 의 그래픽 (이미지 없이 작동)
       image   → mainImageUrl   (jpg/png/webp, 세로 4:5 권장)
                 ※ 사진을 바꾸려면 assets 폴더에 올리고 아래 경로만 바꾸면 돼요
       gif     → mainGifUrl
       loop    → mainLoopUrl    (짧은 mp4/webm, 무음 반복)
     URL이 비어 있거나 로드에 실패하면 자동으로 그래픽으로 대체됩니다.   */
  mainVisualType: "image",
  mainImageUrl: "assets/main.jpg",
  /* 콜라주 칸 3개 (위 오른쪽 · 아래 왼쪽 위 · 아래 왼쪽 아래) — 비우면 내장 이미지 */
  collage: ["assets/collage-c1-angel.jpg", "assets/collage-c2-cd.jpg", "assets/collage-c3-stars.jpg"],
  mainGifUrl: "",
  mainLoopUrl: "",
  dither: true,                        // 이미지를 CRT 도트(디더링)로 변환 — false면 원본 사진 그대로
  fallbackGraphicMode: "stream",       // 이미지가 없을 때 나오는 빛줄기 애니메이션
  visualOpacity: 1,                    // 0 ~ 1
  visualGlowStrength: 1,               // 0 ~ 1.6  (빛 번짐 세기)
  visualPosition: "50% 50%",           // 이미지 초점 (CSS object-position)
  visualScale: 1,                      // 1 = 원본, 1.1 = 10% 확대
  mediaOverlayEffects: true,           // 이미지 위에 노이즈·스캔라인·글리치 얹기

  /* ── 배경 이미지 (선택) ── */
  backgroundImageUrl: "",
  backgroundImageOpacity: 0.18,

  /* ── 테마 색상 ── */
  theme: {
    bg:       "#000000",
    navy:     "#03051A",
    midnight: "#0A1240",
    cobalt:   "#2340FF",
    electric: "#3D63FF",
    ice:      "#A9BEFF",
    white:    "#EEF2FF",
    muted:    "#6E7896",
    text:     "#C9D1E6"
  },

  /* ── BGM ──
     음악 파일(mp3 권장)을 assets 폴더에 올리고 url 에 "assets/파일이름.mp3" 입력
     (url이 비어 있으면 플레이어는 '대기' 상태로 표시) */
  audio: {
    url: "https://file.garden/amIq_MQeMk0LFMyY/The%20Chase%20(SONGUN%20Remix).mp3",
    title: "The Chase (SONGUN Remix)",
    artist: "Hearts2Hearts",
    volume: 0.20,                 // 0 ~ 1  (0.20 = 20)
    fadeInSeconds: 4,             // 처음 재생될 때 소리가 커지는 시간(초)
    loop: true,
    playOnFirstInteraction: true  // 방문자의 첫 클릭/터치 후 재생 시도
  },

  /* ── LINKS ── (url이 비어 있으면 '준비 중' 상태, 이동하지 않음) */
  links: [
    { label: "TWITTER", url: "" },
    { label: "PERSONA", url: "" },
    { label: "ARCHIVE", url: "" }
  ]
};
/* └──────────────────────────────────────────────────────────────────────┘ */
