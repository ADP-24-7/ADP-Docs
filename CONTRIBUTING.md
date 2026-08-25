# Contributing

## Documentation Principles

- Notion 초안을 그대로 복사하지 않습니다.
- 공식적으로 확인되지 않은 규제 내용을 현재 정책처럼 표현하지 않습니다.
- Experiment 결과는 검증 범위를 넘어 일반화하지 않습니다.
- Repository 내부 구현 상세는 해당 Service Repository에 둡니다.
- Secret 및 민감 데이터는 문서 예제에도 사용하지 않습니다.
- 모든 문서 변경은 Pull Request를 통해 Review합니다.

## Before Opening a Pull Request

```bash
npm ci
npm run typecheck
npm run build
```

## Content Status

문서 frontmatter의 `status` 값은 다음 중 하나를 사용합니다.

- `draft`
- `experimental`
- `stable`
- `deprecated`
