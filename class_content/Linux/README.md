# Linux 학습 노트 · 2026.11.04

리눅스의 구조부터 패키지 관리, Apache, 웹과 네트워크, 암호화까지 차례로 복습한다.

## 빠른 시작

- [시험 직전 핵심 요약](09_%ED%95%B5%EC%8B%AC%EC%9A%94%EC%95%BD.md)
- [종합 확인 문제](10_%ED%99%95%EC%9D%B8%EB%AC%B8%EC%A0%9C.md)
- [웹 학습 페이지](index.html) — 브라우저 또는 GitHub Pages에서 열기

## 전체 목차

| 단원 | 학습 내용 | 원본 PDF |
|---|---|---|
| 01 | [리눅스 구조와 배포판](01_%EB%A6%AC%EB%88%85%EC%8A%A4_%EA%B5%AC%EC%A1%B0%EC%99%80_%EB%B0%B0%ED%8F%AC%ED%8C%90.md) | p. 2 |
| 02 | [패키지와 APT 명령](02_%ED%8C%A8%ED%82%A4%EC%A7%80%EC%99%80_APT.md) | p. 3 |
| 03 | [저장소 · PPA · Third-party](03_%EC%A0%80%EC%9E%A5%EC%86%8C%EC%99%80_PPA.md) | p. 4 |
| 04 | [웹의 구조와 브라우저 렌더링](04_%EC%9B%B9%EC%9D%98_%EA%B5%AC%EC%A1%B0%EC%99%80_%EB%A0%8C%EB%8D%94%EB%A7%81.md) | p. 5 |
| 05 | [Apache와 HTML 파일 실습](05_Apache%EC%99%80_HTML_%EC%8B%A4%EC%8A%B5.md) | p. 6 |
| 06 | [TCP · IP · HTTP](06_TCP_IP_HTTP.md) | p. 7 |
| 07 | [SSH · HTTPS · 대칭 키와 비대칭 키](07_SSH%EC%99%80_%EC%95%94%ED%98%B8%ED%99%94.md) | p. 8 |
| 08 | [apt_pkg 오류 · cat · systemctl](08_%EC%98%A4%EB%A5%98%EC%99%80_%EB%AA%85%EB%A0%B9%EC%96%B4_%EB%B3%B5%EC%8A%B5.md) | p. 9 |
| 09 | [시험 직전 핵심 요약](09_%ED%95%B5%EC%8B%AC%EC%9A%94%EC%95%BD.md) | p. 1–9 |
| 10 | [종합 확인 문제](10_%ED%99%95%EC%9D%B8%EB%AC%B8%EC%A0%9C.md) | p. 1–9 |

## 학습 순서

1. 단원별 개념과 비교표를 읽는다.
2. 실습 명령의 의미를 확인하고 Ubuntu에서 필요한 예제만 실행한다.
3. 단원별 3문제(총 24개)를 풀고 정답을 펼친다.
4. 핵심 요약 및 종합 문제 18개로 복습한다.

## 참고 및 주의사항

- 원문: 사용자 제공 11.04-Linux.pdf, p. 1–9.
- 원문이 안내한 참고 문서: [Ubuntu 패키지 관리](https://ubuntu.com/server/docs/package-management/), [Launchpad PPA](https://ubuntu.com/docs/launchpad/user/reference/packaging/ppas/ppa/), [WHATWG HTML](https://html.spec.whatwg.org/dev/semantics.html).
- 명령어는 원문 Ubuntu/WSL 환경을 기준으로 재구성했으며 실제 실행 검증은 하지 않았다. 설치·제거·덮어쓰기·시스템 설정 변경은 실습 환경에서 필요한 경우에만 진행한다.
- 확인 문제는 원문을 바탕으로 새로 작성했다. 원문 외의 주제를 별도 단원으로 추가하지 않았다.

## GitHub Pages

`Linux/2026-11-04/` 폴더를 기존 저장소에 추가한다. Pages가 이 경로를 포함하여 게시하면 해당 폴더의 `index.html`을 웹에서 열 수 있다. HTML은 외부 라이브러리 없이 동작하며 Markdown과 별도 파일이므로 문서 수정 시 HTML도 함께 갱신해야 한다.
