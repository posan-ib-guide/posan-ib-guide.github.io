# IB DP 통합 가이드북 — 배포용 웹앱 패키지

설치 가능한 웹앱(PWA)입니다. 아래 파일 전부를 한 폴더에 둔 채로 올려야 합니다.

```
index.html                 앱 본체 (단일 파일)
manifest.webmanifest       앱 이름·아이콘·시작 화면 정의
sw.js                      오프라인 동작용 서비스 워커
icon-192.png
icon-512.png
icon-maskable-512.png      안드로이드 적응형 아이콘
apple-touch-icon.png       iOS 홈 화면 아이콘
favicon-32.png
```

모든 경로가 상대경로(`./`)라서 `example.com/`, `example.com/ib/` 어디에 올려도 그대로 동작합니다.

---

## 배포 방법 1 — Netlify Drop (가장 빠름, 계정 없이 시작 가능)

1. https://app.netlify.com/drop 접속
2. 이 폴더를 통째로 드래그해서 놓기
3. 몇 초 뒤 `https://무작위이름.netlify.app` 주소가 나옵니다
4. 주소를 바꾸려면 Site settings → Change site name

무료 계정으로 로그인하면 주소가 영구 보존됩니다. 로그인하지 않으면 일정 시간 뒤 사라질 수 있습니다.

## 배포 방법 2 — GitHub Pages

1. GitHub에서 새 저장소 생성 (예: `ib-dp-guide`), Public 선택
2. 이 폴더의 파일 전부를 업로드 (Add file → Upload files)
3. Settings → Pages → Source를 `Deploy from a branch`, 브랜치 `main` / 폴더 `/ (root)`로 설정
4. 1~2분 뒤 `https://<아이디>.github.io/ib-dp-guide/` 로 접속

무료 플랜에서는 Private 저장소로 만들어도 Pages 사이트 자체는 공개됩니다.

## 배포 방법 3 — Cloudflare Pages / Vercel

둘 다 폴더 업로드 방식을 지원하며 HTTPS가 자동 적용됩니다.

---

## 설치해서 쓰기

HTTPS 주소로 접속해야 설치 기능이 켜집니다.

- **안드로이드 (Chrome)** — 주소로 접속하면 헤더에 "⤓ 앱 설치" 버튼이 나타납니다. 또는 메뉴 → 앱 설치 / 홈 화면에 추가
- **iPhone·iPad (Safari)** — 공유 버튼 → 홈 화면에 추가. iOS는 자동 설치 버튼을 지원하지 않습니다
- **PC (Chrome·Edge)** — 주소창 오른쪽 설치 아이콘, 또는 헤더의 "⤓ 앱 설치" 버튼

설치하면 주소창 없이 전체화면으로 실행되고, 앱 아이콘을 길게 누르면 과목 조합·45점·인터뷰·용어집 바로가기가 나옵니다.

## 오프라인

한 번 열어 둔 뒤에는 인터넷 없이도 열립니다. 오프라인일 때는 상단에 안내 띠가 표시됩니다.

## 내용을 고친 뒤

`index.html`을 수정해 다시 올린 다음, `sw.js`의 `const CACHE = 'ib-dp-guide-v1'` 을 `v2`, `v3`처럼 올려 주세요. 그래야 이미 설치한 기기에서 옛 화면이 남지 않습니다.

---

## 공개 범위 주의

배포하면 **주소를 아는 사람은 누구나** 볼 수 있습니다. 로그인 보호 기능은 없습니다.

`index.html`에 `<meta name="robots" content="noindex, nofollow">` 를 넣어 두어 검색엔진에 노출되지 않도록 요청하지만, 이는 접근 차단이 아닙니다.

이 앱에는 선배·선생님 인터뷰가 성만 표기된 형태(김○○ 선배)로 들어 있습니다. 교내 공유를 넘어 완전 공개로 둘지는 한 번 더 판단해 주세요.
