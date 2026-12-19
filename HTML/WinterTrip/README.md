# Osaka → Nagoya | 겨울 여행

2026.12.26–2027.01.01 • 6박 7일 • 한국어 / 日本語

기존 배포본 v43의 일정을 복사한 독립 프로젝트입니다. 초대 링크를 따로 보관하세요. 링크로 열 수 있는 일정과 8월 영상은 docs/assets에 암호화해 넣었습니다. 링크 자체는 저장소에 포함하지 않습니다.

## GitHub Pages에 올리기

1. 압축을 풀고 README.md가 있는 폴더에서 시작합니다. 새 저장소를 쓰면 기존 Pages 설정을 유지할 수 있습니다.
2. 이 폴더의 내용을 저장소 루트에 올립니다. ZIP 자체를 올리면 페이지가 열리지 않습니다.
3. GitHub 저장소의 Settings → Pages → Deploy from a branch에서 main과 /docs를 선택하고 Save를 누릅니다.
4. 배포 주소에 접속해 기존 여행 초대 링크 전체를 붙여 넣고 열기를 누릅니다. 친구에게는 새 주소 끝에 기존 링크의 #부터 끝까지 덧붙여 비공개로 전달하면 입력 단계가 생략됩니다. 링크를 공개 README나 커밋에 넣지 마세요.

빈 원격 저장소를 만든 뒤 PowerShell에서 아래 명령을 사용할 수 있습니다. 마지막 세 줄은 실제 저장소 주소로 바꿔 실행하세요.

```powershell
git init -b main
git add .gitignore README.md docs server tools wrangler.jsonc
git status
git commit -m "Add Osaka Nagoya winter planner"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

이미 배포 중인 Pages 저장소의 하위 경로에 추가할 때는 docs 안의 파일과 assets 폴더를 통째로 원하는 하위 폴더에 복사하면 됩니다. 기존 Pages 설정을 바꿀 필요가 없습니다.

## 내 컴퓨터에서 확인

```powershell
python -m http.server 8080 --directory docs --bind 127.0.0.1
```

http://localhost:8080/ 에서 엽니다. HTML 파일을 더블클릭하면 데이터 파일을 읽을 수 없습니다. 지도, 날씨, 외부 번역은 인터넷이 필요합니다. 영상은 재생 버튼을 처음 누를 때 약 28MB를 내려받습니다.

## 두 가지 저장 방식

- GitHub Pages 단독 실행 시 일정 수정과 투표, 의견은 해당 브라우저에 저장됩니다. 브라우저 데이터를 삭제하면 변경 사항이 사라집니다. 각자 수정해도 기존 공유 사이트에는 영향을 주지 않습니다.
- 공동 편집은 server/worker.mjs와 wrangler.jsonc를 포함한 이 프로젝트 전체를 Cloudflare Workers에 배포하고 그 주소로 접속합니다. R2 사용이 가능한 계정과 Node.js가 필요합니다. 아래 명령은 새 버킷을 사용하는 경우입니다.

```powershell
npx wrangler login
npx wrangler r2 bucket create osaka-nagoya-winter
npx wrangler deploy
```

배포된 Worker 주소에 같은 초대 링크를 사용하세요. Worker가 /mode.json에서 공유 모드를 활성화합니다. GitHub Pages 주소는 계속 기기별 저장 모드입니다. 기존 사이트의 일정 수정분을 초기 일정으로 반영했고, 투표와 의견은 새로 시작합니다. 기존 친구들의 브라우저 식별자나 개인 체크 상태는 이전하지 않습니다. 공동 편집본의 데이터는 새 버킷에 저장됩니다.

## HTML, JavaScript, 영상 원본 편집

Node.js 22 이상으로 아래 명령을 실행하세요. 별도 패키지 설치는 필요 없습니다. 첫 명령을 실행한 뒤 입력창에 원래 초대 링크를 붙여 넣습니다.

```powershell
$env:TRIP_LINK = Read-Host "기존 초대 링크"
node tools/source.mjs unpack
```

- private/index.html에 배너가 포함된 HTML이, private/app.js에 전체 일정·장소 사진·프런트 코드가 복원됩니다.
- private/august.mp4는 8월 영상입니다. docs/style.css는 바로 편집할 수 있습니다.
- unpack은 원본을 보호하기 위해 같은 이름의 파일이 존재하면 중단됩니다. private 파일을 편집하고 다음 명령으로 다시 묶습니다.

```powershell
node tools/source.mjs pack
Remove-Item Env:TRIP_LINK
git add docs
git commit -m "Update winter trip"
git push
```

private 폴더는 Git에서 제외됩니다. 웹 업로드 시에도 직접 올리지 마세요. 링크를 아는 사람은 파일을 내려받아 볼 수 있으므로 공유 범위에 유의하세요.
