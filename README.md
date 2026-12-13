# 이진명 | AI & Backend Developer

[포트폴리오 바로가기](https://jinmyeong01.github.io/)

## 프로젝트

- [다시찾음](https://jinmyeong01.github.io/dasi-find.html) — 분실물 사진과 설명을 이용한 습득물 검색
- [가상의방](https://jinmyeong01.github.io/room-ar.html) — 사진으로 생성한 3D 가구 배치와 AR 미리보기
- [부우버드](https://jinmyeong01.github.io/boo-birds.html) — 한국외대 캠퍼스를 배경으로 만든 2D 물리 퍼즐 게임
- [나선환 프로젝트](https://jinmyeong01.github.io/rasengan.html) — 손의 방향을 추적하는 컴퓨터 비전 개인 학습 프로젝트

## 구조와 실행

별도 빌드 없이 `index.html`을 열거나 이 폴더에서 `python3 -m http.server 8000`을 실행하고 [로컬 미리보기](http://localhost:8000/)를 엽니다.

- `index.html`에 소개 문구, 프로젝트 내용과 링크가 있습니다. 프로젝트마다 별도 HTML 파일에 상세 설명과 이미지를 담았습니다.
- `style.css`와 `case.css`에서 화면 크기별 배치와 밝은 테마, 어두운 테마의 색을 관리합니다.
- `main.js`에서 프로젝트 필터, 이미지 확대와 이동, 화면 테마, 이메일 복사를 처리합니다.
- `assets/`에 이미지와 글꼴을 둡니다. 웹 글꼴은 Pretendard의 일부 글자를 담은 PortfolioSans입니다. 추가한 글자가 없으면 시스템 글꼴로 표시됩니다. [글꼴 라이선스](assets/OFL.txt)
- `_config.yml`은 GitHub Pages가 이전 블로그 테마를 공개하지 않도록 설정합니다.

프로젝트 이미지는 [다시찾음 팀의 서비스 화면](https://nuj1min.github.io/projects/dasi-find.html), [가상의방](https://github.com/Jinmyeong01/Room-AR) 시연, [부우버드](https://github.com/Jinmyeong01/BooBirds_17) 그래픽, [나선환 개발 기록](https://jinlight-tech.tistory.com/26)을 바탕으로 구성했습니다.
