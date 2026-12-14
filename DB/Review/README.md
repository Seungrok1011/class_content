# 종합 확인 문제

[← 전체 목차](README.md) · [핵심 요약](13_핵심요약.md)

원문 범위에 맞춘 복습 문제다. 정답을 펼치기 전에 직접 답을 생각하거나 SQL을 작성해 보자.

## 1. 객관식 10문제

### Q01. NULL 조건으로 올바른 것은?

- ① `comm = NULL`
- ② `comm IS NULL`
- ③ `comm == NULL`
- ④ `comm <> NULL`

<details>
<summary>정답 확인하기</summary>

② `comm IS NULL` — NULL은 일반 비교 연산자로 찾지 않는다.

</details>

### Q02. 그룹 함수 조건에 사용하는 절은?

- ① WHERE
- ② FROM
- ③ HAVING
- ④ ORDER BY

<details>
<summary>정답 확인하기</summary>

③ HAVING — 그룹화된 결과를 필터링한다.

</details>

### Q03. `COUNT(*)`의 의미는?

- ① NULL이 아닌 값만 계산
- ② 전체 행 개수
- ③ 중복 제외 개수
- ④ 합계

<details>
<summary>정답 확인하기</summary>

② 전체 행 개수.

</details>

### Q04. `ROUND(123.456, 2)`의 결과는?

- ① 123.45
- ② 123.4
- ③ 123.46
- ④ 120

<details>
<summary>정답 확인하기</summary>

③ 123.46

</details>

### Q05. 왼쪽 테이블의 모든 행을 유지하는 조인은?

- ① INNER JOIN
- ② RIGHT JOIN
- ③ CROSS JOIN
- ④ LEFT JOIN

<details>
<summary>정답 확인하기</summary>

④ LEFT JOIN

</details>

### Q06. NULL 없는 비어 있지 않은 목록에 대해 `> ALL`의 의미는?

- ① 최솟값 초과
- ② 최댓값 초과
- ③ 값 중 하나와 같음
- ④ 모든 값보다 작음

<details>
<summary>정답 확인하기</summary>

② 최댓값 초과.

</details>

### Q07. 커밋 전 일반 ROLLBACK으로 되돌릴 수 있는 명령은?

- ① DROP TABLE
- ② TRUNCATE TABLE
- ③ DELETE
- ④ CREATE TABLE

<details>
<summary>정답 확인하기</summary>

③ DELETE (자동 커밋 등의 별도 조건이 없을 때).

</details>

### Q08. 기본키가 반드시 만족해야 하는 조건은?

- ① 중복 허용
- ② NULL 허용
- ③ 중복 및 NULL 불허
- ④ 반드시 문자형

<details>
<summary>정답 확인하기</summary>

③ 중복 및 NULL 불허.

</details>

### Q09. 인덱스에 관한 올바른 설명은?

- ① DML 비용이 늘 수 있다
- ② 모든 조회를 항상 빠르게 한다
- ③ 테이블을 삭제한다
- ④ 뷰와 동일하다

<details>
<summary>정답 확인하기</summary>

① DML 비용이 늘 수 있다.

</details>

### Q10. 일반 뷰에서 DML을 금지하는 옵션은?

- ① WITH CHECK OPTION
- ② WITH READ ONLY
- ③ FORCE
- ④ OR REPLACE

<details>
<summary>정답 확인하기</summary>

② WITH READ ONLY

</details>

## 2. SQL 작성 6문제

### Q11. 급여가 2000 이상이고 부서 번호가 10 또는 20인 직원을 조회하고 급여 내림차순 정렬하라.

<details>
<summary>정답 확인하기</summary>

```sql
SELECT ename, sal, deptno
FROM emp
WHERE sal >= 2000 AND deptno IN (10, 20)
ORDER BY sal DESC;
```

</details>

### Q12. 부서별 평균 급여가 2500 이상인 부서의 번호와 평균을 조회하라.

<details>
<summary>정답 확인하기</summary>

```sql
SELECT deptno, AVG(sal) AS avg_sal
FROM emp
GROUP BY deptno
HAVING AVG(sal) >= 2500;
```

</details>

### Q13. 직원의 이름과 부서 이름을 JOIN으로 조회하라.

<details>
<summary>정답 확인하기</summary>

```sql
SELECT e.ename, d.dname
FROM emp e JOIN dept d ON e.deptno = d.deptno;
```

</details>

### Q14. 전체 평균 급여보다 높은 급여를 받는 사원을 조회하라.

<details>
<summary>정답 확인하기</summary>

```sql
SELECT ename, sal FROM emp
WHERE sal > (SELECT AVG(sal) FROM emp);
```

</details>

### Q15. 실습용 study_emp에서 사번 1001의 급여를 3000으로 수정하고 확정하지 않고 취소하라.

<details>
<summary>정답 확인하기</summary>

```sql
UPDATE study_emp SET sal = 3000 WHERE empno = 1001;
ROLLBACK;
```

</details>

### Q16. study_emp의 사번과 이름만 보여주는 읽기 전용 뷰를 생성하라.

<details>
<summary>정답 확인하기</summary>

```sql
CREATE VIEW study_emp_name_v AS
SELECT empno, ename FROM study_emp WITH READ ONLY;
```

</details>

## 3. 단원별 빠른 복습

- [SQL 기초 — SELECT · WHERE · ORDER BY](01_SQL_기초.md) — 단원별 3문제
- [단일행 함수](02_단일행_함수.md) — 단원별 3문제
- [데이터 변환 · NULL 처리 · 조건식](03_데이터_변환.md) — 단원별 3문제
- [그룹 함수 · GROUP BY · HAVING](04_그룹_함수.md) — 단원별 3문제
- [JOIN — 테이블 조인](05_JOIN.md) — 단원별 3문제
- [서브쿼리 (Subquery)](06_서브쿼리.md) — 단원별 3문제
- [DML — INSERT · UPDATE · DELETE](07_DML.md) — 단원별 3문제
- [트랜잭션 · COMMIT · ROLLBACK · Lock](08_트랜잭션.md) — 단원별 3문제
- [DDL — CREATE · ALTER · TRUNCATE · DROP](09_DDL.md) — 단원별 3문제
- [제약조건 (Constraints)](10_제약조건.md) — 단원별 3문제
- [인덱스 (INDEX)](11_INDEX.md) — 단원별 3문제
- [뷰 (VIEW)](12_VIEW.md) — 단원별 3문제
