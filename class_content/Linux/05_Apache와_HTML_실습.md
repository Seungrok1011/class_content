# Apache와 HTML 파일 실습

## 1. Ubuntu 웹 서버 준비

```bash
sudo apt update
sudo apt install apache2
sudo systemctl start apache2
systemctl status apache2
```

일반적인 Ubuntu Apache 기본 설정에서 웹 루트는 `/var/www/html/`이다. 실제 위치는 Apache의 `DocumentRoot` 설정에 따라 달라진다.

| 서버 파일 | 접속 URL 예 |
|---|---|
| `/var/www/html/a.html` | `http://localhost/a.html` |

## 2. cat과 리다이렉션

쓰기 권한이 있는 경우:

```bash
cd /var/www/html
cat > a.html
Hello Linux!
```

`Hello Linux!`를 입력하고 **Ctrl+D**를 눌러 입력을 끝낸다. `cat`은 입력을 출력하고 셸의 `>`가 출력을 파일로 보낸다.

| 기호 | 역할 |
|---|---|
| `>` | 파일에 출력 저장 (기존 내용 덮어쓰기) |
| `>>` | 파일 끝에 출력 추가 |

권한이 없다면 다음 명령으로 입력 후 Ctrl+D를 누른다.

```bash
sudo tee /var/www/html/a.html
```

`sudo cat > a.html`은 셸이 파일을 여는 권한까지 올리지 않으므로 실패할 수 있다. 예제는 실습 파일을 덮어쓸 수 있으니 기존 내용을 확인한다.

## 3. HTML 문서 예제

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>리눅스 실습</title>
</head>
<body>
  <h1>안녕하세요!</h1>
</body>
</html>
```

서버가 `text/html`로 보내면 브라우저의 HTML 파서는 일부 태그가 생략되어도 `html`, `head`, `body` 구조를 구성한다. 따라서 일반 글자도 보일 수 있다.

## 4. localhost

`localhost`는 접속하는 자기 자신을 의미한다. 보통 `127.0.0.1` 또는 `::1`로 연결된다. 다른 컴퓨터의 localhost는 그 컴퓨터 자신을 가리킨다. Windows와 WSL 사이의 접속은 포트 전달 설정의 영향을 받을 수 있다.

## 확인 문제

### Q1. cat > a.html에서 >의 역할은?

<details>
<summary>정답 확인하기</summary>

셸이 출력을 파일에 저장하며 기존 내용은 덮어쓴다. `>>`는 추가한다.

</details>

### Q2. sudo cat > a.html이 권한 오류를 낼 수 있는 이유는?

<details>
<summary>정답 확인하기</summary>

리다이렉션은 셸이 처리하므로 sudo cat만으로 셸의 파일 열기 권한이 상승하지 않는다. `sudo tee`를 사용할 수 있다.

</details>

### Q3. 다른 컴퓨터에서 localhost를 입력하면 내 Apache에 접속하는가?

<details>
<summary>정답 확인하기</summary>

아니다. 입력한 컴퓨터 자신을 가리킨다.

</details>

---

[전체 목차](README.md) · [이전 단원](04_%EC%9B%B9%EC%9D%98_%EA%B5%AC%EC%A1%B0%EC%99%80_%EB%A0%8C%EB%8D%94%EB%A7%81.md) · [다음 단원](06_TCP_IP_HTTP.md)
