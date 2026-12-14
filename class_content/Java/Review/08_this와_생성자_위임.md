# 08. this와 this()

[← 전체 목차](README.md) · [이전 단원](07_String.md) · [핵심 요약](09_핵심요약.md)

> 원본: 9.18 Java_String_this.pdf, p.3–6; 9.11 Java_Constructor_static.pdf, p.4

## 1. this — 현재 객체 자신

괄호 없는 `this`는 현재 인스턴스 자신을 가리키는 참조다. 멤버 변수와 매개변수 이름이 같을 때 구분하는 용도로 자주 사용한다.

```java
class Student {
    String name;

    Student(String name) {
        this.name = name;
    }

    void printName() {
        System.out.println(this.name);
    }

    Student getThis() {
        return this;
    }
}
```

`this.name = name;`에서 왼쪽은 현재 객체의 필드, 오른쪽은 매개변수다. `return this;`는 현재 객체의 참조를 반환한다.

## 2. this(...) — 같은 클래스의 다른 생성자 호출

생성자마다 동일한 초기화 코드를 반복하면 수정 지점이 늘어난다. `this(...)`를 이용해 초기화 코드를 한 생성자에 모을 수 있다.

```java
class Student {
    String name;
    int age;
    String major;

    Student() {
        this("이름 없음", 20, "미정");
    }

    Student(String name) {
        this(name, 20, "미정");
    }

    Student(String name, int age) {
        this(name, age, "미정");
    }

    Student(String name, int age, String major) {
        this.name = name;
        this.age = age;
        this.major = major;
    }
}
```

```java
Student s = new Student("학생");
System.out.println(s.name + " / " + s.age + " / " + s.major);
// 학생 / 20 / 미정
```

```text
Student("학생")
    └─ this("학생", 20, "미정")
        └─ Student(String, int, String)
            └─ 필드 초기화
```

새 객체를 하나 더 만드는 것이 아니라 현재 생성 중인 객체의 초기화를 다른 생성자에 위임한다.

## 3. this() 사용 규칙

이 자료는 원문 수업 문법과 Java 17 기준으로 정리한다.

| 규칙 | 설명 |
|---|---|
| 생성자 내부에서만 사용 | 일반 메소드에서 호출 불가 |
| 첫 문장 | Java 17에서는 앞에 실행문을 놓을 수 없음 |
| 한 생성자에서 한 번 | 하나의 명시적 생성자 호출만 허용 |
| 순환 호출 금지 | A → B → A처럼 되돌아오는 위임은 오류 |
| super()와 직접 동시 사용 불가 | 한 생성자에서 두 가지 명시적 호출을 동시에 둘 수 없음 |

```java
// Java 17에서 잘못된 생성자 예시
Student() {
    System.out.println("start");
    this("학생"); // 컴파일 오류
}
```

**범위 주의:** 위 첫 문장 규칙은 Java 17 수업 기준으로 적용한다. 다른 Java 버전의 생성자 문법은 이 자료의 범위에서 다루지 않는다.

## 4. this와 this() 비교

| 구분 | `this` | `this(...)` |
|---|---|---|
| 의미 | 현재 객체 참조 | 같은 클래스의 다른 생성자 호출 |
| 사용 형태 | `this.name`, `return this` | `this(name, 20);` |
| 위치 | 인스턴스 메소드·생성자 | 생성자 내부 |
| 주요 목적 | 멤버 접근·이름 충돌 해결 | 생성자 중복 제거 |
| static 영역 | 사용 불가 | 사용 불가 |

## 시험 포인트

`this(10)`은 현재 객체를 10으로 변경하는 것이 아니다. 파라미터가 `int`인 같은 클래스의 적절한 생성자를 호출한다.

---

## 확인 문제

### Q1. `this.name = name;`에서 왼쪽 name의 의미는?

<details>
<summary>정답 및 해설 보기</summary>

현재 객체의 멤버 변수다.

</details>

### Q2. `this("학생", 20)`의 역할은?

<details>
<summary>정답 및 해설 보기</summary>

같은 클래스의 적절한 생성자에 초기화를 위임한다.

</details>

### Q3. Java 17에서 this() 앞에 출력문을 둘 수 있는가?

<details>
<summary>정답 및 해설 보기</summary>

없다. 명시적 생성자 호출은 첫 문장이어야 한다.

</details>

### Q4. this()가 다른 생성자를 호출하면 객체가 하나 더 생성되는가?

<details>
<summary>정답 및 해설 보기</summary>

아니다. 동일 객체의 초기화가 이어진다.

</details>

---

[← 전체 목차](README.md) · [이전 단원](07_String.md) · [핵심 요약](09_핵심요약.md)
