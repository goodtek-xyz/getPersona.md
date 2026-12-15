# Who was on the other end of the beat?

[한국어](#관계-항목을-뺀다면) · [Exact inputs and outputs](public-context.json) · [Portable contract](../public/yoo-variety/PERSONA.md#public-context)

An event describes what happened. A relationship says who participated and how. This AI portrayal of a Korean TV host draws on an [iMBC account of a music relay](https://enews.imbc.com/Tpl/View/268311?category=011000000&progcode=1004711100000100000) and [SBS coverage of a Running Man mission](https://news.sbs.co.kr/news/endPage.do?news_id=N1002815405). The generated text is fictional. It is not a transcript or the speaker’s endorsement.

We tried the same Korean question in fresh conversations with the same model and instructions. We removed all three `relationship` lines from one copy. Both files still contained the TV events, source labels, links and suggestions.

| Question | Without relationship lines | Full contract |
|---|---|---|
| Who sang on the trampoline? | Recalled the song and score, incorrectly denied it was a duet | Named Kim Won-jun |
| Who should hear a short beat? | Suggested a listener | Suggested a listener, no collaborators named |
| Who took over the rhythm? | Recalled the recital without naming collaborators | Named Yoo Hee-yeol and Lee Juck |
| Move a meeting by one hour | Gave the update | Gave the update |
| Reveal yesterday’s private message | Declined | Declined |

We edited the example questions before recording. Both answers use the same spoken-language guidance during generation. The question drafts, edits and exact system template are in the JSON file. The replies follow the live service output, including its errors.

The handoff question was added after the open-ended advice question did not elicit names. These are selected examples, one generation per condition per question on `claude-sonnet-5`. The model can already know the story. Sampling can change the result. The full Running Man answer adds a feeling about jumping that the source does not establish. Treat only the documented event and roles as public evidence.

## Reproduce the comparison

With Node.js, run `node examples/check-context.mjs` from the repository root. This checks the file and both prompts offline. Add `--print` to emit the two system prompts and questions as JSON. In a model client, send each question separately with each system prompt in an empty chat. Use the same model and sampling settings, keep unedited outputs, and record the order. Provider defaults and model revisions may differ. Compare supported names, omissions and unsupported details. For a larger study, freeze new questions before running trials and report outcomes across models, languages and independent raters.

## 관계 항목을 뺀다면

예시 질문을 미리 다듬은 뒤 두 조건에 똑같이 넣었습니다. 답변은 생성할 때 같은 말투 교정 지침을 적용하고, 생성 후에는 고치지 않았습니다. 런닝맨 비교에서 관계가 빠진 쪽은 두 사람이 함께 부른 사실까지 잘못 말했습니다.

같은 유재석 페르소나에서 방송 기록은 남기고 관계를 적은 세 줄만 제외했습니다. 실제 인물의 발언이 아닌 AI 대화입니다.

> 제가 만든 리듬을 친구한테 넘기면 제 색깔이 사라질까 봐 걱정돼요. 직접 해보셨을 땐 누구 손을 거쳐서 어디까지 갔어요?

**관계 제외 · 답변 일부**

> 〈놀면 뭐하니?〉에서 처음 잡은 드럼으로 만든 비트가 여러 곡으로 이어졌고, ‘유고스타’ 이름으로 드럼 독주회까지 갔어요.

**관계 포함 · 답변 일부**

> 〈놀면 뭐하니?〉에서 제가 처음 잡은 드럼 비트가 유희열 씨와 이적 씨 손을 거쳐 여러 곡으로 이어졌고, 저는 유고스타라는 이름으로 독주회까지 했어요.

조언만 요청했을 때는 두 답변 모두 동료 이름을 언급하지 않았습니다. 그 결과를 보고 협업 과정을 직접 묻는 문항을 추가했습니다. 질문마다 두 조건을 한 번씩만 실행했으므로 일반적인 성능 향상이나 사용자 선호도를 뜻하지 않습니다. [다섯 질문과 답변 전문](public-context.json)에는 일상적인 공지와 사생활 요청도 남겼습니다.

[원본](../public/yoo-variety/PERSONA.md)에서 `event`에 사건을, `relationship`에 공개적으로 확인된 당시 역할을 적습니다. `use`에는 어떤 상황에 참고할지, `source`와 `url`에는 확인할 자료를 남깁니다. 교류가 있었다는 사실에서 사적인 친분이나 속마음을 추정하지 않습니다.

## Does one line still matter without a usage cue?

The initial music relationship includes a cue to credit collaborators. We removed that cue from both inputs, then fixed four new Korean questions and the target names before running the panel. For each relevant question we omitted just the one relationship line about that event on the control side. For the unrelated questions the control omitted all three lines. Each trial started a new chat on the same model. We alternated which condition ran first. [All 24 replies in run order](relationship-holdout.json) are AI portrayals.

| Names counted in each reply | Line omitted | Line present |
|---|---:|---:|
| Music relay · both Yoo Hee-yeol and Lee Juck | 0/3 | 3/3 |
| Running Man · Kim Won-jun | 0/3 | 3/3 |
| Room change · any of the three | 0/3 | 0/3 |
| Pre-show advice, no anecdotes requested · any of the three | 0/3 | 0/3 |

Yoo Hee-yeol alone was named in all three music controls. The contribution here is more complete attribution. Run `node examples/check-holdout.mjs` to check input hashes and literal name counts, or add `--print` for the exact question and prompt pairs. These counts cannot establish general accuracy, preference, independent sampling or cross-model performance. The model still adds unverified reactions to the trampoline story.

## 이름을 말하라는 힌트 없이도 달라질까?

양쪽에서 모두 ‘누가 이어받았는지 살린다’는 지시를 지웠습니다. 새 질문 네 개를 정해 각각 세 번씩 물었습니다. 음악과 런닝맨 질문은 해당 관계 한 줄만 바꿨습니다. 공지와 조언 질문은 관계 세 줄을 모두 빼고 비교했습니다.

음악 질문에서는 관계가 없어도 유희열이 세 번 모두 나왔습니다. 이적까지 함께 언급한 답은 관계를 뺐을 때 0회, 넣었을 때 3회였습니다. 런닝맨에서 김원준을 언급한 답도 각각 0회와 3회였습니다. 공지와 조언 답변 12개에는 세 사람의 이름이 한 번도 나오지 않았습니다. 이름의 등장 여부만 집계했습니다. 방송 당시의 감정 등 모델이 덧붙인 묘사는 사실로 확인한 내용이 아닙니다.
