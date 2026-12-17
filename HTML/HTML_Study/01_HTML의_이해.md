# 01. HTML의 이해

## 1. HTML이란?
HTML(HyperText Markup Language)은 웹페이지 콘텐츠의 의미와 구조를 표현하는 마크업 언어이다. HyperText는 링크로 연결되는 문서를, Markup은 태그를 이용해 문서의 내용을 구분하는 것을 뜻한다.

HTML은 조건문이나 반복문으로 동작을 구현하는 일반적인 프로그래밍 언어와 구별된다. 브라우저는 HTML을 파싱하여 DOM(문서 객체 모델)을 만들고 화면에 표시한다.

| 기술 | 역할 | 예시 |
|---|---|---|
| HTML | 구조와 의미 | 제목, 문단, 링크 |
| CSS | 디자인과 배치 | 글자색, 크기, 여백 |
| JavaScript | 동작과 상호작용 | 버튼 클릭, 퀴즈 채점 |

## 2. 첫 HTML 문서
```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>나의 첫 웹페이지</title>
</head>
<body>
    <h1>안녕하세요!</h1>
    <p>HTML을 공부하고 있습니다.</p>
</body>
</html>
```
`index.html`로 저장한 뒤 브라우저에서 열거나 VS Code의 Live Server를 사용한다. 저장 후 새로고침하면 변경된 내용이 반영된다. HTML 파일 자체를 실행하는 것이 아니라 브라우저가 읽고 해석하는 것이다.

**핵심 정의:** HTML은 웹 문서의 구조와 의미를 표현하는 마크업 언어이다.

## 확인 문제

### Q1. HTML의 주된 역할은?

- A. 콘텐츠의 구조와 의미
- B. 색상과 배치
- C. 서버의 운영체제

<details>
<summary>정답 및 해설</summary>

A. HTML은 구조와 의미를 표현한다.

</details>

### Q2. HTML을 읽고 화면에 표시하는 것은 브라우저이다.

- A. O (맞다)
- B. X (틀리다)

<details>
<summary>정답 및 해설</summary>

A. 브라우저는 HTML을 해석하고 화면을 렌더링한다.

</details>

### Q3. 버튼 클릭 후 퀴즈를 채점하는 동작을 주로 담당하는 기술은?

- A. HTML
- B. JavaScript
- C. CSS

<details>
<summary>정답 및 해설</summary>

B. JavaScript는 상호작용을 구현한다.

</details>
