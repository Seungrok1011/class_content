# TCP · IP · HTTP

## 1. 프로토콜별 역할

| 규칙 | 역할 | 기억할 말 |
|---|---|---|
| IP (Internet Protocol) | IP 주소를 이용해 패킷을 목적지 방향으로 전달 | 어디로 보낼까? |
| TCP (Transmission Control Protocol) | 연결을 맺고 순서 있는 신뢰성 있는 바이트 스트림 제공 | 빠짐없이 순서대로 전달 |
| HTTP | 메서드·경로·헤더·본문·상태코드로 웹 요청과 응답 표현 | 무엇을 요청하고 응답할까? |

IP는 도착·순서·중복 방지를 보장하지 않는 최선형 전달 방식이다. TCP는 순서 번호, ACK(수신 확인), 재전송을 사용하며 흐름 제어와 혼잡 제어도 수행한다. 모든 통신이 반드시 성공한다는 뜻은 아니다.

## 2. TCP 3-way handshake

```text
클라이언트                     서버
    ─────── SYN ─────────────→
    ←────── SYN + ACK ────────
    ─────── ACK ─────────────→
            연결 성립 후 데이터 교환
```

## 3. HTTP 요청과 응답 예시

```http
GET /a.html HTTP/1.1
Host: localhost

```

```http
HTTP/1.1 200 OK
Content-Type: text/html

<h1>Hello</h1>
```

원문과 같은 구조 설명용 예시이며, 완전한 실제 HTTP 교환 전체를 재현한 것은 아니다. 헤더와 본문은 빈 줄로 구분한다.

| 메서드 / 상태 코드 | 의미 |
|---|---|
| GET | 자원 조회 |
| POST | 데이터 제출 등 |
| 200 | 성공 |
| 404 | 자원을 찾지 못함 |
| 500 | 서버 내부 오류 |

## 4. IP 주소와 포트 번호

IP 주소는 통신 대상의 네트워크 주소이고 포트는 그 장치에서 통신할 서비스의 끝점을 구분한다. 같은 서버에서 SSH 22번과 HTTP 80번을 함께 사용할 수 있다.

HTTP/1.1과 HTTP/2는 HTTP → TCP → IP 흐름으로 이해할 수 있다. HTTPS는 TLS 보안 계층을 사용한다. **HTTP/3는 TCP 대신 UDP 기반 QUIC를 사용한다.**

## 확인 문제

### Q1. 데이터 누락 확인·재전송·순서 처리를 담당하는 프로토콜은?

<details>
<summary>정답 확인하기</summary>

TCP. IP 자체는 도착이나 순서를 보장하지 않는다.

</details>

### Q2. TCP 연결 시작 순서를 작성하라.

<details>
<summary>정답 확인하기</summary>

SYN → SYN + ACK → ACK.

</details>

### Q3. IP 주소와 포트의 차이는?

<details>
<summary>정답 확인하기</summary>

IP는 통신 대상의 네트워크 주소, 포트는 서비스의 통신 끝점을 구분한다.

</details>

---

[전체 목차](README.md) · [이전 단원](05_Apache%EC%99%80_HTML_%EC%8B%A4%EC%8A%B5.md) · [다음 단원](07_SSH%EC%99%80_%EC%95%94%ED%98%B8%ED%99%94.md)
