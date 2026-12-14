# 그룹 함수 · GROUP BY · HAVING

[← 전체 목차](README.md) · [이전 단원](03_데이터_변환.md) · [다음 단원](05_JOIN.md)

> 출처: DB 명령어 정리.pdf, p. 5. Oracle SQL 기준. 예제는 학습용으로 추가했다.

## 1. 그룹 함수
여러 행을 하나의 그룹으로 계산한다.
| 함수 | 역할 |
|---|---|
| `AVG` | 평균 |
| `COUNT(*)` | 전체 행 수 |
| `COUNT(열)` | NULL이 아닌 행 수 |
| `MAX` / `MIN` | 최댓값 / 최솟값 (문자·날짜·숫자 가능) |
| `SUM` | 합계 |
| `STDDEV` | 표준편차 |
| `VARIANCE` | 분산 |

`SUM`, `AVG`는 숫자 값을 대상으로 한다. 일반적으로 그룹 함수는 NULL을 제외하며, NULL을 0으로 포함하려면 `NVL`을 활용한다. 평균의 분모가 달라지는 점에 주의한다.
```sql
SELECT COUNT(*), COUNT(comm), AVG(comm), AVG(NVL(comm,0))
FROM emp;
```

## 2. 그룹화와 필터링
```sql
SELECT deptno, COUNT(*) AS employee_count, AVG(sal) AS avg_salary
FROM emp
WHERE sal >= 1000
GROUP BY deptno
HAVING AVG(sal) >= 2000
ORDER BY avg_salary DESC;
```
| 절 | 역할 |
|---|---|
| WHERE | 그룹화 전 개별 행 필터 |
| GROUP BY | 부서 등 기준별 그룹 생성 |
| HAVING | 그룹화 후 집계 결과 필터 |

일반 열과 그룹 함수를 같이 조회할 때 일반 열은 GROUP BY에 포함해야 한다. 그룹 함수 조건은 WHERE가 아니라 HAVING에 둔다.

## 확인 문제

### Q01. COUNT(*)과 COUNT(comm)의 차이는?

<details>
<summary>정답 확인하기</summary>

전체 행 수 vs comm이 NULL이 아닌 행 수.

</details>

### Q02. 부서별 평균 급여가 3000 이상인 그룹만 조회하는 조건은?

<details>
<summary>정답 확인하기</summary>

`HAVING AVG(sal) >= 3000`

</details>

### Q03. `SELECT deptno, AVG(sal) FROM emp;`의 문제는?

<details>
<summary>정답 확인하기</summary>

deptno를 GROUP BY에 포함하지 않았다.

</details>

---

[← 이전 단원](03_데이터_변환.md) · [전체 목차](README.md) · [다음 단원 →](05_JOIN.md)
