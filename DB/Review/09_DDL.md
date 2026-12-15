# DDL — CREATE · ALTER · TRUNCATE · DROP

[← 전체 목차](README.md) · [이전 단원](08_트랜잭션.md) · [다음 단원](10_제약조건.md)

> 출처: DB 명령어 정리.pdf, p. 12–14. Oracle SQL 기준. 예제는 학습용으로 추가했다.

## 1. CREATE TABLE
```sql
CREATE TABLE study_dept (
    deptno NUMBER(4) PRIMARY KEY,
    dname  VARCHAR2(40) NOT NULL
);
CREATE TABLE study_emp (
    empno  NUMBER(6) PRIMARY KEY,
    ename  VARCHAR2(40) NOT NULL,
    sal    NUMBER(10,2) DEFAULT 0,
    deptno NUMBER(4) REFERENCES study_dept(deptno)
);
```
- CREATE TABLE 권한 및 테이블스페이스 저장 영역·할당량이 필요하다.
- 일반적인 따옴표 없는 객체 이름은 문자로 시작하고 영문자, 숫자, `_`, `$`, `#` 등을 사용하며 예약어를 피한다. 대소문자를 구분하지 않고 내부적으로 대문자 취급한다.
- 원문은 이름 길이 30바이트 기준으로 설명한다. Oracle 버전·COMPATIBLE에 따라 한도가 다르다.

### 데이터 타입
| 타입 | 역할 |
|---|---|
| `NUMBER(p,s)` | 정밀도 p, 소수점 스케일 s |
| `CHAR(n)` | 고정 길이 문자열 |
| `VARCHAR2(n)` | 가변 길이 문자열 |
| `DATE` | 날짜와 초 단위 시간 |
| `TIMESTAMP` | 소수 초까지 시간 |
| `INTERVAL YEAR TO MONTH` | 연·월 기간 |
| `INTERVAL DAY TO SECOND` | 일·시·분·초 기간 |
| `LONG`, `CLOB` | 대용량 문자 (LONG은 레거시) |
| `RAW`, `LONG RAW`, `BLOB`, `BFILE` | 이진 데이터 및 외부 파일 참조 |
| `ROWID` | 행 위치를 나타내는 식별자(의사 열) |

원문 크기 기준(CHAR 2000바이트, VARCHAR2 4000바이트 등)은 일반 설정의 설명이며 LOB 한도 및 VARCHAR2 확장 설정은 환경에 따라 다르다.

## 2. CTAS (구조·데이터 복사)
```sql
CREATE TABLE study_emp_copy AS SELECT * FROM study_emp;
```
WHERE 1=2를 추가하면 행을 복사하지 않는다. CTAS가 원본의 모든 제약조건·기본값을 그대로 복제하는 것은 아니다.

## 3. ALTER TABLE
```sql
ALTER TABLE study_emp ADD (email VARCHAR2(100));
ALTER TABLE study_emp MODIFY (ename VARCHAR2(60));
ALTER TABLE study_emp DROP COLUMN email;
```
열 추가 시 기본값을 지정하지 않으면 기존 행 값은 보통 NULL이다. 열의 크기 축소·타입 변경에는 기존 데이터에 따른 제한이 있다. DEFAULT 변경은 일반적으로 이후 입력에 적용된다. 열 삭제는 DDL이며 일반 ROLLBACK으로 되돌릴 수 없다.

## 4. DELETE · TRUNCATE · DROP 비교
| 구분 | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| 분류 | DML | DDL | DDL |
| 삭제 대상 | 조건 행 또는 전체 행 | 전체 행 | 테이블 자체 |
| WHERE | 가능 | 불가 | 불가 |
| 구조 유지 | O | O | X |
| 일반 ROLLBACK | 커밋 전 가능 | 불가 | 불가 |

```sql
-- 실습 복사본에서만 실행
TRUNCATE TABLE study_emp_copy;
DROP TABLE study_emp_copy;
```
TRUNCATE는 저장 공간을 해제하는 옵션이 있으며 기본 동작도 객체·옵션에 따라 차이가 있다. DROP은 관련 인덱스도 제거하며 의존 뷰나 동의어는 무효 상태가 될 수 있다. 참조 제약이 있으면 `CASCADE CONSTRAINTS`가 필요할 수 있다.

## 5. 휴지통 (RECYCLEBIN)
```sql
SELECT * FROM recyclebin;
FLASHBACK TABLE study_emp_copy TO BEFORE DROP;
-- 영구 삭제 (복구 불가)
-- DROP TABLE study_emp_copy PURGE;
```
휴지통이 활성화되어 있고 복구 가능한 객체가 남아 있을 때 FLASHBACK으로 복구할 수 있다. PURGE는 휴지통을 거치지 않는다. SQL*Plus 계열에서는 `SHOW RECYCLEBIN`도 사용한다.

## 확인 문제

### Q01. 테이블 구조를 유지하고 전체 행을 DDL로 삭제하는 명령은?

<details>
<summary>정답 확인하기</summary>

TRUNCATE TABLE

</details>

### Q02. 열의 크기를 변경하는 구문은?

<details>
<summary>정답 확인하기</summary>

`ALTER TABLE ... MODIFY (...)`

</details>

### Q03. DROP 이후 휴지통에 남은 테이블을 복구하는 문장은?

<details>
<summary>정답 확인하기</summary>

`FLASHBACK TABLE 테이블명 TO BEFORE DROP;`

</details>

---

[← 이전 단원](08_트랜잭션.md) · [전체 목차](README.md) · [다음 단원 →](10_제약조건.md)
