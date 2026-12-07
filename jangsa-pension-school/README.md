# 장사연금스쿨 랜딩페이지 v0.3

빌드 과정이 없는 정적 사이트임. 폴더를 그대로 Vercel에 올리면 배포됨.

## 1. 폴더 구조

```
jangsa-pension-school/
├─ index.html                     페이지 본문 (카피 수정은 여기서)
├─ vercel.json                    캐시·보안 헤더 설정
├─ README.md
└─ assets/
   ├─ css/style.css               디자인 (색상 변수는 파일 상단 :root)
   ├─ js/main.js                  인터랙션, 폼 연동 설정
   ├─ fonts/                      Pretendard, Archivo, 아이콘 폰트 (모두 직접 호스팅)
   └─ img/favicon.svg
```

## 2. Vercel 배포 방법

### 방법 A. 드래그 앤 드롭 (가장 간단함)

1. vercel.com 로그인 후 Add New > Project 선택
2. 압축을 푼 `jangsa-pension-school` 폴더를 업로드
3. Framework Preset은 `Other`, Build Command와 Output Directory는 비워 둠
4. Deploy 클릭

### 방법 B. CLI

```
npm i -g vercel
cd jangsa-pension-school
vercel          # 미리보기 배포
vercel --prod   # 운영 배포
```

### 방법 C. GitHub 연동 (수정 이력 관리가 필요할 때 권장)

1. 이 폴더를 GitHub 저장소로 올림
2. Vercel에서 Import Git Repository로 연결
3. 이후 main 브랜치에 커밋하면 자동으로 재배포됨

- 계정과 도메인은 클라이언트 명의로 생성함
- 도메인 연결: Vercel 프로젝트 > Settings > Domains에서 추가하고, 도메인 업체에 안내된 DNS 값을 입력함

## 3. 반영된 인터랙션

| 위치 | 동작 |
|---|---|
| 헤더 | 스크롤 시 하단 구분선 표시, 현재 보고 있는 섹션의 메뉴에 밑줄 표시 |
| 모바일 메뉴 | 햄버거 버튼으로 열고 닫기. Esc 키와 메뉴 클릭 시 닫힘 |
| 히어로 그래픽 | 통장 카드가 올라오고 1~3월 입금 내역이 차례로 찍힘. 3초 뒤 '4월 정산 예정'이 '입금'으로 바뀜. 보조 카드는 위아래로 천천히 움직임 |
| 성과 | 숫자 카운트업 (데이터 속성 `data-count`) |
| 전체 섹션 | 스크롤하면 요소가 아래에서 위로 나타남 |
| 카드 | 마우스를 올리면 파란 선과 함께 살짝 떠오름 |
| 강의 필터 | 업종 버튼으로 강의 카드 필터링. 준비 중인 업종만 남으면 안내 문구 표시 |
| 미래 섹션 | 카드가 나타날 때 상단 파란 선이 왼쪽부터 채워짐 |
| 후기 | 좌우 화살표 슬라이더. 모바일은 손가락으로 넘김, 키보드 방향키 지원 |
| 계획표 신청 폼 | 이메일 형식 검사, 전송 중·완료·오류 메시지 표시 |
| 모바일 하단 CTA | 히어로를 지나면 하단에 신청 버튼이 고정되고, 신청 폼 근처에서는 숨김 |

- 기기에서 '동작 줄이기'를 켠 사용자에게는 애니메이션을 끄고 바로 표시함
- 자바스크립트가 꺼진 환경에서도 모든 내용이 보임

## 4. 배포 전 교체할 항목

| 항목 | 위치 | 내용 |
|---|---|---|
| 이메일 수집 연결 | `assets/js/main.js` 상단 `PLANNER_FORM_ENDPOINT` | 수집 도구의 웹훅 URL 입력. 비어 있으면 화면상 완료 메시지만 나오고 실제 저장은 되지 않음 |
| 세미나 신청 링크 | `index.html` 강의 카드의 `href="#"` | 결제·신청 페이지 URL |
| 대괄호 표시 `[ ]` | `index.html` 전체 | 수치, 일시, 가격, 강사 정보, 후기, 사업자 정보 |
| 강사 사진 | `assets/img/` | 사진을 넣고 HTML 주석의 안내대로 교체 |
| OG 이미지 | `index.html` head | 1200x630 이미지 제작 후 주석 해제 |
| 약관·개인정보처리방침 | 푸터 링크 | 페이지 또는 외부 문서 URL 연결 |

- 성과 수치(10곳 등)는 클라이언트 확인 후 게시함
- 수익 사례를 추가할 때는 기간, 조건, 운영 형태를 함께 표기함
- 개인정보 수집 문구는 실제 수집 도구와 처리방침에 맞춰 법무 검토 후 확정함

## 5. 아이콘 추가

- 아이콘은 Google Material Symbols Outlined(굵기 300)를 사용함
- 용량을 줄이려고 현재 쓰는 20개 아이콘만 담은 파일(`MaterialSymbolsOutlined-subset.woff2`)을 직접 호스팅함
- 새 아이콘이 필요하면 `assets/css/style.css`의 아이콘 `@font-face`를 지우고, `index.html`의 head에 아래 한 줄을 넣으면 모든 아이콘을 쓸 수 있음

```
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0&display=block">
```

## 6. 색상 변경

`assets/css/style.css` 상단 `:root`에서 바꿈.

```
--blue: #0084FF;         도형, 큰 헤드라인 강조
--blue-strong: #006FE0;  버튼, 링크 (흰 글씨 가독성 기준 충족)
--orange: #F26430;       도형, 큰 헤드라인 강조
```
