from pathlib import Path
import json
import re

base = Path(__file__).resolve().parent
labels = [
    'Základ a mechanismus',
    'Klinický obraz a znaky',
    'Vyšetření a rozlišení',
    'Princip léčby a význam',
    'Zkoušková past',
]

def unescape_text(value: str) -> str:
    return value.replace('\\n', '\n').strip()

maps = {}
answer_map_path = base / 'answer-map.txt'
if answer_map_path.exists():
    for raw in answer_map_path.read_text(encoding='utf-8').splitlines():
        raw = raw.strip()
        if not raw or raw.startswith('#'):
            continue
        n, vals = raw.split(':', 1)
        maps[int(n)] = vals.split(',')

custom_answers = {}
answers_path = base / 'answers.txt'
if answers_path.exists():
    for raw in answers_path.read_text(encoding='utf-8').splitlines():
        raw = raw.strip()
        if not raw or raw.startswith('#'):
            continue
        n, *parts = raw.split('|')
        n = int(n)
        assert len(parts) == 3, f'answers.txt topic {n}: expected 3 answers, got {len(parts)}'
        custom_answers[n] = [unescape_text(p) for p in parts]

custom_summaries = {}
summaries_path = base / 'summaries.txt'
if summaries_path.exists():
    for raw in summaries_path.read_text(encoding='utf-8').splitlines():
        raw = raw.strip()
        if not raw or raw.startswith('#'):
            continue
        n, *parts = raw.split('|')
        n = int(n)
        assert len(parts) >= 2, f'summaries.txt topic {n}: expected >=2 bullets'
        custom_summaries[n] = [unescape_text(p) for p in parts]

lessons = {}
seen_questions = {}
bad_chars = re.compile(r'[\u00ad\u200b\u0400-\u04ff]')
word_counts = []
digit_topics = 0

for raw in (base / 'lessons.txt').read_text(encoding='utf-8').splitlines():
    raw = raw.strip()
    if not raw or raw.startswith('#'):
        continue
    n, *rest = raw.split('|')
    n = int(n)
    assert len(rest) == 8, f'lessons.txt topic {n}: expected 8 fields, got {len(rest)}'
    fields = [unescape_text(v) for v in rest[:5]]
    qs = [unescape_text(v) for v in rest[5:]]

    for chunk in fields + qs + custom_answers.get(n, []) + custom_summaries.get(n, []):
        if bad_chars.search(chunk):
            raise AssertionError(f'Topic {n} contains forbidden invisible/Cyrillic char: {chunk[:80]!r}')

    joined = ' '.join(fields)
    wc = len(joined.split())
    word_counts.append(wc)
    if re.search(r'\d', joined):
        digit_topics += 1

    if n in custom_summaries:
        summary = [{'label': f'Klíč {i+1}', 'text': text} for i, text in enumerate(custom_summaries[n])]
        if len(summary) == 5:
            summary = [{'label': labels[i], 'text': text} for i, text in enumerate(custom_summaries[n])]
    else:
        summary = [
            {
                'label': labels[i],
                'text': ' '.join(re.split(r'(?<=[.!?])\s+(?=[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ])', v)[: (2 if i in (0, 1, 2) else 1)]),
            }
            for i, v in enumerate(fields)
        ]

    quiz = []
    for j, q in enumerate(qs):
        norm_q = q.strip().lower()
        if norm_q in seen_questions:
            print(f'WARN: duplicate question in {n} and {seen_questions[norm_q]}: {q}')
        seen_questions[norm_q] = n
        if n in custom_answers:
            answer = custom_answers[n][j]
        else:
            indices = maps[n][j]
            answer = '\n\n'.join(labels[int(i)] + '\n' + fields[int(i)] for i in indices)
        quiz.append({'question': q, 'answer': answer})

    lessons[str(n)] = {
        'content': dict(zip(labels, fields)),
        'summary': summary,
        'quiz': quiz,
    }

assert len(lessons) == 83, f'Expected 83 lessons, got {len(lessons)}'
(base / 'lessons.js').write_text(
    'window.DERMA_LESSONS = ' + json.dumps(lessons, ensure_ascii=False, separators=(',', ':')) + ';\n',
    encoding='utf-8',
)

avg_w = sum(word_counts) / len(word_counts)
print(
    f'Built lessons.js: {len(lessons)} topics | words: total={sum(word_counts)}, '
    f'avg={avg_w:.1f}, min={min(word_counts)}, max={max(word_counts)} | '
    f'with_numbers={digit_topics}/{len(lessons)} ({digit_topics*100/len(lessons):.0f}%) | '
    f'custom_answers={len(custom_answers)}/{len(lessons)} | custom_summaries={len(custom_summaries)}/{len(lessons)}'
)
