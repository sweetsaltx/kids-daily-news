// 사용법: node validate.js news/YYYY-MM-DD.json  (통과하면 news/latest.json을 갱신)
const fs = require('fs'), path = require('path'), f = process.argv[2], e = [];
const n = JSON.parse(fs.readFileSync(f, 'utf8')), T = (c, m) => { if (!c) e.push(m); }, str = (x, a, b) => typeof x === 'string' && x.trim().length >= a && x.length <= b;
T(/^\d{4}-\d{2}-\d{2}$/.test(n.date) && path.basename(f) === n.date + '.json', '날짜와 파일 이름이 다름');
T(Array.isArray(n.articles) && n.articles.length === 3, '기사는 3개');
(n.articles || []).forEach((a, i) => { const L = (a.body || []).join('').length; T(str(a.section, 1, 8) && str(a.headline, 5, 40), `기사 ${i} 제목·분야`); T(i === 0 ? L >= 250 && L <= 750 : L >= 80 && L <= 400, `기사 ${i} 길이 ${L}`); T(Array.isArray(a.words) && a.words.every((w) => str(w.w, 1, 12) && str(w.m, 2, 50)), `기사 ${i} 낱말`); T(a.source && str(a.source.name, 2, 40) && /^https:\/\//.test(a.source.url), `기사 ${i} 출처`); });
T(Array.isArray(n.quiz) && n.quiz.length === 3, '퀴즈는 3개');
(n.quiz || []).forEach((q, i) => { T(str(q.q, 5, 80) && str(q.why, 3, 120), `퀴즈 ${i} 글`); T(Array.isArray(q.choices) && q.choices.length === 4 && new Set(q.choices).size === 4 && Number.isInteger(q.a) && q.a >= 0 && q.a < 4, `퀴즈 ${i} 보기`); });
T(str(n.think, 10, 160), '생각해 보기'); T(!/<[a-z/]/i.test(JSON.stringify(n)), 'HTML 금지');
if (e.length) { console.error('실패\n' + e.join('\n')); process.exit(1); }
const lp = path.join(path.dirname(f), 'latest.json'); let old = ''; try { old = JSON.parse(fs.readFileSync(lp, 'utf8')).date; } catch (x) { /* 처음 */ }
if (n.date >= old) fs.writeFileSync(lp, JSON.stringify(n)); console.log('통과', n.date);
