# JOIN — 테이블 조인

[← 전체 목차](README.md) · [이전 단원](04_그룹_함수.md) · [다음 단원](06_서브쿼리.md)

> 출처: DB 명령어 정리.pdf, p. 6. Oracle SQL 기준. 예제는 학습용으로 추가했다.

## 1. 개념과 종류
여러 테이블의 행을 조건에 따라 결합한다.
| 유형 | 특징 |
|---|---|
| NATURAL JOIN | 이름이 같은 공통 열들을 기준으로 자동 조인 |
| JOIN ... USING | 이름이 같은 조인 열을 명시 |
| JOIN ... ON | 조인 조건을 직접 작성 |
| SELF JOIN | 같은 테이블을 서로 다른 별칭으로 조인 |
| LEFT OUTER JOIN | 왼쪽의 모든 행 포함 |
| RIGHT OUTER JOIN | 오른쪽의 모든 행 포함 |
| FULL OUTER JOIN | 양쪽의 모든 행 포함 |
| CROSS JOIN | 두 테이블의 모든 행 조합 |

## 2. 기본 문법
```sql
SELECT ename, dname
FROM emp NATURAL JOIN dept;

SELECT ename, dname
FROM emp JOIN dept USING (deptno);

SELECT e.ename, d.dname
FROM emp e JOIN dept d ON e.deptno = d.deptno;
```
USING에 지정한 공통 열은 테이블 이름이나 별칭으로 한정하지 않는다. ON은 조인 조건과 검색 조건을 구별하기 좋다.
> 보충 정정: USING은 자료형 불일치를 해결하기 위한 기능이 아니며 여러 공통 열을 지정할 수 있다. NATURAL JOIN은 같은 이름의 호환되는 열에 주의해야 한다. 이름이 같은 열이 없으면 카티시안 곱이 될 수 있다.

## 3. 등가·비등가·다중·셀프 조인
```sql
-- 비등가 조인 (급여 등급 테이블이 있는 경우)
SELECT e.ename, g.grade
FROM emp e JOIN salgrade g ON e.sal BETWEEN g.losal AND g.hisal;

-- 셀프 조인: 직원과 관리자
SELECT e.ename AS employee, m.ename AS manager
FROM emp e LEFT JOIN emp m ON e.mgr = m.empno;

-- 다중 조인 (HR 예시 스키마)
SELECT e.last_name, d.department_name, l.city
FROM employees e
JOIN departments d ON e.department_id = d.department_id
JOIN locations l ON d.location_id = l.location_id;
```
`=`를 쓰면 등가 조인, 범위·대소 비교를 사용하면 비등가 조인이다.

## 4. 외부 조인 및 카티시안 곱
```sql
SELECT d.dname, e.ename
FROM dept d LEFT OUTER JOIN emp e ON d.deptno = e.deptno;

SELECT e.ename, d.dname FROM emp e CROSS JOIN dept d;
```
외부 조인은 일치하지 않는 쪽을 NULL로 채운다. ON과 WHERE에 조건을 두는 위치에 따라 외부 조인 결과가 달라질 수 있다. CROSS JOIN은 행 수가 각각 m, n이면 m × n개의 행을 만들므로 주의한다.

## 확인 문제

### Q01. 직원이 없는 부서까지 출력하려면 dept를 왼쪽에 두고 어떤 JOIN을 쓰는가?

<details>
<summary>정답 확인하기</summary>

LEFT OUTER JOIN

</details>

### Q02. 3행과 4행의 CROSS JOIN 결과는?

<details>
<summary>정답 확인하기</summary>

12행

</details>

### Q03. 직원과 관리자가 한 테이블에 있을 때 쓰는 조인은?

<details>
<summary>정답 확인하기</summary>

SELF JOIN

</details>

---

[← 이전 단원](04_그룹_함수.md) · [전체 목차](README.md) · [다음 단원 →](06_서브쿼리.md)
