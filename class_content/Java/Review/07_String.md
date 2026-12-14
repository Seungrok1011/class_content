# 07. String과 문자열 비교

[← 전체 목차](README.md) · [이전 단원](06_static.md) · [다음 단원](08_this와_생성자_위임.md)

> 원본: 9.18 Java_String_this.pdf, p.1–3, 6

## 1. String은 참조 자료형

String은 기본 자료형이 아니라 클래스다. 변수에는 String 객체를 가리키는 참조값이 저장된다.

```java
String a = "ABC";             // 문자열 리터럴
String b = "ABC";
String c = new String("ABC"); // 명시적 객체 생성
```

같은 문자열 리터럴은 String Pool의 동일 객체를 재사용한다. `new String(...)`은 별도 객체를 생성한다. 리터럴은 `new String(...)`의 단순한 축약형이 아니다.

```text
 a ─┐
    ├──→ String Pool의 "ABC"
 b ─┘
 c ────→ 별도의 String 객체 "ABC"
```

## 2. ==와 equals()

```java
System.out.println(a == b);       // true
System.out.println(a == c);       // false
System.out.println(a.equals(c)); // true
```

| 비교 | String에서의 의미 |
|---|---|
| `==` | 동일 객체를 참조하는가 |
| `equals()` | 문자열 내용이 같은가 |

리터럴끼리 `==`가 true가 되더라도 문자열 내용 비교에는 `equals()`를 사용한다.

### null 안전 비교

```java
String str = null;
System.out.println("ABC".equals(str)); // false
// str.equals("ABC"); // NullPointerException
```

## 3. 불변성(Immutable)

한 번 생성된 String 객체 내부의 문자열은 바뀌지 않는다. 문자열 연결 결과를 변수에 대입하면 그 변수가 새로운 결과 문자열을 참조하게 된다.

```java
String str = "ABC";
str = str + "D"; // ABCD
str = str + "E"; // ABCDE
```

기존 문자열을 직접 수정하는 것이 아니다. 더 이상 참조되지 않는 객체는 가비지 컬렉션(GC)의 대상이 될 수 있다. 반복 연결에 따른 임시 객체 및 복사 비용을 곧바로 메모리 릭이라고 부르면 부정확하다.

## 4. StringBuilder / StringBuffer

| 클래스 | 가변성 | 동기화 | 적합한 상황 |
|---|---|---|---|
| String | 불변 | 해당 없음 | 읽기 위주, 변경이 적을 때 |
| StringBuilder | 가변 | 없음 | 단일 스레드 반복 문자열 연결 |
| StringBuffer | 가변 | 메소드 동기화 지원 | 동일 가변 객체를 여러 스레드가 공유할 때 고려 |

```java
StringBuilder sb = new StringBuilder("ABC");
sb.append("D");
sb.append("E");
String result = sb.toString();
System.out.println(result); // ABCDE
```

간단한 한두 번의 `+` 연결까지 무조건 StringBuilder로 바꿀 필요는 없다. 컴파일러 최적화가 적용될 수 있다.

## 시험 포인트

- 문자열 내용 비교는 `equals()`.
- String은 불변, Builder와 Buffer는 가변.
- 문자열 임시 객체 증가와 메모리 릭은 같은 개념이 아니다.

---

## 확인 문제

### Q1. `new String("A")`로 각각 생성한 두 객체를 `==`로 비교하면?

<details>
<summary>정답 및 해설 보기</summary>

false. 별개의 객체다.

</details>

### Q2. 위 두 객체를 equals()로 비교하면?

<details>
<summary>정답 및 해설 보기</summary>

true. 문자열 내용이 같다.

</details>

### Q3. String 변수에 `str + "D"`를 대입하면 기존 객체 내부가 수정되는가?

<details>
<summary>정답 및 해설 보기</summary>

아니다. 결과 문자열을 참조하게 된다.

</details>

### Q4. 단일 스레드에서 문자열을 반복 연결할 때 적절한 클래스는?

<details>
<summary>정답 및 해설 보기</summary>

StringBuilder.

</details>

---

[← 전체 목차](README.md) · [이전 단원](06_static.md) · [다음 단원](08_this와_생성자_위임.md)
