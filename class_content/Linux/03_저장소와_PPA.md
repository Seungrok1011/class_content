# 저장소 · PPA · Third-party

## 1. 저장소 서버의 동작

운영자는 패키지 파일과 버전·의존성 목록을 서버에 게시한다. APT는 등록된 주소에서 목록을 갱신하고 패키지를 다운로드한다. 서명 검증은 등록된 키를 기준으로 출처와 변조 여부를 확인하는 데 쓰인다.

공식 저장소는 배포판 프로젝트·운영 조직이 관리한다. Ubuntu는 Canonical과 커뮤니티가, Debian은 Debian 프로젝트가 관련 업무를 수행한다. 미러 서버는 다운로드를 분담한다. 모든 배포판이 회사 제품인 것은 아니다.

## 2. 공식 저장소와 외부 저장소

| 분류 | 의미 |
|---|---|
| 공식 저장소 | 배포판 측이 관리 |
| Third-party | 공식 기본 저장소 밖의 외부 제공 저장소 |
| PPA (Personal Package Archive) | Launchpad가 호스팅하는 개인·팀 패키지 저장소 방식 |
| 업체 자체 저장소 | 업체가 자체 도메인 등을 통해 제공하는 외부 저장소 |

```text
저장소
├── Ubuntu 공식 저장소
└── 외부 저장소 (Third-party)
    ├── Launchpad PPA
    └── 업체 자체 저장소 등
```

Launchpad는 소프트웨어 개발·협업·패키지 빌드와 배포 플랫폼이다. PPA는 보통 외부 저장소의 한 종류이며 모든 외부 저장소가 PPA인 것은 아니다.

## 3. 등록과 설치

아래는 형식을 보여주는 예시다. 실제 소유자·저장소명·패키지명으로 바꿔야 한다.

```bash
sudo add-apt-repository ppa:소유자/저장소명
sudo apt update
sudo apt install 패키지명
```

저장소 주소는 보통 `/etc/apt/sources.list` 또는 `/etc/apt/sources.list.d/` 아래 파일에 기록된다.

> 주의: 외부 저장소를 추가하면 해당 출처도 설치 후보가 된다. 제공자의 신뢰성과 Ubuntu 버전 호환성을 확인한다.

## 확인 문제

### Q1. PPA와 Third-party는 동일한 개념인가?

<details>
<summary>정답 확인하기</summary>

아니다. Third-party는 외부 저장소라는 넓은 분류이고 PPA는 Launchpad의 특정 저장소 방식이다.

</details>

### Q2. 저장소를 등록하면 프로그램이 바로 설치되는가?

<details>
<summary>정답 확인하기</summary>

아니다. 목록 갱신과 패키지 설치는 별도 단계다.

</details>

### Q3. APT 저장소 주소는 주로 어디에 저장되는가?

<details>
<summary>정답 확인하기</summary>

`/etc/apt/sources.list` 또는 `/etc/apt/sources.list.d/` 아래 파일이다.

</details>

---

[전체 목차](README.md) · [이전 단원](02_%ED%8C%A8%ED%82%A4%EC%A7%80%EC%99%80_APT.md) · [다음 단원](04_%EC%9B%B9%EC%9D%98_%EA%B5%AC%EC%A1%B0%EC%99%80_%EB%A0%8C%EB%8D%94%EB%A7%81.md)
