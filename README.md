# Lucy Park Portfolio

풀스택 개발자 Lucy Park(박지선)의 포트폴리오입니다.
Mac OS X 데스크톱처럼 창을 열고, 옮기고, 닫으면서 프로젝트와 경력을 둘러볼 수 있습니다.

![Lucy Park Portfolio](public/og-image.png)

## 주요 기능

- **데스크톱 UI**: 메뉴바, 데스크톱 아이콘, Dock, 창(열기/닫기/앞으로 가져오기/드래그)
- **프로젝트 23개**: 팀 / 개인 / Shopify 작업과 회사별 필터, 검색, 아이콘·목록 보기, 상세 창
- **소개 · 경력 · 기술 스택**: 근무 기간과 총 경력은 날짜로 자동 계산
- **한국어 / English**: 메뉴바의 KO / EN 으로 전환, 선택한 언어는 브라우저에 저장
- **반응형**
  - 모바일(~767px): 창이 화면을 채우는 레이아웃
  - 태블릿·노트북(768~1440px): 창이 오른쪽 아이콘 줄을 가리지 않게 위치와 너비를 조정
  - 큰 화면(1600px~): UI 를 최대 1.5배까지 키우고 창 배치를 화면 가운데로
- **접근성**: 키보드 조작(Tab, Enter), `aria-*` 레이블, 동작 줄이기 설정 시 애니메이션 끔

## 기술 스택

| 분류 | 사용 |
| --- | --- |
| 프레임워크 | React 19, TypeScript 6, Vite 8 |
| 애니메이션 | framer-motion (LazyMotion) |
| 다국어 | i18next, react-i18next, i18next-browser-languagedetector |
| 스타일 | CSS (디자인 토큰: `src/index.css`) |
| 테스트 | Node.js 내장 테스트 러너 (`node:test`) |

## 시작하기

Node.js 22 이상이 필요합니다.

```bash
npm install
npm run dev          # 개발 서버
npm run build        # 타입 체크 + 프로덕션 빌드 (dist/)
npm run preview      # 빌드 결과 미리보기
npm run lint         # ESLint
npm run type-check   # TypeScript 타입 체크
npm test             # 단위 테스트 (tests/)
```

## 폴더 구조

```
src/
├── components/        # Menubar, Window, Dock, DesktopIcon, Sidebar …
│   └── windows/       # 프로젝트 · 소개 · 경력 · 기술 스택 · 프로젝트 상세 창
├── hooks/             # useWindowManager(창 상태), useViewport, useMediaQuery, useClock …
├── i18n/              # i18next 설정과 번역 키 타입
├── locales/           # ko.json, en.json (같은 키 구조)
├── lib/
│   ├── constants.ts   # 프로젝트 · 회사 · 기술 스택 · 연락처 데이터
│   └── motion.ts      # framer-motion variants
├── utils/             # 근무 기간 계산, 화면 크기별 창 배치, 프로젝트 필터
├── styles/            # reset.css, desktop.css
└── assets/            # 로고, 배경화면, 폰트(Pretendard)
public/                # 파비콘, 미리보기 이미지(og-image.png), 이력서(resume.pdf)
tests/                 # 근무 기간 · 창 배치 계산 테스트
```

## 내용 수정하기

- **프로젝트 추가/수정**: `src/lib/constants.ts` 의 `PROJECTS` 에 분류·기술·링크를, `src/locales/ko.json`·`en.json` 의 `projects.<id>` 에 이름·설명을 넣습니다.
- **경력**: `COMPANIES` 의 시작/종료 월만 바꾸면 근무 기간이 다시 계산됩니다. 재직 중이면 `to` 를 비워 둡니다.
- **연락처 · 이력서**: `CONTACT` 와 `public/resume.pdf`.

## 배포 전 확인

- `index.html` 의 `og:image` 를 배포 도메인 기준 절대 주소(`https://도메인/og-image.png`)로 바꿔야 링크 공유 미리보기가 확실히 표시됩니다.
