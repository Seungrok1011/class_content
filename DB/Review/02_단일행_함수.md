# SQL 기초 — SELECT · WHERE · ORDER BY

[← 전체 목차](README.md) · [이전 단원](README.md) · [다음 단원](02_단일행_함수.md)

> 출처: DB 명령어 정리.pdf, p. 1–2. Oracle SQL 기준. 예제는 학습용으로 추가했다.

## 1. 기본 작성 규칙
- SQL 키워드는 대소문자를 구분하지 않지만 문자열 값은 구분될 수 있다. 키워드는 대문자로 작성하면 읽기 쉽다.
- 키워드를 임의로 줄이거나 단어 중간에 줄바꿈하지 않는다. 절마다 줄을 바꾸고 들여쓰기를 활용한다.

## 2. SELECT (조회)
```sql
SELECT ename, sal AS salary
FROM emp;
```
| 문법 | 의미 | 예시 |
|---|---|---|
| `SELECT` | 조회할 열 | `SELECT ename` |
| `FROM` | 원본 테이블 | `FROM emp` |
| `AS` | 열 별칭 | `sal AS salary` |
| `DISTINCT` | 선택된 열 조합의 중복 행 제거 | `SELECT DISTINCT deptno, job` |
| `\|\|` | 문자열 결합 | `ename \|\| ' ' \|\| job` |
| `q'[...]'` | 대체 인용 문자열 | `q'[It's SQL]'` |
| `DUAL` | 계산·함수 확인용 더미 테이블 | `SELECT 2 + 3 FROM dual;` |

```sql
SELECT ename, sal * 12 AS annual_salary,
       ename || q'['s salary : ]' || sal AS description
FROM emp;
```
- 산술 연산: `+`, `-`, `*`, `/`. 괄호 우선, 곱셈·나눗셈이 덧셈·뺄셈보다 먼저 실행된다.
- `NULL`은 값이 없거나 알 수 없음을 의미한다. 0과 다르며, NULL과의 일반 산술 연산 결과는 NULL이다.

> 보충 정정: 원문의 빈 문자열 관련 표현에 주의. Oracle은 길이가 0인 문자열 `''`을 NULL로 처리한다. 공백 한 칸 `' '`은 별개다.

## 3. WHERE (조건 검색)
```sql
SELECT ename, sal
FROM emp
WHERE sal BETWEEN 2000 AND 3000;
```
| 연산자 | 의미 |
|---|---|
| `=`, `<>`, `!=` | 같음, 같지 않음 |
| `<`, `>`, `<=`, `>=` | 크기 비교 |
| `BETWEEN A AND B` | A 이상 B 이하 |
| `IN (값1, 값2)` | 목록 중 하나와 일치 |
| `LIKE` | 문자열 패턴 검색 |
| `%` / `_` | 0개 이상 / 정확히 한 문자 |
| `IS NULL` / `IS NOT NULL` | NULL 여부 |
| `AND` / `OR` / `NOT` | 모두 / 하나라도 / 부정 |

```sql
SELECT * FROM emp WHERE ename LIKE 'S%';
SELECT * FROM emp WHERE deptno IN (10, 20);
SELECT * FROM emp WHERE comm IS NULL;
SELECT * FROM emp WHERE ename LIKE '%!_%' ESCAPE '!';
```
문자 리터럴은 작은따옴표로 감싼다. `= NULL`로 NULL을 찾을 수 없다. `LIKE`에서 `%`, `_` 자체를 검색하려면 `ESCAPE`를 명시한다(원문 이스케이프 설명 보충).

## 4. ORDER BY (정렬)
```sql
SELECT ename, deptno, sal
FROM emp
WHERE sal >= 1000
ORDER BY deptno ASC, sal DESC;
```
- `ASC`: 오름차순(기본값), `DESC`: 내림차순.
- 첫 정렬 열이 같을 때 다음 열을 기준으로 정렬한다.
- 이 자료에서 다루는 기본 SELECT 구문에서는 ORDER BY를 마지막 절에 둔다.

## 확인 문제

### Q01. NULL을 조회하는 올바른 조건은?

<details>
<summary>정답 확인하기</summary>

`WHERE comm IS NULL`

</details>

### Q02. 부서 번호 오름차순, 동일 부서에서 급여 내림차순으로 정렬하라.

<details>
<summary>정답 확인하기</summary>

`ORDER BY deptno ASC, sal DESC`

</details>

### Q03. LIKE에서 `_`의 의미는?

<details>
<summary>정답 확인하기</summary>

정확히 한 문자.

</details>

---

[← 이전 단원](README.md) · [전체 목차](README.md) · [다음 단원 →](02_단일행_함수.md)
