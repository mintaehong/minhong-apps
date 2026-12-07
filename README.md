# 개인 앱 스튜디오

앱 소개, 사용자 지원, 개인정보 처리방침을 제공하는 한국어 정적 사이트입니다. React Router로 화면을 이동하고, 빌드할 때 각각의 주소에 정적 HTML과 메타데이터를 생성합니다.

## 실행 및 빌드

Node.js 22.18 이상과 npm이 필요합니다.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

Windows PowerShell에서 스크립트 실행 정책으로 npm이 막히면 위 명령의 `npm`을 `npm.cmd`로 실행합니다. 배포 산출물은 `dist/`에 생성됩니다.

## 공개 전에 설정할 항목

- `src/data/studio.ts`에서 스튜디오 표시 이름과 공통 문의 이메일을 관리합니다. 앱 설정의 `email`을 지정하면 해당 앱의 지원 및 개인정보 처리방침에서 그 주소를 사용합니다.
- 개인정보 처리방침은 각 앱의 `privacy.md`에서 관리합니다. 문서 안에 `{{contactEmail}}`을 쓰면 설정된 문의 이메일 링크가 그 위치에 표시됩니다.
- 실제 스크린샷을 추가하고, 스토어 주소가 확정되면 `appStoreUrl`, `googlePlayUrl`을 입력합니다. 해당 값이 있는 스토어의 버튼만 표시됩니다. 출시 후 `status`를 `released`로 바꿉니다.

## 앱 추가

1. `src/data/apps/<앱-ID>/` 폴더를 만들고 기존 앱의 `config.ts`, `faq.ts`, `privacy.md`를 복사해 수정합니다. 폴더 이름과 `id`를 같게 입력합니다. 사용할 수 있는 문자는 소문자 영문, 숫자, 하이픈입니다.
2. `public/images/apps/<앱-ID>/`에 이미지 파일을 넣고 설정의 `icon`과 `screenshots` 경로를 `/images/…` 형식으로 지정합니다. 스크린샷마다 화면의 내용을 설명하는 `alt`를 입력합니다.
3. 빌드하면 메인 카드와 `/apps/<앱-ID>`, `/support`, `/privacy` 하위 경로가 생성됩니다. 앱 데이터를 등록하는 별도의 목록 수정은 필요하지 않습니다.
4. 영문 페이지를 공개하려면 같은 앱 폴더에 `english.ts`와 `privacy.en.md`를 추가합니다. `english.ts`의 `screenshots`에 영문 이미지 경로와 대체 텍스트를 표시 순서대로 지정합니다. 두 파일을 추가한 앱은 `/en`의 앱 목록과 대응하는 영문 주소에 표시됩니다.

## Cloudflare Pages 배포

1. GitHub에 저장소를 푸시합니다. Cloudflare 대시보드의 **Workers & Pages**에서 **Pages** 프로젝트를 만들고 GitHub 저장소를 연결합니다.
2. 프로덕션 브랜치를 선택합니다. 루트 디렉터리는 저장소 루트, 빌드 명령은 `npm run build`, 산출물 디렉터리는 `dist`로 설정합니다. 필요하면 빌드 환경 변수 `NODE_VERSION=22`를 지정합니다.
3. 프로덕션 환경 변수 `SITE_URL`에 Cloudflare가 할당한 공개 HTTPS 주소를 설정합니다. 이 값은 canonical, Open Graph 절대 URL과 sitemap에 사용합니다. 미설정 시 Cloudflare의 `CF_PAGES_URL`을 사용합니다. 두 값이 없는 로컬 빌드의 sitemap에는 URL이 포함되지 않습니다.
4. 배포 후 브라우저에서 홈, 앱 소개, 지원, 개인정보 처리방침 URL을 각각 직접 열고 새로고침합니다. 잘못된 앱 주소에서는 404 페이지를 확인합니다. 이후 연결된 브랜치에 푸시하면 자동으로 재배포됩니다.

Cloudflare Pages는 등록 경로에 대응하는 `.html` 파일을 제공하고, 나머지 주소에는 생성된 `404.html`을 제공합니다. 서버, Pages Functions, 데이터베이스 없이 배포할 수 있습니다.

## Cloudflare Workers Static Assets 배포

Workers Builds에 GitHub 저장소를 연결했다면 Worker 이름은 `minhong-apps`, 루트 디렉터리는 저장소 루트, 빌드 명령은 `npm run build`, 배포 명령은 `npx wrangler deploy`로 설정합니다. 빌드 환경 변수 `SITE_URL`에는 대시보드에서 확인한 실제 공개 HTTPS 주소를 지정합니다.

루트의 `wrangler.jsonc`가 `dist`를 정적 자산으로 지정합니다. Wrangler는 이 설정을 읽어 기존 빌드 결과를 배포합니다. 확장자 없는 페이지 URL은 빌드된 HTML에 연결되고, 미등록 URL은 `404.html`과 HTTP 404를 반환합니다.

로컬에서 빌드 결과와 배포 설정을 검증합니다.

```sh
npm run build
npx wrangler deploy --dry-run
npx wrangler dev
```

- [Cloudflare Workers Static Assets 라우팅](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)
- [Cloudflare Workers Builds 설정](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

### Cloudflare Pages 참고 문서

- [Cloudflare Pages Git 연동](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Cloudflare Pages 빌드 설정](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Cloudflare Pages 경로 매핑과 404 처리](https://developers.cloudflare.com/pages/configuration/serving-pages/)
