# 트랜잭션 · COMMIT · ROLLBACK · Lock

[← 전체 목차](README.md) · [이전 단원](07_DML.md) · [다음 단원](09_DDL.md)

> 출처: DB 명령어 정리.pdf, p. 10–11. Oracle SQL 기준. 예제는 학습용으로 추가했다.

## 1. 트랜잭션
논리적으로 관련된 데이터베이스 작업을 하나의 단위로 묶어 일관성을 유지한다.
| 명령 | 역할 |
|---|---|
| `COMMIT` | 현재 변경 확정, 저장점 제거, 잠금 해제 |
| `ROLLBACK` | 확정 전 변경 취소, 잠금 해제 |
| `SAVEPOINT` | 중간 저장점 지정 |
| `ROLLBACK TO` | 지정한 저장점까지 되돌리기 |

```sql
UPDATE study_emp SET sal = sal + 100 WHERE empno = 1001;
SAVEPOINT after_raise;
UPDATE study_emp SET sal = sal + 200 WHERE empno = 1002;
ROLLBACK TO after_raise;
COMMIT;
```
SAVEPOINT 예시는 원문 개념에 덧붙인 실습 예시다. COMMIT 후 일반 ROLLBACK으로 확정된 변경을 되돌릴 수 없다.

## 2. 자동 종료
- Oracle의 DDL은 실행 전 암시적 COMMIT이 발생할 수 있고 성공한 DDL 뒤에도 COMMIT이 발생한다. GRANT·REVOKE 등의 권한 관리 문장도 트랜잭션 경계에 주의한다.
- 정상 종료 시 커밋 여부는 클라이언트 설정·종료 방식에 따라 달라질 수 있다. 직접 COMMIT 또는 ROLLBACK을 실행하는 습관이 안전하다.
- 세션 비정상 종료 또는 장애 시 미확정 트랜잭션은 롤백된다(서버가 세션 종료를 감지하는 시점 등 영향).

## 3. 변경 전후 상태
| 시점 | 내 세션 | 다른 세션 |
|---|---|---|
| COMMIT 전 | 변경 결과 확인 가능 | 일반 조회는 기존 커밋 데이터, 동일 행 변경은 대기 가능 |
| COMMIT 후 | 변경 확정 | 이후 조회에서 변경 확인 가능(격리 수준 등에 따름) |
| ROLLBACK 후 | 미확정 변경 취소 | 관련 잠금 해제 |

## 4. 읽기 일관성과 잠금
- 일반 SELECT는 Undo 정보를 이용해 일관된 데이터 모습을 읽는다. 일반적인 조회와 DML은 서로 직접 차단하지 않는다.
- DML은 변경 행에 대한 잠금과 테이블 수준의 DML 잠금(TM)을 사용한다. 같은 행을 수정하려는 다른 트랜잭션은 대기할 수 있다.
- 배타적 잠금: 변경 충돌을 방지. 공유 잠금: 호환되는 접근을 허용.
- 일반 SELECT는 변경을 막는 행 잠금을 획득하지 않는다. `SELECT FOR UPDATE`는 예외다.
- DDL은 객체 정의 보호를 위한 잠금을 사용한다.

> 보충: 원문의 '테이블 전체 공유 잠금'은 단순화된 설명이다. Oracle의 TM 잠금 모드는 수행 작업에 따라 달라진다.

## 확인 문제

### Q01. COMMIT 후 일반 ROLLBACK으로 변경을 취소할 수 있는가?

<details>
<summary>정답 확인하기</summary>

아니요.

</details>

### Q02. 다른 사용자가 수정 중인 데이터를 일반 SELECT로 읽을 때 일관성을 위해 활용하는 정보는?

<details>
<summary>정답 확인하기</summary>

Undo 데이터.

</details>

### Q03. DDL 실행이 미확정 DML에 미치는 영향은?

<details>
<summary>정답 확인하기</summary>

암시적 COMMIT에 의해 기존 변경이 확정될 수 있다.

</details>

---

[← 이전 단원](07_DML.md) · [전체 목차](README.md) · [다음 단원 →](09_DDL.md)
