# 인덱스 (INDEX)

[← 전체 목차](README.md) · [이전 단원](10_제약조건.md) · [다음 단원](12_VIEW.md)

> 출처: DB 명령어 정리.pdf, p. 18. Oracle SQL 기준. 예제는 학습용으로 추가했다.

## 1. 개념
행 위치(ROWID) 등을 이용해 데이터 검색 비용을 줄이기 위한 독립적인 스키마 객체다. 데이터 변경 시 인덱스도 함께 유지된다.

## 2. 생성 및 제거
```sql
CREATE INDEX study_emp_dept_ix ON study_emp (deptno);
CREATE INDEX study_emp_name_sal_ix ON study_emp (ename, sal);
DROP INDEX study_emp_dept_ix;
```
PK/UNIQUE 제약조건에 필요한 인덱스가 자동 생성되거나 기존 인덱스를 활용할 수 있다. 제약조건을 강제하는 인덱스는 단독 제거가 제한될 수 있다.

## 3. 인덱스의 장단점
| 유리할 수 있는 경우 | 불리할 수 있는 경우 |
|---|---|
| WHERE, JOIN에서 자주 쓰는 열 | 매우 작은 테이블 |
| 선택도가 높은 조건 | 대부분의 행을 읽는 조회 |
| 다양한 값이 있는 열 | INSERT, UPDATE, DELETE가 매우 잦은 테이블 |

원문의 2~4%는 학습용 경험칙이며 절대적인 기준은 아니다. 실행계획, 테이블 크기, 통계, 데이터 분포 등에 따라 달라진다.

> 보충 정정: 일반 Oracle B-tree 인덱스는 인덱스 키 열이 모두 NULL인 행을 저장하지 않는 것이 일반적이다. 인덱스 유형에 따라 달라지므로 NULL이 많다는 이유만으로 생성 여부를 결정하지 않는다.

## 확인 문제

### Q01. 인덱스의 주된 목적은?

<details>
<summary>정답 확인하기</summary>

검색 비용과 디스크 I/O를 줄이는 것.

</details>

### Q02. 인덱스가 많을 때 DML 비용은?

<details>
<summary>정답 확인하기</summary>

인덱스도 유지해야 하므로 증가할 수 있다.

</details>

### Q03. 복합 인덱스를 생성하는 문법은?

<details>
<summary>정답 확인하기</summary>

`CREATE INDEX 이름 ON 테이블 (열1, 열2);`

</details>

---

[← 이전 단원](10_제약조건.md) · [전체 목차](README.md) · [다음 단원 →](12_VIEW.md)
