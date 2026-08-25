# ADP-Docs

Financial Privacy Gateway의 공식 Documentation Portal 소스 저장소입니다.

이 저장소는 Notion의 작업 초안을 그대로 옮기는 공간이 아니라, 검토되어 외부 개발자, Reviewer, 운영 담당자에게 설명 가능한 Published Knowledge를 관리합니다.

## Tech Stack

- Docusaurus 3.10.2
- TypeScript
- MD / MDX
- Node.js 20 이상
- npm
- Docker + nginx 정적 서빙

## Local Development

```bash
npm install
npm start
```

## Production Build

```bash
npm run build
```

## Docker

```bash
docker compose up --build
```

기본 접속 주소:

```text
http://localhost:8080
```

## Repository Responsibility

ADP-Docs에 포함하는 내용:

- 제품 설명
- 공통 Concepts
- Cross-service Architecture
- 공통 Data Flow
- 공개 가능한 Security Architecture
- 공통 Contract 설명
- Usage Guide
- Operations Model
- Evidence Methodology
- Release Notes

ADP-Docs에 포함하지 않는 내용:

- Python 분석 코드, Jupyter Notebook, Raw Dataset
- Java, Frontend, Terraform 구현 코드
- Secret, Credential, 실제 개인정보
- 내부 전용 민감 설정

## Documentation Structure

```text
docs/
├── overview/
├── getting-started/
├── concepts/
├── architecture/
├── guides/
├── reference/
├── security/
├── operations/
├── evidence/
└── release-notes/
```

## Related Repositories

- ADP-BE: Java Gateway Runtime
- ADP-DA: Analysis / Evaluation / Artifact
- ADP-FE: Admin Web UI
- ADP-Infra: AWS / Terraform / Infrastructure

## Contribution

문서 기여 원칙은 [CONTRIBUTING.md](CONTRIBUTING.md)를 따릅니다. 모든 문서 변경은 PR Review를 거쳐 반영합니다.
