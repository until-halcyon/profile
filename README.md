# KABI · dream profile

GitHub Pages용 개인 프로필 사이트입니다. 빌드 과정 없이 파일을 올리기만 하면 작동합니다.

## 파일 구성

| 파일 | 내용 | 수정 |
|---|---|---|
| `config.js` | 음원·링크·이미지 등 모든 설정 | ✏️ 여기만 고치면 됩니다 |
| `index.html` | 본문(INFO / ABOUT / CAUTION / NG 내용) | 소개글 바꿀 때만 |
| `kabi.css` | 디자인 | 건드리지 않아도 됨 |
| `kabi.js` | 기능 | 건드리지 않아도 됨 |
| `assets/` | 메인 이미지, 파비콘, 공유용 이미지 | 사진·음악 파일을 여기에 |

## 올리는 방법

1. GitHub에서 새 저장소를 만들거나 기존 저장소에 폴더를 하나 만듭니다.
2. 이 폴더 안의 파일을 **폴더 구조 그대로** 업로드합니다 (`assets` 폴더 포함).
3. 저장소 **Settings → Pages**에서 Branch를 `main`, 폴더를 `/ (root)`로 지정하고 저장합니다.
4. 1~2분 뒤 `https://아이디.github.io/저장소이름/` 에서 확인합니다.

## 자주 바꿀 것

- **BGM**: mp3 파일을 `assets`에 올리고 `config.js`의 `audio.url`에 `"assets/파일이름.mp3"` 입력, 제목·아티스트도 함께 입력
- **링크**: `config.js`의 `links`에 주소 입력 (비어 있으면 '준비 중' 상태)
- **메인 이미지**: `assets`에 새 사진을 올리고 `mainImageUrl` 경로 변경 (세로 4:5 비율 권장)
- **트위터 공유 미리보기**: `index.html`의 `og:image` 값을 전체 주소로 바꿔야 트위터에 이미지가 뜹니다
  예) `https://아이디.github.io/저장소이름/assets/og.jpg`

수정 후 저장(Commit)하면 1~2분 뒤 사이트에 반영됩니다. 바로 안 바뀌면 새로고침(캐시 비우기)을 해 보세요.
