# 패키지와 APT 명령

## 1. 패키지 · 의존성 · 저장소

| 용어 | 의미 |
|---|---|
| 패키지(Package) | 프로그램 파일과 버전·설치 정보 등을 묶은 배포 단위 |
| 의존성(Dependency) | 프로그램을 작동시키는 데 함께 필요한 다른 패키지 |
| 저장소(Repository) | 패키지 파일과 목록 정보를 제공하는 곳 |
| APT | 저장소 목록을 참고해 패키지를 검색하고 의존성을 계산하여 다운로드·설치하는 상위 도구 |
| dpkg | 로컬 `.deb` 설치·삭제와 설치 상태 관리를 담당하는 하위 도구 |

`dpkg` 단독으로는 저장소에서 의존 패키지를 자동 다운로드하지 않는다.

## 2. 필수 명령어

| 명령어 | 역할 |
|---|---|
| `sudo apt update` | 등록된 저장소의 패키지 목록 갱신 |
| `sudo apt upgrade` | 설치된 패키지를 가능한 새 버전으로 업그레이드 |
| `apt list --installed` | 설치된 패키지 목록 확인 |
| `apt list --upgradable` | 업그레이드 가능한 패키지 확인 |
| `apt search apache2` | 이름·설명으로 패키지 검색 |
| `apt show apache2` | 버전·설명·의존성 등 정보 확인 |
| `sudo apt install apache2` | Apache와 필요한 의존 패키지 설치 |
| `sudo apt remove apache2` | 패키지 제거, 패키지 관리 대상 설정 파일은 보통 유지 |
| `sudo apt purge apache2` | 패키지와 패키지 관리 대상 설정 파일 제거 |
| `sudo apt autoremove` | 자동 설치되었고 더 이상 필요하지 않은 의존 패키지 정리 |

## 3. 실습: Apache 설치

```bash
sudo apt update
sudo apt install apache2
```

`update`는 메뉴판 갱신, `install`은 음식 주문에 비유할 수 있다. 로컬 `.deb`는 다음 형식으로 설치할 수 있다.

```bash
sudo apt install ./파일명.deb
```

> 주의: `remove`, `purge`가 홈 디렉터리의 모든 개인 자료를 삭제하는 것은 아니다. `autoremove`를 실행할 때는 제거 목록을 먼저 확인한다.

## 확인 문제

### Q1. apt update와 upgrade의 차이는?

<details>
<summary>정답 확인하기</summary>

`update`는 목록 갱신, `upgrade`는 설치된 패키지의 버전 업그레이드다.

</details>

### Q2. dpkg 단독 설치와 APT 설치의 차이는?

<details>
<summary>정답 확인하기</summary>

APT는 의존성을 계산하고 필요한 패키지를 다운로드할 수 있지만 dpkg 단독으로는 저장소에서 의존성을 자동 다운로드하지 않는다.

</details>

### Q3. 설정 파일까지 제거하려면?

<details>
<summary>정답 확인하기</summary>

`sudo apt purge 패키지명` — 패키지 관리 대상 설정 파일도 제거한다.

</details>

---

[전체 목차](README.md) · [이전 단원](01_%EB%A6%AC%EB%88%85%EC%8A%A4_%EA%B5%AC%EC%A1%B0%EC%99%80_%EB%B0%B0%ED%8F%AC%ED%8C%90.md) · [다음 단원](03_%EC%A0%80%EC%9E%A5%EC%86%8C%EC%99%80_PPA.md)
