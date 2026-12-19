# WinterTrip · Firebase v45

기존 GitHub Pages 주소와 개인용 바로가기를 유지합니다. 이 파일은 v44 전용 업데이트입니다. 기존 docs/assets/august-1.bin, august-2.bin, style.css와 tools 폴더를 지우지 마세요.

## 설정 순서

1. https://console.firebase.google.com/ 에서 여행 전용 프로젝트를 만듭니다. 웹 앱(</>)을 등록합니다. 별도 Hosting은 필요 없습니다.
2. Authentication → Sign-in method에서 익명(Anonymous)을 사용 설정합니다.
3. Firestore Database → 데이터베이스 만들기에서 Standard, (default), 프로덕션 모드를 선택합니다. 위치는 서울이 편합니다. Realtime Database와 다른 제품입니다.
4. Firestore Database → 규칙(Rules) 탭에서 이 폴더의 firestore.rules 전체를 복사해 붙여 넣고 게시합니다. 이 규칙은 여행 전용 프로젝트 기준입니다. 기존의 다른 앱이 연결된 프로젝트의 규칙을 덮어쓰지 마세요. Git에 파일을 올리는 것만으로는 규칙이 게시되지 않습니다.
5. 프로젝트 설정 → 일반 → 내 앱 → SDK 설정 및 구성 → 구성(Config)에서 const firebaseConfig = { ... }; 부분을 docs/firebase-config.js의 같은 부분과 교체합니다. 맨 아래 export default firebaseConfig; 는 남겨둡니다. 관리용 서비스 계정 파일이나 비공개 키는 사용하지 않습니다.
6. 기존 HTML/WinterTrip 안에 덮어쓴 뒤 변경된 파일을 커밋하고 푸시합니다. GitHub Pages 설정은 그대로 둡니다.

~~~powershell
Set-Location C:\Users\jagem\class_content\HTML\WinterTrip
git add README.md firestore.rules docs/index.html docs/start.js docs/shared.js docs/firebase-config.js docs/mode.json docs/assets/trip.bin
git status
git commit -m "Connect WinterTrip to Firebase"
git push
~~~

## 확인

기존 개인용 주소를 PC와 휴대폰에서 각각 열고 친구들 의견에 짧은 글을 올립니다. 새로고침 없이 반대쪽에도 보이는지 확인하세요. 연결 오류가 나면 인증 방식, 규칙 게시, 웹 앱 설정값과 브라우저 콘솔을 점검합니다. 개발 중에는 python -m http.server 8080 --directory docs --bind 127.0.0.1 로 확인할 수 있습니다. 로컬 주소에도 개인용 주소의 # 이후 부분이 필요합니다.

## 데이터

- v44 ZIP의 초기 일정으로 시작합니다. 새로 저장하는 일정과 투표, 의견이 Firestore에 동기화됩니다. 기존 브라우저에만 저장한 편집 내역과 이전 사이트의 투표·댓글은 자동으로 옮기지 않습니다. 변경 전 개인 수정 내용을 복사해 두세요.
- Firebase가 브라우저별로 익명 계정을 발급합니다. 브라우저가 달라지거나 사이트 데이터를 삭제하면 새 사용자로 인식될 수 있습니다. 의견 삭제는 작성한 계정에서 가능합니다.
- 개인 준비물과 언어는 기기별 설정입니다. 사진과 영상은 GitHub Pages가 제공합니다. 서버에 저장한 변경 일정과 의견은 Firestore에 평문으로 저장됩니다. 이 프로젝트의 운영자와 같은 개인용 주소를 가진 친구들이 볼 수 있으니 민감한 정보는 올리지 마세요.
- 공개 저장소에는 개인용 주소와 private 폴더를 올리지 마세요. 기본 URL만으로는 새 브라우저에서 일정이 열리지 않습니다. 이미 접근한 탭은 세션 동안 접근을 유지합니다.
- 이 버전은 Cloudflare 설정을 사용하지 않습니다. 기존 tools/source.mjs로 원본을 풀 때는 비어 있는 private 폴더를 사용하세요. v44에서 풀어둔 원본을 다시 pack하면 Firebase 수정이 사라집니다.
