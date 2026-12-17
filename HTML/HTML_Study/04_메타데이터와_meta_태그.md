# 04. 메타데이터와 meta 태그

## 1. 메타데이터란?
메타데이터(metadata)는 문서 자체를 설명하는 데이터이다. 문자 인코딩, 작성자, 문서 설명, 모바일 표시 설정 등을 head 내부에 작성한다.
```html
<head>
    <meta charset="UTF-8">
    <meta name="author" content="백승록">
    <meta name="description" content="자기소개 사이트">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>introduce</title>
</head>
```
## 2. charset과 UTF-8
`charset`은 문자를 바이트로 표현하고 읽는 인코딩 방식을 지정한다. UTF-8은 한국어, 일본어, 영어 등 다양한 문자를 표현할 수 있다. 파일 자체도 UTF-8로 저장해야 한다. charset 선언은 문서 앞부분에 작성한다.

## 3. name과 content
`name`은 메타데이터의 종류, `content`는 그 값이다. `author`는 작성자, `description`은 문서의 설명이다.

## 4. viewport와 SEO
`width=device-width`는 레이아웃 뷰포트 너비를 기기 너비에 맞추고, `initial-scale=1.0`은 초기 확대 비율을 지정한다. 이것만으로 반응형 디자인이 완성되지는 않는다.
SEO(Search Engine Optimization)는 검색 엔진이 문서를 이해하고 찾기 쉽게 개선하는 작업이다. 명확한 제목, 콘텐츠, 설명, 시맨틱 구조가 도움이 되지만 검색 순위를 보장하지 않는다. 검색 엔진이 description을 검색 결과 설명에 활용할 수도 있다.

**핵심 정의:** 메타데이터는 웹 문서의 정보와 해석 환경을 설명하는 데이터이다.

## 확인 문제

### Q1. 문자 인코딩 방식을 설정하는 속성은?

- A. charset
- B. name
- C. href

<details>
<summary>정답 및 해설</summary>

A. charset="UTF-8"로 지정한다.

</details>

### Q2. viewport만 작성하면 모든 반응형 디자인이 완성된다.

- A. O (맞다)
- B. X (틀리다)

<details>
<summary>정답 및 해설</summary>

B. CSS 레이아웃과 반응형 스타일도 필요하다.

</details>

### Q3. 문서의 설명을 지정하는 메타데이터는?

- A. author
- B. description
- C. viewport

<details>
<summary>정답 및 해설</summary>

B. description은 문서의 요약 설명이다.

</details>
