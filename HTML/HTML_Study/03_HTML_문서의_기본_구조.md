# 03. HTML 문서의 기본 구조

## 1. 문서의 뼈대
```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>소개</title>
</head>
<body>
    <h1>안녕하세요</h1>
    <p>나의 홈페이지입니다.</p>
</body>
</html>
```
| 구성 | 의미 |
|---|---|
| `<!DOCTYPE html>` | 표준 모드로 HTML 문서를 처리하도록 하는 문서 유형 선언 |
| `html` | 문서의 최상위 요소 |
| `head` | 문서의 메타데이터 및 리소스 설정 |
| `body` | 문서의 콘텐츠 |

DOCTYPE은 HTML 요소가 아니다. `lang="ko"`는 문서의 기본 언어가 한국어임을 알리며 자동 번역을 수행하지 않는다. 스크린 리더, 번역 도구, 검색 엔진 등이 언어 정보를 활용할 수 있다.

## 2. head와 body의 차이
`title`은 브라우저 탭의 제목, `h1`은 문서 본문의 주요 제목이다. CSS 파일 연결은 보통 head에, 화면에 표시할 내용은 body에 작성한다.

```html
<head>
    <title>SR Studio</title>
    <link rel="stylesheet" href="style.css">
</head>
```

**핵심 정의:** HTML 문서는 문서 유형 선언과 최상위 html 요소, 문서 정보인 head, 콘텐츠인 body로 구성된다.

## 확인 문제

### Q1. 브라우저 탭의 제목을 설정하는 요소는?

- A. h1
- B. title
- C. header

<details>
<summary>정답 및 해설</summary>

B. title은 head 안에 작성한다.

</details>

### Q2. lang="ja"로 변경하면 한국어 콘텐츠가 자동으로 일본어로 번역된다.

- A. O (맞다)
- B. X (틀리다)

<details>
<summary>정답 및 해설</summary>

B. lang은 언어를 명시할 뿐 번역하지 않는다.

</details>

### Q3. DOCTYPE의 주요 목적은?

- A. 본문 제목 설정
- B. 이미지 크기 설정
- C. 브라우저의 표준 모드 처리

<details>
<summary>정답 및 해설</summary>

C. HTML 문서를 표준 모드로 처리하도록 한다.

</details>
