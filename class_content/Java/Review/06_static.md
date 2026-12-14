# 06. static과 인스턴스 멤버

[← 전체 목차](README.md) · [이전 단원](05_생성자.md) · [다음 단원](07_String.md)

> 원본: 9.11 Java_Constructor_static.pdf, p.3; 9.10 Java_method.pdf, p.3

## 1. static의 의미

`static` 멤버는 특정 객체가 아니라 클래스에 속한다. 객체를 여러 개 생성해도 같은 클래스의 static 필드를 공유한다. 프로그램 실행 시작과 동시에 모든 클래스의 static이 무조건 준비되는 것은 아니다. 원문은 클래스가 JVM에 로딩·초기화될 때 준비된다고 설명한다.

| 구분 | 인스턴스 멤버 | static 멤버 |
|---|---|---|
| 소속 | 객체 | 클래스 |
| 필드의 저장 | 객체마다 별도 | 클래스 기준으로 공유 |
| 일반적인 접근 | `객체명.멤버` | `클래스명.멤버` |
| 메소드 호출에 객체 필요? | 필요 | 필요 없음 |

메소드 코드 자체가 객체마다 복제된다는 뜻은 아니다(보충).

## 2. static 변수 예제

```java
class Counter {
    static int count = 0;

    Counter() {
        count++;
    }
}
```

```java
Counter a = new Counter();
Counter b = new Counter();
System.out.println(Counter.count); // 2
```

```text
Counter 클래스: count = 2
      ↑           ↑
  a 객체       b 객체
```

생성자가 실행될 때마다 같은 count 필드가 증가한다.

## 3. static 메소드 예제

```java
class Calculator {
    public static int add(int a, int b) {
        return a + b;
    }
}
```

```java
int result = Calculator.add(10, 20);
System.out.println(result); // 30
```

`new Calculator()`를 하지 않아도 static 메소드를 호출할 수 있다.

## 4. static 영역에서 주의할 점

원문의 this 비교표에 따르면 static 문맥에는 특정 현재 객체가 없으므로 `this`를 사용할 수 없다. 보충 예제:

```java
class Example {
    int number = 10;
    static int shared = 20;

    static void print() {
        System.out.println(shared);
        // System.out.println(number); // 객체 없이 접근 불가
        // System.out.println(this.number); // 컴파일 오류
        Example e = new Example();
        System.out.println(e.number); // 객체를 통해 접근 가능
    }
}
```

## 시험 포인트

- static 변수는 모든 인스턴스가 공유한다.
- static 메소드 호출은 `클래스명.메소드()`가 권장된다.
- static 영역에서 인스턴스 멤버에 접근하려면 대상 객체가 필요하다.

---

## 확인 문제

### Q1. Counter 객체를 3개 생성하면 count는?

<details>
<summary>정답 및 해설 보기</summary>

3. 같은 static 필드가 생성자 호출마다 증가한다.

</details>

### Q2. static 메소드를 호출할 때 new가 필수인가?

<details>
<summary>정답 및 해설 보기</summary>

아니다. 클래스명으로 호출 가능하다.

</details>

### Q3. static 메소드에서 this를 사용할 수 있는가?

<details>
<summary>정답 및 해설 보기</summary>

불가능하다. 현재 객체가 정해져 있지 않다.

</details>

### Q4. 일반 인스턴스 필드는 객체마다 공유되는가?

<details>
<summary>정답 및 해설 보기</summary>

아니다. 객체별로 별도의 값을 갖는다.

</details>

---

[← 전체 목차](README.md) · [이전 단원](05_생성자.md) · [다음 단원](07_String.md)
