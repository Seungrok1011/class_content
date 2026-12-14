# [송신자] 자신의 개인키로 메시지에 서명한다
# 키 생성: ssh-keygen -t ed25519 -f test -N ""
from pathlib import Path
from cryptography.hazmat.primitives.serialization import load_ssh_private_key

# 파이썬 파일이 위치한 폴더
BASE_DIR = Path(__file__).resolve().parent

# 1. 송신자의 개인키 읽기
private_key = load_ssh_private_key(
    (BASE_DIR / "test").read_bytes(), password=None
)

# 2. 보낼 메시지 입력
message = input("보낼 메시지: ").encode("utf-8")

# 3. 개인키로 서명
signature = private_key.sign(message)
print("서명:", signature.hex())