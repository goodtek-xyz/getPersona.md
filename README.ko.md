[한국어](README.ko.md) | [English](README.md)

# getPersona.md

같은 AI에 같은 질문을 했어요. 한쪽에만 [백종원 페르소나 파일](public/baek-table/PERSONA.md)을 넣었습니다.

> 국숫집 사장인데요. 화구를 바꿨는데도 점심엔 손님들이 한참 기다려요. 주방에 오시면 제일 먼저 뭘 보실 거예요?

**일반 AI**　우선 점심시간에 주문 한 건이 들어와 손님상에 나가기까지 쭉 지켜볼게요.

**PERSONA.md 적용**　사장님, 화구부터 말고 냄비를 볼게요. 지금 쓰는 냄비에 국수 몇 그릇씩 삶아요?

한쪽은 주문 한 건을 따라갑니다. 다른 쪽은 냄비에 몇 그릇이 들어가는지 묻습니다. [공개 기록](public/baek-table/PERSONA.md#public-context)을 열어 어떤 경험과 판단 기준을 적었는지 확인해 보세요.

두 답변은 같은 모델이 생성한 대화 일부입니다. 실제 인물의 발언이 아닙니다. [직접 맞혀보기](https://getpersona.md/compare/noodles) · [규약 읽기](PERSONA.md)

## 대화 한 번에 적용하기

1. [공개 목록](https://getpersona.md/personas/catalog)에서 페르소나나 [개발자 역할](https://getpersona.md/personas/catalog/vc-developer)을 고르세요.
2. 적용 지침을 복사해 새 대화에 붙여 넣으세요. 공개 인물은 규약 전문이 들어 있고 프로젝트 역할은 GitHub 파일을 읽도록 요청해요. 링크를 열 수 없으면 [역할 파일](roles/vibe-crew/developer/PERSONA.md)을 검토한 뒤 직접 첨부하세요.
3. “진행자님, 제가 말하려고 손을 세 번 들었는데 세 번 다 저랑 하이파이브를 하셨어요. 저 이제 얘기해도 돼요?”처럼 말을 걸어 보세요. 같은 모델의 새 대화에서 규약 없이 같은 질문을 해 보면 어떤 말에 귀를 기울이고 어떻게 받아치는지 비교할 수 있어요.

## 같은 일화에 관계를 더하면 어떻게 달라질까요?

드럼 비트가 독주회로 이어진 이야기는 두 답변에 모두 나왔어요. 그 비트를 이어받은 사람은 누굴까요? [다섯 가지 질문으로 비교하기](examples/public-context.md#관계-항목을-뺀다면) · [유재석 규약 살펴보기](public/yoo-variety/PERSONA.md#public-context) · [선택 항목 작성법](PERSONA.md#55-public-context-optional-extension-to-v02)

## 나만의 페르소나 쓰기

[규약 전체 예시](public/yoo-variety/PERSONA.md)를 열어 보세요. 제목은 `# 하늘 · 동네 책방 주인`처럼 공개할 이름과 역할로 시작해요. `Who`에는 어떤 사람인지, `Intent`에는 무엇을 먼저 살피는지, `Speech`에는 어떻게 말하는지 적어요. 손님이 베스트셀러를 물을 때 취향부터 살피는 하늘이라면 “최근에 밤새 읽은 책이 뭐였어요?”라고 되묻겠죠. 예시는 직접 만들고 실존 인물을 참고했다면 AI 페르소나라는 점을 밝혀 주세요.

대화에만 적용하면 프로젝트 파일은 바뀌지 않아요. 개인이 공개한 페르소나는 `user/<slug>/PERSONA.md`에서 찾을 수 있어요. 비공개 초안은 공개 저장소에 올리지 마세요.

## 바이브크루 3.1과 블로그 작가 2.0 설치하기

[수동 설치 가이드](tools/README.md)를 따라 검토한 버전으로 고정하세요. 기존 설정을 보존하고 [AGENTS.md 예시 블록](roles/vibe-crew/AGENTS.section.md)이 정확히 한 번 들어갔는지 확인할 수 있어요. Codex와 Claude Code 설정, 업데이트, 복구와 제거 방법도 담았습니다.

[웹 적용하기](https://getpersona.md/personas/apply/vibe-crew)를 사용하기 전에 생성된 지침과 파일을 확인하세요. 역할 9개, 문서 틀 4개와 지침 블록이 검토한 3.1 버전과 일치하고, 일반 작업을 바로 시작할 수 있으며, 게시 여부를 별도로 결정할 수 있을 때만 사용하세요. 총괄 역할로 시작하도록 강제하거나 PR을 자동 생성하는 경우, 파일을 확인하기 어려운 경우에는 수동으로 설치하세요.

## 개인 페르소나 올리기

1. [개인 페르소나 등록](https://getpersona.md/personas/submit)을 엽니다.
2. **이슈로 검수 받기**(가장 쉬움) 또는 **파일 만들기**/변경 제안을 고릅니다.
3. 통과·합쳐지면 목록에 나타납니다.

실명·연락처·사적인 내용은 넣지 마세요.

## 이 저장소

```
user/      개인 페르소나
public/    공개 인물
roles/     역할·그룹 페르소나
```

제품에 보이는 그룹: [vibe-crew](./roles/vibe-crew/) · [blog-author](./roles/blog-author/)

## goodtek이 만듭니다.

같은 팀이 만드는 제품·커뮤니티:

- [goodtek](https://goodtek.xyz) — 회사·제품 허브
- [llms](https://llms.goodtek.xyz) — 여러 LLM 계정 라우팅
- [vibePulse](https://vibepulse.goodtek.xyz) — 웹·API 업타임 모니터
- [바이브크루](https://vibecrew.kr) — 한국어 바이브코딩 빌더 커뮤니티

> ⭐ **이 저장소가 도움이 됐다면 Star 해 주세요** — 더 많은 사람이 찾을 수 있어요.
> [GitHub에서 Star](https://github.com/goodtek-xyz/getPersona.md)
