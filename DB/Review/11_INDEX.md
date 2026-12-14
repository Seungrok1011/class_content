# 제약조건 (Constraints)

[← 전체 목차](README.md) · [이전 단원](09_DDL.md) · [다음 단원](11_INDEX.md)

> 출처: DB 명령어 정리.pdf, p. 15–17. Oracle SQL 기준. 예제는 학습용으로 추가했다.

## 1. 개념과 종류
잘못된 데이터 입력과 참조 관계 훼손을 방지하는 무결성 규칙이다.
| 제약조건 | 의미 | NULL |
|---|---|---|
| NOT NULL | 필수 입력 | 불허 |
| UNIQUE | 중복 방지 | 허용(단일 열 기준) |
| PRIMARY KEY | 행 고유 식별, 테이블당 하나 | 불허 |
| FOREIGN KEY | 부모 PK 또는 UNIQUE 참조 | 별도 NOT NULL 없으면 허용 |
| CHECK | 조건 충족 여부 검사 | 조건이 UNKNOWN이면 허용될 수 있음 |

기본키는 여러 열을 묶어 구성할 수 있다. 이름을 생략하면 Oracle이 SYS_Cn 형식의 이름 등을 생성한다. NOT NULL은 열 레벨에서만 선언한다. 복합키는 테이블 레벨로 선언한다.

## 2. 생성 예시
```sql
CREATE TABLE study_member (
    member_id NUMBER PRIMARY KEY,
    email VARCHAR2(100) UNIQUE,
    name VARCHAR2(40) NOT NULL,
    point NUMBER DEFAULT 0 CHECK (point >= 0)
);
CREATE TABLE study_order (
    order_id NUMBER,
    member_id NUMBER,
    CONSTRAINT study_order_pk PRIMARY KEY (order_id),
    CONSTRAINT study_order_fk FOREIGN KEY (member_id)
        REFERENCES study_member(member_id) ON DELETE CASCADE
);
```
- FOREIGN KEY: 부모에 존재하는 값 또는 NULL을 허용한다(다른 제약조건이 없다면).
- `ON DELETE CASCADE`: 부모 행 삭제 시 자식 행도 삭제.
- `ON DELETE SET NULL`: 부모 행 삭제 시 자식 외래키를 NULL로 변경.
- PK/UNIQUE는 보통 인덱스를 이용해 강제된다. 이미 사용 가능한 인덱스가 있으면 재사용할 수 있다.

## 3. 추가·삭제·비활성화·활성화
```sql
ALTER TABLE study_member ADD CONSTRAINT study_point_ck CHECK (point >= 0);
ALTER TABLE study_member MODIFY (name NOT NULL);
ALTER TABLE study_member DISABLE CONSTRAINT study_point_ck;
ALTER TABLE study_member ENABLE CONSTRAINT study_point_ck;
ALTER TABLE study_member DROP CONSTRAINT study_point_ck;
SELECT constraint_name, constraint_type, status
FROM user_constraints WHERE table_name = 'STUDY_MEMBER';
```
참조 중인 기본키 제약조건 삭제 시 `ALTER TABLE study_member DROP PRIMARY KEY CASCADE`를 사용할 수 있으나 연결 제약조건도 제거되므로 주의한다. 비활성화된 조건을 다시 켤 때 기존 데이터가 위반하면 실패할 수 있다.

## 확인 문제

### Q01. UNIQUE와 PRIMARY KEY의 NULL 허용 차이는?

<details>
<summary>정답 확인하기</summary>

UNIQUE는 단일 열에서 NULL 허용, PK는 NULL 불허.

</details>

### Q02. NOT NULL을 기존 열에 추가할 때 사용하는 절은?

<details>
<summary>정답 확인하기</summary>

ALTER TABLE ... MODIFY

</details>

### Q03. 부모를 삭제할 때 자식 행까지 자동 삭제하는 옵션은?

<details>
<summary>정답 확인하기</summary>

ON DELETE CASCADE

</details>

---

[← 이전 단원](09_DDL.md) · [전체 목차](README.md) · [다음 단원 →](11_INDEX.md)
