# NINA KIM — 배포 인계 안내

2026-12-09 최신 수정본입니다. 기존 디자인과 폰트, 크기, 자간·행간을 유지해서 배포해주세요.

## 배포 방법
- 정적 HTML/CSS/JavaScript 사이트입니다. 빌드와 패키지 설치가 필요 없습니다.
- 배포 폴더(Publish directory)는 dist입니다. dist/index.html이 첫 화면입니다.
- 서버, 데이터베이스, API 키, 환경 변수는 필요 없습니다.
- dist 안의 모든 파일과 assets 폴더를 함께 업로드하세요.
- 경로는 해시(#) 방식이므로 별도의 SPA rewrite는 필요 없습니다.
- 로컬 미리보기 주소 127.0.0.1은 배포 주소가 아닙니다.
- 원하는 도메인: ninakim.com. 아직 구매·등록 가능 여부 확인 및 연결은 완료되지 않았습니다.

## 최신 반영 사항
- 공통 상단 Index, About 중복 제거 및 우측 가로 배치.
- Instagram: https://www.instagram.com/ng.graphc/
- 이메일: ng.graphc@gmail.com
- About: 영문 소개, 작품 사진, 3가지 강점, Selected Experience, My Practice, 연락 영역.
- About 상단: 이름·메일·Instagram·메뉴 유지, EN/KR 소개 숨김. 상단 여백 확대.
- 작품 상세: 큰 이미지 → 추가 이미지 → 설명 → Other Works.
- 작품별 해시 주소 연결 및 Other Works에서 현재 작품 제외.
- Index와 상세 캡션의 불필요한 검정 테두리 제거.

## 주요 주소
/#home
/#index
/#information
/#wish-auction-house
/#memorive
/#gayageum-ensemble
/#work-4 부터 /#work-12

## 공개 배포 전 확인할 내용
- Index 004–012는 원본에 있던 템플릿 이미지와 설명입니다. 사용자 실제 프로젝트로 교체할 대상이며 실제 실적으로 소개하지 마세요.
- 가야금 작품 첫 화면에 YouTube 영상 https://www.youtube.com/watch?v=LSgPDSGry_M 을 삽입했습니다. 영상 파일은 ZIP에 포함되지 않으며 재생에는 인터넷 연결 및 YouTube의 외부 재생 허용이 필요합니다.
- Wish Auction House와 Memorive 설명은 확인된 프로젝트 정보로 작성한 짧은 초안입니다.
- 원본 Monument Grotesk 폰트에는 Cargo 전용 사용 안내가 있었습니다. 독립 공개 배포에 적합한 라이선스를 확인하거나 사용자와 대체 폰트를 결정하세요. 임의로 폰트를 바꾸지 마세요.
- 디자인 변경 없이 배포하고, 첫 화면·Index·About·작품별 이동·이미지 확대·Other Works·모바일·메일 및 Instagram 링크를 확인하세요.

## 파일
- dist/index.html: 콘텐츠
- dist/site.js: 내비게이션, 작품 렌더링, 확대 보기, 화면 크기 계산
- dist/site.css: 공통 및 작품 스타일
- dist/about.css: About 스타일
- dist/original-design.css: 원본 타이포그래피 스타일
- dist/assets: 이미지와 폰트
- asset-sources.json: 원본 자료 출처

이 ZIP에는 로컬 작업 기록, 계정 인증 정보, Git 저장소 및 특정 호스팅 계정 설정이 포함되지 않습니다.
