# 현재 미리보기 그대로 배포 — r3

이 압축파일의 dist/가 현재 미리보기 원본입니다. 이전 ZIP이나 저장소 파일로 재생성하지 마세요.
GitHub 저장소 nahyunkom/nina-kim-site의 dist/를 이 dist/로 갱신하세요.
기존 .github/workflows 배포 설정은 유지하세요. 빌드와 의존성 설치는 필요 없습니다.

필수: dist/assets/MonumentGrotesk.woff2를 반드시 포함하세요.
기존 저장소 .gitignore에 *.woff2가 있으므로 폰트가 빠질 수 있습니다.
git add -f dist/assets/MonumentGrotesk.woff2 로 명시적으로 추가하거나 해당 파일 예외 규칙을 설정하세요.

포함된 최신 변경:
- NINA와 KIM 사이 넓은 간격
- 실제 Monument Grotesk 웹폰트
- 흰색 작품 상세 전체 배경
- 가야금 YouTube 영상
- 고정 높이 스틸컷 갤러리, 썸네일과 이전/다음 버튼
- 가로 Other Works
- About 소개·역량·경험·연락 영역과 수정된 상단 여백
- 중복 Index/About 제거, Instagram @ng.graphc

HTML에 지정된 CSS/JS 버전 문자열과 모든 상대경로를 유지하세요.
배포 후 GitHub Actions 성공 및 웹폰트 파일이 HTTP 200으로 제공되는지 확인하세요.
Index 004–012는 아직 기존 템플릿 항목입니다. 이 배포 과정에서 임의로 콘텐츠를 변경하지 마세요.
폰트의 독립 공개 사용 라이선스 확인 사항은 기존 인계 안내와 같습니다.
