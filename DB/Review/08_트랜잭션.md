# DML — INSERT · UPDATE · DELETE

[← 전체 목차](README.md) · [이전 단원](06_서브쿼리.md) · [다음 단원](08_트랜잭션.md)

> 출처: DB 명령어 정리.pdf, p. 8–9. Oracle SQL 기준. 예제는 학습용으로 추가했다.

DML은 테이블 안의 데이터를 조작하는 명령어다.

## 1. INSERT (삽입)
```sql
INSERT INTO study_emp (empno, ename, sal, deptno)
VALUES (1001, 'KIM', 2500, 10);
```
- 열과 값의 순서, 개수, 타입을 일치시킨다. 열 목록을 생략하면 테이블 열 순서에 맞춘다.
- 생략한 열은 DEFAULT가 있으면 기본값, 없으면 NULL이 적용된다(제약조건 충족 필요). 명시적 NULL은 따옴표 없이 작성한다.
- `SYSDATE`, `TO_DATE('02 03, 1999','MM DD, YYYY')`로 날짜를 입력할 수 있다.
- 2026년 기준 YY의 99는 2099년, RR의 99는 1999년으로 해석된다. 가능하면 4자리 연도를 명시한다.
- 기본키나 고유키 중복에 주의한다.

```sql
-- 뼈대만 복사: 제약조건 전체가 복사되는 것은 아님
CREATE TABLE study_emp_copy AS SELECT * FROM study_emp WHERE 1 = 2;
-- 여러 행 복사
INSERT INTO study_emp_copy (empno, ename, sal, deptno)
SELECT empno, ename, sal, deptno FROM study_emp WHERE deptno = 10;
```
원문의 한 번에 한 행 추가 설명은 기본 단일 `VALUES` 구문에 해당한다. INSERT ... SELECT는 여러 행을 추가할 수 있다.

## 2. UPDATE (수정)
```sql
UPDATE study_emp
SET sal = 3000, deptno = 20
WHERE empno = 1001;
```
SET에서 수정 열과 값을 쉼표로 구분한다. WHERE 생략 시 모든 행을 수정한다. 외래키가 부모의 존재하지 않는 값을 참조하면 제약조건 위반이다.

## 3. DELETE (삭제)
```sql
DELETE FROM study_emp WHERE empno = 1001;
```
WHERE를 생략하면 전체 행을 지우지만 테이블 구조는 남는다. 조건에 맞는 행이 없으면 0행이 삭제된다. 자식이 참조하는 부모 키를 삭제할 때 외래키 옵션에 주의한다.

> [!WARNING]
> UPDATE·DELETE는 먼저 같은 WHERE 조건으로 SELECT하여 대상 행을 확인하고, 실습용 테이블에서 실행한다.

## 확인 문제

### Q01. UPDATE에서 WHERE를 생략하면?

<details>
<summary>정답 확인하기</summary>

전체 행을 수정한다.

</details>

### Q02. 다른 테이블의 여러 행을 복사하는 INSERT 방식은?

<details>
<summary>정답 확인하기</summary>

`INSERT INTO ... SELECT ...`

</details>

### Q03. DELETE가 테이블 구조도 삭제하는가?

<details>
<summary>정답 확인하기</summary>

아니요. 행만 삭제한다.

</details>

---

[← 이전 단원](06_서브쿼리.md) · [전체 목차](README.md) · [다음 단원 →](08_트랜잭션.md)
