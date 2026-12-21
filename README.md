# 경혈도감 · Meridian Atlas

그림을 통해 경락과 경혈을 쉽고 직관적으로 익힐 수 있는 사전·검색·매일 추천 웹 앱입니다.

## 주요 기능
- **오늘의 추천 경락**: 날짜별 추천 경락 루틴, 핵심·연계 혈자리, 호흡 리듬 지압 타이머, 실천 체크 기록
- **그림 경혈 지도**: 6개 부위(안면·두피, 손·팔목, 목·어깨, 가슴·복부, 허리·다리, 무릎·발) 도해 위 혈점 단어·핀 클릭 시 상세 설명 팝업
- **경혈 사전 · 통합 검색**: 혈자리명·한자·국제 코드(LI4, GB20 등)·증상별 빠른 검색 및 즐겨찾기
- **맞춤 루틴 가이드**: 직장인·중년남성·중년여성·학생 TOP 10, 얼굴 V라인·림프 4단계, 손 지압 6선 & 손마사지 10가지

---

## GitHub Pages로 무료 배포하기 (자동 배포 설정 포함)

이 프로젝트에는 `.github/workflows/deploy.yml` 자동 배포 워크플로우와 상대 경로 설정(`base: './'`)이 이미 포함되어 있습니다.

### 방법 1) Git 명령어로 올리기 (권장)
1. GitHub에서 새 저장소(Repository)를 생성합니다. (예: `meridian-atlas`, Public 권장)
2. 압축을 푼 폴더에서 터미널을 열고 아래 명령어를 실행합니다:

```bash
git init
git add .
git commit -m "Initial commit: 경혈도감 앱"
git branch -M main
git remote add origin https://github.com/<본인아이디>/<저장소이름>.git
git push -u origin main
```

3. GitHub 저장소 상단 **Settings → Pages**로 이동합니다.
4. **Build and deployment → Source**를 **`GitHub Actions`**로 선택합니다.
5. 잠시 뒤 **Actions** 탭의 배포가 완료되면 `https://<본인아이디>.github.io/<저장소이름>/` 주소로 바로 접속할 수 있습니다!

### 방법 2) GitHub 웹에서 업로드하기
1. GitHub에서 새 저장소를 만듭니다.
2. **uploading an existing file** 클릭 후 압축을 푼 폴더 안의 파일들을 드래그해 업로드합니다.
   *(참고: 숨김 폴더 `.github/workflows/deploy.yml`도 함께 업로드해야 자동 배포가 동작합니다.)*
3. **Settings → Pages → Source**를 **`GitHub Actions`**로 변경합니다.

---

## 로컬 실행 방법

```bash
npm install
npm run dev
```

프로덕션 빌드:

```bash
npm run build
```
