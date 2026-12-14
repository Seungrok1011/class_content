# 뷰 (VIEW)

[← 전체 목차](README.md) · [이전 단원](11_INDEX.md) · [다음 단원](13_핵심요약.md)

> 출처: DB 명령어 정리.pdf, p. 19–20. Oracle SQL 기준. 예제는 학습용으로 추가했다.

## 1. 개념과 사용 목적
일반 뷰는 SELECT 정의를 저장하는 논리적 가상 테이블이다. 실제 행 데이터를 별도로 저장하지 않는다(물리화 뷰는 별개).
- 데이터 접근 제한: 필요한 행·열만 공개.
- 복잡한 JOIN이나 집계 질의를 간단히 재사용.
- 데이터 독립성 및 사용자별 관점 제공.

## 2. 생성·조회·수정·제거
```sql
CREATE OR REPLACE VIEW study_emp_v AS
SELECT empno, ename, sal, deptno
FROM study_emp WHERE deptno = 10
WITH CHECK OPTION;

SELECT * FROM study_emp_v;

CREATE OR REPLACE VIEW study_emp_read_v AS
SELECT empno, ename FROM study_emp WITH READ ONLY;

DROP VIEW study_emp_read_v;
```
| 옵션 | 의미 |
|---|---|
| `OR REPLACE` | 기존 뷰 정의 재작성 |
| `FORCE` / `NOFORCE` | 조건에 따라 강제 생성 / 기본 정상 생성 |
| 열 별칭 목록 | 뷰 열 이름 지정 |
| `WITH CHECK OPTION` | 뷰 조건을 벗어나는 변경 제한 |
| `WITH READ ONLY` | 뷰를 통한 DML 금지 |

뷰 조회 시 DB가 정의된 SELECT를 기반으로 원본 데이터를 조회한다. 뷰 병합은 가능한 최적화 방식 중 하나이며 항상 수행되는 것은 아니다. DROP VIEW는 원본 테이블을 삭제하지 않는다.

## 3. 단순 뷰와 복합 뷰
| 단순 뷰 | 복합 뷰 |
|---|---|
| 한 원본 테이블, 그룹 함수 없음 | 여러 테이블 조인 또는 그룹화 등 |
| 일반적으로 DML 가능 | DML에 엄격한 제한 |
| 표현식 열, 누락된 필수 열 등 주의 | DISTINCT, 집계·GROUP BY 등에 제한 |

```sql
-- 조인 복합 뷰 (HR 스키마 예시)
CREATE OR REPLACE VIEW dept_loc_vu AS
SELECT d.department_id, d.department_name, l.city
FROM departments d JOIN locations l ON d.location_id = l.location_id;

-- 집계 복합 뷰
CREATE OR REPLACE VIEW dept_sum_vu (name, minsal, maxsal, avgsal) AS
SELECT d.department_name, MIN(e.salary), MAX(e.salary), AVG(e.salary)
FROM employees e JOIN departments d ON e.department_id = d.department_id
GROUP BY d.department_name;
```
조인 뷰에서 변경 가능한 열은 키 보존 테이블 등 Oracle의 갱신 조건을 충족해야 한다. 키 보존은 조인 결과에서도 원래 키의 고유성이 유지되는지에 관한 개념이며 반드시 모든 관계가 1:1이어야 한다는 뜻은 아니다.

## 확인 문제

### Q01. 뷰는 실제 데이터를 별도로 저장하는가?

<details>
<summary>정답 확인하기</summary>

일반 뷰는 SELECT 정의를 저장하며 별도로 행을 저장하지 않는다.

</details>

### Q02. 읽기 전용 뷰를 만드는 옵션은?

<details>
<summary>정답 확인하기</summary>

WITH READ ONLY

</details>

### Q03. DROP VIEW 시 원본 테이블은?

<details>
<summary>정답 확인하기</summary>

삭제되지 않는다.

</details>

---

[← 이전 단원](11_INDEX.md) · [전체 목차](README.md) · [다음 단원 →](13_핵심요약.md)
