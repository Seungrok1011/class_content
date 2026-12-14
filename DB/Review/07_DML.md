# 서브쿼리 (Subquery)

[← 전체 목차](README.md) · [이전 단원](05_JOIN.md) · [다음 단원](07_DML.md)

> 출처: DB 명령어 정리.pdf, p. 7. Oracle SQL 기준. 예제는 학습용으로 추가했다.

## 1. 개념
메인 쿼리 안에 포함되는 SELECT 문이며 괄호로 구분한다.

## 2. 단일행 서브쿼리
```sql
SELECT ename, sal
FROM emp
WHERE sal > (SELECT AVG(sal) FROM emp);
```
한 행 이하의 결과를 비교할 때 `=`, `>`, `<` 등의 단일행 연산자를 사용한다. 결과가 여러 행이면 오류가 발생할 수 있다. NULL과의 일반 비교는 참이 되지 않는다.

## 3. 다중행 서브쿼리
| 연산자 | 의미 |
|---|---|
| `IN` | 결과 목록 중 하나와 일치 |
| `NOT IN` | 결과 목록에 속하지 않음 |
| `> ANY` | 하나 이상의 값보다 큼 |
| `> ALL` | 모든 값보다 큼 |

```sql
SELECT ename FROM emp
WHERE deptno IN (SELECT deptno FROM dept WHERE loc = 'DALLAS');

SELECT ename, sal FROM emp
WHERE sal > ALL (SELECT sal FROM emp WHERE deptno = 30);
```
NULL이 없는 비어 있지 않은 집합에서 `> ANY`는 최솟값 초과, `> ALL`은 최댓값 초과와 같다.
> 보충 정정: IN이 NULL 문제를 항상 해결하는 것은 아니다. 특히 NOT IN의 목록에 NULL이 포함될 때 결과가 예상과 달라질 수 있다.

## 4. 상호연관 서브쿼리
```sql
SELECT e.ename, e.sal, e.deptno
FROM emp e
WHERE e.sal > (
    SELECT AVG(sal)
    FROM emp
    WHERE deptno = e.deptno
);
```
메인 쿼리의 현재 행 값을 서브쿼리에서 참조한다. 위 예시는 자신의 부서 평균보다 급여가 높은 사원을 찾는다. 실제 실행 방식은 옵티마이저가 정할 수 있다.

## 확인 문제

### Q01. 여러 행을 반환하는 서브쿼리와 일치 비교하는 연산자는?

<details>
<summary>정답 확인하기</summary>

IN

</details>

### Q02. NULL이 없는 비어 있지 않은 결과에서 `> ALL`의 의미는?

<details>
<summary>정답 확인하기</summary>

모든 값보다 큼, 즉 최댓값보다 큼.

</details>

### Q03. 상호연관 서브쿼리의 특징은?

<details>
<summary>정답 확인하기</summary>

메인 쿼리의 열을 서브쿼리에서 참조한다.

</details>

---

[← 이전 단원](05_JOIN.md) · [전체 목차](README.md) · [다음 단원 →](07_DML.md)
