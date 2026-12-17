'use strict';

/* Plan injected verbatim from ppl-plan.json; video map from verified YouTube oEmbed data. */
const PLAN = {"plan":{"title":"Six days of push, pull, legs, twice","version":"1.0","built":"2026-12-18","page":"https://files.instinct.com/avthih015pn8-six-days-of-push-pull-legs","daysPerWeek":6,"sessionMinutes":"55-75","goal":"Muscle and strength, with conditioning","assumptions":["Gym with barbell, dumbbells, cables and machines","Can already squat, bench, row and deadlift a bar, or will learn on light loads","No injury being worked around","Goal is muscle and strength with some conditioning (he did not name a goal)"]},"week":[{"day":"Mon","session":"Push A","detail":"Heavy bench, then shoulders and triceps"},{"day":"Tue","session":"Pull A","detail":"Pull-ups and rows for width"},{"day":"Wed","session":"Legs A","detail":"Squat, then hamstrings and calves"},{"day":"Thu","session":"Push B","detail":"Overhead press, incline, more shoulder volume"},{"day":"Fri","session":"Pull B","detail":"Deadlift, then back thickness and arms"},{"day":"Sat","session":"Legs B","detail":"Machine squat, single leg, glutes, calves"},{"day":"Sun","session":"Off","detail":"Walk or easy bike only. This day is what makes the other six work"}],"days":[{"id":"push-a-chest-led","label":"Day 1","title":"Push A, chest-led","note":"Press heavy while you are fresh. Rest 3 minutes between the bench sets.","exercises":[{"order":1,"name":"Barbell bench press","sets":4,"repRange":"5-8","perSide":false,"rir":"2","rest":"3 min","muscle":"Chest","cue":"Shoulder blades tucked, elbows 45-60 degrees from your sides, bar to the lower chest. Safeties or a spotter on the last set."},{"order":2,"name":"Seated dumbbell shoulder press","sets":3,"repRange":"8-12","perSide":false,"rir":"2","rest":"2 min","muscle":"Shoulders","cue":null},{"order":3,"name":"Incline dumbbell press","sets":3,"repRange":"8-12","perSide":false,"rir":"1-2","rest":"2 min","muscle":"Chest","cue":null},{"order":4,"name":"Cable lateral raise","sets":3,"repRange":"12-15","perSide":false,"rir":"1","rest":"60-90 s","muscle":"Side delts","cue":null},{"order":5,"name":"Overhead rope triceps extension","sets":3,"repRange":"10-15","perSide":false,"rir":"1","rest":"90 s","muscle":"Triceps","cue":null},{"order":6,"name":"Cable triceps pushdown","sets":2,"repRange":"12-15","perSide":false,"rir":"0-1","rest":"60 s","muscle":"Triceps","cue":null}]},{"id":"pull-a-width","label":"Day 2","title":"Pull A, width","note":"Pull with the elbows, not the hands. Full stretch at the top of every rep.","exercises":[{"order":1,"name":"Weighted pull-up or lat pulldown","sets":4,"repRange":"6-10","perSide":false,"rir":"2","rest":"3 min","muscle":"Back","cue":null},{"order":2,"name":"Barbell row or chest-supported row","sets":4,"repRange":"6-10","perSide":false,"rir":"2","rest":"3 min","muscle":"Back","cue":null},{"order":3,"name":"Seated cable row, neutral grip","sets":3,"repRange":"10-12","perSide":false,"rir":"1-2","rest":"2 min","muscle":"Back","cue":null},{"order":4,"name":"Face pull","sets":3,"repRange":"12-20","perSide":false,"rir":"1","rest":"60 s","muscle":"Rear delts","cue":null},{"order":5,"name":"Incline dumbbell curl","sets":3,"repRange":"8-12","perSide":false,"rir":"1","rest":"90 s","muscle":"Biceps","cue":null},{"order":6,"name":"Hammer curl","sets":3,"repRange":"10-15","perSide":false,"rir":"0-1","rest":"60 s","muscle":"Biceps","cue":null}]},{"id":"legs-a-squat","label":"Day 3","title":"Legs A, squat","note":"The hardest day of the week. Keep the squats two reps short of failure and the rest long.","exercises":[{"order":1,"name":"Back squat","sets":4,"repRange":"5-8","perSide":false,"rir":"2","rest":"3 min","muscle":"Quads","cue":"Brace before you descend, keep the bar over mid-foot, and squat only as deep as you can hold position."},{"order":2,"name":"Romanian deadlift","sets":3,"repRange":"8-10","perSide":false,"rir":"2","rest":"2-3 min","muscle":"Hamstrings","cue":"Push the hips back, keep the bar against the legs, stop where the hamstrings stretch."},{"order":3,"name":"Leg press","sets":3,"repRange":"10-12","perSide":false,"rir":"1-2","rest":"2 min","muscle":"Quads","cue":null},{"order":4,"name":"Seated or lying leg curl","sets":4,"repRange":"10-15","perSide":false,"rir":"1","rest":"90 s","muscle":"Hamstrings","cue":null},{"order":5,"name":"Standing calf raise","sets":4,"repRange":"8-12","perSide":false,"rir":"1","rest":"60-90 s","muscle":"Calves","cue":null},{"order":6,"name":"Hanging leg raise or ab wheel","sets":3,"repRange":"10-15","perSide":false,"rir":"1","rest":"60 s","muscle":"Abs","cue":null}]},{"id":"push-b-shoulder-led","label":"Day 4","title":"Push B, shoulder-led","note":"More total pressing than Day 1, lighter loads. Shoulders first, chest second.","exercises":[{"order":1,"name":"Standing overhead press, barbell or dumbbell","sets":4,"repRange":"6-10","perSide":false,"rir":"2","rest":"3 min","muscle":"Shoulders","cue":"Squeeze the glutes, keep the ribs down, and let the rep fail instead of the lower back taking it."},{"order":2,"name":"Incline barbell press","sets":4,"repRange":"8-12","perSide":false,"rir":"2","rest":"2-3 min","muscle":"Chest","cue":null},{"order":3,"name":"Machine chest press or dumbbell fly","sets":3,"repRange":"10-15","perSide":false,"rir":"1","rest":"90 s","muscle":"Chest","cue":null},{"order":4,"name":"Dumbbell lateral raise","sets":4,"repRange":"12-20","perSide":false,"rir":"1","rest":"60 s","muscle":"Side delts","cue":null},{"order":5,"name":"Parallel-bar dip or close-grip bench","sets":3,"repRange":"8-12","perSide":false,"rir":"1-2","rest":"2 min","muscle":"Triceps","cue":"Stop at parallel and add weight instead of depth."},{"order":6,"name":"Overhead cable triceps extension","sets":3,"repRange":"12-15","perSide":false,"rir":"1","rest":"60 s","muscle":"Triceps","cue":null}]},{"id":"pull-b-thickness","label":"Day 5","title":"Pull B, thickness","note":"One heavy pull from the floor, then rows. Stop the deadlift set when your back position changes.","exercises":[{"order":1,"name":"Trap-bar or conventional deadlift","sets":3,"repRange":"4-6","perSide":false,"rir":"3","rest":"3 min","muscle":"Back","cue":"Bar over mid-foot, take the slack out, end the set when your back position changes rather than when the bar stops moving."},{"order":2,"name":"Neutral-grip lat pulldown","sets":4,"repRange":"8-12","perSide":false,"rir":"2","rest":"2 min","muscle":"Back","cue":null},{"order":3,"name":"Chest-supported row, machine or T-bar","sets":3,"repRange":"8-12","perSide":false,"rir":"2","rest":"2 min","muscle":"Back","cue":null},{"order":4,"name":"Reverse pec-deck or rear-delt cable fly","sets":3,"repRange":"12-20","perSide":false,"rir":"1","rest":"60 s","muscle":"Rear delts","cue":null},{"order":5,"name":"Preacher or cable curl","sets":3,"repRange":"10-12","perSide":false,"rir":"1","rest":"90 s","muscle":"Biceps","cue":null},{"order":6,"name":"Dumbbell shrug","sets":3,"repRange":"10-15","perSide":false,"rir":"1","rest":"60 s","muscle":"Traps","cue":null}]},{"id":"legs-b-machine-and-single-leg","label":"Day 6","title":"Legs B, machine and single leg","note":"No barbell on your back today. Push the machines hard, they are safe to take close to failure.","exercises":[{"order":1,"name":"Hack squat or front squat","sets":4,"repRange":"8-12","perSide":false,"rir":"2","rest":"2-3 min","muscle":"Quads","cue":null},{"order":2,"name":"Hip thrust or 45° back extension","sets":3,"repRange":"8-12","perSide":false,"rir":"2","rest":"2 min","muscle":"Glutes","cue":null},{"order":3,"name":"Walking lunge or Bulgarian split squat","sets":3,"repRange":"10-12","perSide":true,"rir":"2","rest":"90 s","muscle":"Quads","cue":null},{"order":4,"name":"Leg extension","sets":3,"repRange":"12-15","perSide":false,"rir":"1","rest":"60-90 s","muscle":"Quads","cue":null},{"order":5,"name":"Seated calf raise","sets":4,"repRange":"12-20","perSide":false,"rir":"1","rest":"60 s","muscle":"Calves","cue":null},{"order":6,"name":"Cable crunch","sets":3,"repRange":"12-15","perSide":false,"rir":"1","rest":"60 s","muscle":"Abs","cue":null}]}],"warmup":["Five minutes of easy cardio on the bike, rower or skipping rope.","Ramp the first big lift: empty bar for 8, about half the working weight for 5, about three quarters for 3, then work sets.","One light set on the second exercise.","No static stretching before heavy sets."],"rirGuide":{"meaning":"Reps in reserve: how many clean reps were left when the weight was racked.","rules":["0-1 RIR on the last set of machine, cable and dumbbell work.","2-3 RIR on squats, deadlifts and free-weight pressing.","Never grind a squat or deadlift to failure without safeties."]},"progression":{"type":"double progression","steps":["Start at a load that puts you at the bottom of the rep range at the target RIR.","Each week, try to add one rep to each set at the same weight.","When you hit the top of the rep range on every set at the target RIR, add 2.5 kg to an upper-body lift or 5 kg to a lower-body lift, then drop back to the bottom of the range.","Log top-set weight and reps for every exercise."],"stallRule":"If you miss the bottom of the rep range twice in a row on the same exercise, take one set off that exercise for two weeks and keep the weight."},"deload":{"every":"6-8 weeks, or early if two lifts drop for two sessions, joints ache, or sleep and appetite go bad","how":"Same exercises and weights, half the sets, stop 4-5 reps short of failure."},"conditioning":[{"name":"Easy, twice a week","detail":"30-40 minutes on the bike or an incline treadmill at a talkable pace. After lifting, or on Sunday."},{"name":"Hard, once a week","detail":"6 x 2 minutes hard with 2 minutes easy, or 4 x 4 minutes hard with 3 minutes easy. Never the day before Legs A."},{"name":"Same-day order","detail":"Lift first, condition after. Six hours apart if you can split them."},{"name":"Extra, optional","detail":"8-10 minutes of sled pushes or farmer's carries at the end of a push or pull day."},{"name":"Cap","detail":"One hard conditioning session a week while strength is the goal."}],"formRisks":[{"lift":"Bench press","cue":"Elbows flared to 90 degrees and the bar bouncing off the chest. Tuck the shoulder blades, keep the elbows around 45-60 degrees from your sides, touch the lower chest, use safeties or a spotter on the last set."},{"lift":"Back squat","cue":"Lower back rounding before the legs are worked, or the knees caving in. Brace before you descend, bar over mid-foot, squat only as deep as you can hold position."},{"lift":"Deadlift","cue":"Jerking the bar off the floor with a soft back. Bar over mid-foot, take the slack out, end the set when your back position changes."},{"lift":"Overhead press","cue":"Leaning back to finish the rep. Squeeze the glutes, keep the ribs down, let the rep fail instead of the lower back."},{"lift":"Romanian deadlift","cue":"Rounding to get lower. Push the hips back, bar against the legs, stop where the hamstrings stretch."},{"lift":"Dips","cue":"Sinking below parallel when the shoulders complain. Stop at parallel and add weight instead of depth."}],"weeklySets":{"Back":21,"Quads":17,"Chest":14,"Triceps":11,"Biceps":9,"Calves":8,"Shoulders":7,"Side delts":7,"Hamstrings":7,"Rear delts":6,"Abs":6,"Traps":3,"Glutes":3},"sources":[{"label":"Schoenfeld, Ogborn & Krieger, weekly volume (2017)","href":"https://pubmed.ncbi.nlm.nih.gov/27433992/"},{"label":"Pelland et al., volume and frequency dose-response (2025)","href":"https://link.springer.com/article/10.1007/s40279-025-02344-w"},{"label":"Schoenfeld, Grgic & Krieger, frequency (2019)","href":"https://www.tandfonline.com/doi/full/10.1080/02640414.2018.1555906"},{"label":"Grgic et al., strength frequency (2018)","href":"https://link.springer.com/article/10.1007/s40279-018-0872-x"},{"label":"Refalo et al., proximity to failure (2023, 2024)","href":"https://link.springer.com/article/10.1007/s40279-024-02069-2"},{"label":"Schoenfeld et al., low versus high loads (2017)","href":"https://pubmed.ncbi.nlm.nih.gov/28834797/"},{"label":"Schoenfeld et al., rest intervals (2016)","href":"https://pubmed.ncbi.nlm.nih.gov/26605807/"},{"label":"Pallares et al., range of motion (2021)","href":"https://onlinelibrary.wiley.com/doi/full/10.1111/sms.14006"},{"label":"Nunes et al., exercise order (2021)","href":"https://onlinelibrary.wiley.com/doi/10.1080/17461391.2020.1733672"},{"label":"Kassiano et al., exercise variation (2022)","href":"https://pubmed.ncbi.nlm.nih.gov/35438660/"},{"label":"Wilson et al., concurrent training (2012)","href":"https://pubmed.ncbi.nlm.nih.gov/22002517/"}],"disclaimer":"Not medical or rehab advice."};
const VIDEOS = {"Barbell bench press":{"id":"JvOJdUtx6UQ","channel":"megsquats"},"Seated dumbbell shoulder press":{"id":"rO_iEImwHyo","channel":"Max Euceda"},"Incline dumbbell press":{"id":"gl8H4QLXKTo","channel":"Buff Dudes Workouts"},"Cable lateral raise":{"id":"BGw_YA3KiHs","channel":"Leo Fanner"},"Overhead rope triceps extension":{"id":"IaJWPqP-Bjo","channel":"Renaissance Periodization"},"Cable triceps pushdown":{"id":"qHDrQglWgS4","channel":"Buff Dudes Workouts"},"Weighted pull-up or lat pulldown":{"id":"5joIx-VL2XI","channel":"Austin Dunham"},"Barbell row or chest-supported row":{"id":"T3N-TO4reLQ","channel":"ATHLEAN-X™"},"Seated cable row, neutral grip":{"id":"sP_4vybjVJs","channel":"Mind Pump TV"},"Face pull":{"id":"0Po47vvj9g4","channel":"PureGym"},"Incline dumbbell curl":{"id":"DCe8f6vMe9A","channel":"ATHLEAN-X™"},"Hammer curl":{"id":"BRVDS6HVR9Q","channel":"Buff Dudes Workouts"},"Back squat":{"id":"my0tLDaWyDU","channel":"Squat University"},"Romanian deadlift":{"id":"_oyxCn2iSjU","channel":"Jeff Nippard"},"Leg press":{"id":"B6rGDcfyPto","channel":"Renaissance Periodization"},"Seated or lying leg curl":{"id":"Orxowest56U","channel":"Renaissance Periodization"},"Standing calf raise":{"id":"SVtg-1loH4c","channel":"Colossus Fitness"},"Hanging leg raise or ab wheel":{"id":"Pr1ieGZ5atk","channel":"ATHLEAN-X™"},"Standing overhead press, barbell or dumbbell":{"id":"wJlKUo2-P4o","channel":"Alan Thrall (Untamed Strength)"},"Incline barbell press":{"id":"SrqOu55lrYU","channel":"ScottHermanFitness"},"Machine chest press or dumbbell fly":{"id":"SUdQ1roIWz0","channel":"Renaissance Periodization"},"Dumbbell lateral raise":{"id":"n5dsI9qQXwY","channel":"Renaissance Periodization"},"Parallel-bar dip or close-grip bench":{"id":"vi1-BOcj3cQ","channel":"ATHLEAN-X™"},"Overhead cable triceps extension":{"id":"u4sEGN7FlzQ","channel":"Leo Fanner"},"Trap-bar or conventional deadlift":{"id":"VL5Ab0T07e4","channel":"Jeff Nippard"},"Neutral-grip lat pulldown":{"id":"E1FK9APxk54","channel":"Seriously Strong Training"},"Chest-supported row, machine or T-bar":{"id":"yPis7nlbqdY","channel":"Renaissance Periodization"},"Reverse pec-deck or rear-delt cable fly":{"id":"dC7jhEk-29A","channel":"Colossus Fitness"},"Preacher or cable curl":{"id":"7v7uldi1eLU","channel":"Mind Pump TV"},"Dumbbell shrug":{"id":"cJRVVxmytaM","channel":"ScottHermanFitness"},"Hack squat or front squat":{"id":"4cxt_Tldugw","channel":"Renaissance Periodization"},"Hip thrust or 45° back extension":{"id":"L1qG25DhAk4","channel":"Physio REHAB"},"Walking lunge or Bulgarian split squat":{"id":"hPlKPjohFS0","channel":"Squat University"},"Leg extension":{"id":"ljO4jkwv8wQ","channel":"Jeff Nippard"},"Seated calf raise":{"id":"6O5hh1rBtx8","channel":"Colossus Fitness"},"Cable crunch":{"id":"QR3vANGukK8","channel":"Leo Fanner"}};

/* Machine, cable and isolation movements take the fat-loss adjustment. */
const MACHINE = {
  'push-a-chest-led': [4, 5, 6],
  'pull-a-width': [3, 4, 5, 6],
  'legs-a-squat': [3, 4, 5],
  'push-b-shoulder-led': [3, 4, 6],
  'pull-b-thickness': [2, 3, 4, 5, 6],
  'legs-b-machine-and-single-leg': [4, 5, 6]
};
const ADJ = { reps: '12-20', rir: '1' };
const STORE_KEY = 'ppl.v1';
const WEEK_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const pad2 = (n) => (n < 10 ? '0' + n : '' + n);
const ymd = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function startOfWeek(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}
const todayIdx = () => (new Date().getDay() + 6) % 7;
const weekKey = () => ymd(startOfWeek(new Date()));
const sessionKey = (id) => weekKey() + '|' + id;
const isMachine = (id, order) => (MACHINE[id] || []).indexOf(order) > -1;

const dayById = (id) => PLAN.days.filter((d) => d.id === id)[0] || null;
const dayTotalSets = (day) => day.exercises.reduce((a, e) => a + e.sets, 0);

function restSeconds(s) {
  if (!s) return 90;
  const nums = (String(s).match(/\d+/g) || []).map(Number);
  if (!nums.length) return 90;
  let v = nums.length > 1 ? (nums[0] + nums[1]) / 2 : nums[0];
  if (/min/i.test(s)) v *= 60;
  return Math.max(15, Math.round(v / 5) * 5);
}
function clockOf(sec) {
  return Math.floor(sec / 60) + ':' + pad2(sec % 60);
}

/* ---------------- state ---------------- */
const blank = () => ({ v: 1, sets: {}, weights: {}, done: {}, timer: null });
let state = blank();
try {
  const raw = localStorage.getItem(STORE_KEY);
  if (raw) state = Object.assign(blank(), JSON.parse(raw));
} catch (e) { state = blank(); }
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
}

function setsOf(day) {
  const k = sessionKey(day.id);
  if (!state.sets[k]) state.sets[k] = {};
  const m = state.sets[k];
  day.exercises.forEach((ex) => {
    const cur = m[ex.order];
    const arr = [];
    for (let i = 0; i < ex.sets; i++) {
      const c = Array.isArray(cur) ? cur[i] : null;
      if (c && typeof c === 'object') arr.push({ w: c.w == null ? '' : c.w, r: c.r == null ? '' : c.r, d: !!c.d });
      else arr.push({ w: '', r: '', d: !!c });
    }
    m[ex.order] = arr;
  });
  return m;
}
function dayProgress(day) {
  const m = setsOf(day);
  let done = 0, total = 0;
  day.exercises.forEach((ex) => { m[ex.order].forEach((s) => { total++; if (s.d) done++; }); });
  return { done: done, total: total };
}
function isDayDone(day) {
  const p = dayProgress(day);
  return !!state.done[sessionKey(day.id)] || (p.total > 0 && p.done === p.total);
}
function volumeOf(day) {
  const m = setsOf(day);
  let v = 0;
  day.exercises.forEach((ex) => m[ex.order].forEach((s) => {
    const w = Number(s.w), r = Number(s.r);
    if (s.d && isFinite(w) && isFinite(r)) v += w * r;
  }));
  return Math.round(v);
}
function lastSetOf(name, idx) {
  const log = weightLog(name).filter((e) => e.sets && e.sets[idx] && Number(e.sets[idx].w) > 0);
  return log.length ? Number(log[0].sets[idx].w) : null;
}
function saveSetWeights(day) {
  const m = setsOf(day);
  day.exercises.forEach((ex) => {
    const done = m[ex.order].filter((s) => s.d);
    if (!done.length) return;
    const top = done.reduce((a, s) => (Number(s.w) > Number(a.w) ? s : a), done[0]);
    if (!Number(top.w)) return;
    const list = weightLog(ex.name);
    const entry = { w: Number(top.w), ts: Date.now(), sets: m[ex.order].map((s) => ({ w: s.w, r: s.r })) };
    if (list[0] && Date.now() - list[0].ts < SESSION_GAP) list[0] = entry;
    else list.unshift(entry);
    state.weights[ex.name] = list.slice(0, 60);
  });
  save();
}

const SESSION_GAP = 8 * 3600 * 1000;
function weightLog(name) {
  return Array.isArray(state.weights[name]) ? state.weights[name].slice().sort((a, b) => b.ts - a.ts) : [];
}
function latestWeight(name) {
  const l = weightLog(name);
  return l.length ? l[0] : null;
}
function lastSessionWeight(name) {
  const prev = weightLog(name).filter((e) => e.ts <= Date.now() - SESSION_GAP)[0];
  if (!prev) return null;
  const days = Math.round((Date.now() - prev.ts) / 86400000);
  let when = 'last session';
  if (days <= 1) when = 'yesterday';
  else if (days < 7) when = days + ' days ago';
  else if (days < 14) when = 'last week';
  else when = Math.round(days / 7) + ' weeks ago';
  return { w: prev.w, when: when };
}
function logWeight(name, w) {
  const n = Number(w);
  if (!isFinite(n) || n <= 0) return;
  const list = weightLog(name);
  const top = list[0];
  if (top && Date.now() - top.ts < SESSION_GAP) list[0] = { w: n, ts: Date.now() };
  else list.unshift({ w: n, ts: Date.now() });
  state.weights[name] = list.slice(0, 60);
  save();
}

/* ---------------- rest timer ---------------- */
let ticker = null;
let timerSig = '';

function remainingMs() {
  const t = state.timer;
  if (!t) return 0;
  return t.paused ? Math.max(0, t.remaining) : Math.max(0, t.endsAt - Date.now());
}
function fmtClock(ms) {
  const s = Math.ceil(ms / 1000);
  return Math.floor(s / 60) + ':' + pad2(s % 60);
}
function startRest(sec, label) {
  state.timer = { endsAt: Date.now() + sec * 1000, total: sec, label: label, paused: false, remaining: sec * 1000, done: false };
  save(); paintTimer(true); ensureTicker();
}
function togglePause() {
  const t = state.timer;
  if (!t) return;
  if (t.paused) { t.endsAt = Date.now() + t.remaining; t.paused = false; }
  else { t.remaining = Math.max(0, t.endsAt - Date.now()); t.paused = true; }
  save(); paintTimer(true); ensureTicker();
}
function addRest(sec) {
  const t = state.timer;
  if (!t) return;
  if (t.paused) t.remaining = Math.max(0, t.remaining) + sec * 1000;
  else t.endsAt += sec * 1000;
  t.total += sec; t.done = false;
  save(); paintTimer(true);
}
function skipRest() {
  state.timer = null;
  save(); paintTimer(true);
  if (ticker) { clearInterval(ticker); ticker = null; }
}

let actx = null;
function beep(times) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    actx = actx || new AC();
    for (let i = 0; i < (times || 1); i++) {
      const t0 = actx.currentTime + i * 0.22;
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(760, t0);
      o.frequency.exponentialRampToValueAtTime(980, t0 + 0.12);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);
      o.connect(g); g.connect(actx.destination);
      o.start(t0); o.stop(t0 + 0.55);
    }
  } catch (e) {}
}
function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

function ensureTicker() {
  if (ticker) return;
  ticker = setInterval(() => {
    const t = state.timer;
    if (!t) { clearInterval(ticker); ticker = null; return; }
    if (!t.paused && remainingMs() <= 0 && !t.done) {
      t.done = true; save(); beep(2); buzz([0, 140, 90, 140]); paintTimer(true);
    }
    updateClock();
  }, 250);
}

function paintTimer(force) {
  const bar = document.getElementById('timerbar');
  if (!bar) return;
  const t = state.timer;
  document.body.classList.toggle('has-timer', !!t);
  if (!t) { bar.hidden = true; bar.innerHTML = ''; timerSig = ''; return; }
  const sig = [t.label, t.paused, t.done, t.total].join('~');
  if (force || sig !== timerSig) {
    timerSig = sig;
    bar.hidden = false;
    const PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5.5" width="3.4" height="13" rx="1.2"/><rect x="13.6" y="5.5" width="3.4" height="13" rx="1.2"/></svg>';
    const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5.4v13.2L19 12z"/></svg>';
    const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';
    bar.innerHTML = '<div class="inner">' +
      '<div class="clock" id="clock">' + (t.done ? '0:00' : fmtClock(remainingMs())) + '</div>' +
      '<div class="lab"><b>' + (t.done ? 'Rest over' : esc(t.label)) + '</b>' + (t.paused ? 'paused' : 'rest timer') + '</div>' +
      (t.done
        ? '<button class="tbtn wide" data-act="timer-skip">Done</button>'
        : '<button class="tbtn" data-act="timer-add">+30</button>' +
          '<button class="tbtn icon" data-act="timer-pause" aria-label="' + (t.paused ? 'Resume' : 'Pause') + '">' + (t.paused ? PLAY : PAUSE) + '</button>' +
          '<button class="tbtn icon" data-act="timer-skip" aria-label="Skip rest">' + X + '</button>') +
    '</div>';
  }
  const inner = bar.firstElementChild;
  if (inner) {
    const h = Math.round(inner.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty('--timer-h', h + 'px');
  }
  updateClock();
}
function updateClock() {
  const t = state.timer;
  const c = document.getElementById('clock');
  if (!c || !t) return;
  const ms = remainingMs();
  c.textContent = t.done ? '0:00' : fmtClock(ms);
  c.classList.toggle('zero', ms <= 0);
}

let toastTimer = null;
function toast(msg) {
  const old = document.querySelector('.toast');
  if (old) old.remove();
  const n = document.createElement('div');
  n.className = 'toast';
  n.textContent = msg;
  document.body.appendChild(n);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { if (n.parentNode) n.remove(); }, 2300);
}

/* ---------------- pieces ---------------- */
const ICON = {
  train: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/></svg>',
  week: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3.5"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/></svg>',
  notes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h8l4 4v13a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1z"/><path d="M14 3.5v4.5h4.5M9 12.5h6M9 16h4"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>',
  tick: '<svg viewBox="0 0 24 24"><path d="M5 13l4.5 4.5L19 7"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/></svg>',
  hist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>',
  lib: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  body: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.4"/><path d="M12 8v7M7.5 10.5 12 9l4.5 1.5M12 15l-3 5.5M12 15l3 5.5"/></svg>'
};

const GRAD_DEF = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
  '<linearGradient id="mintgrad" x1="0" y1="0" x2="1" y2="1">' +
  '<stop offset="0%" stop-color="#45D9C0"/><stop offset="100%" stop-color="#7CF0BB"/>' +
  '</linearGradient></defs></svg>';

function ring(pct, size, stroke, inner) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.max(0, Math.min(1, pct)));
  return '<div class="ring" style="width:' + size + 'px;height:' + size + 'px">' +
    '<svg width="' + size + '" height="' + size + '">' +
      '<circle class="track" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '"/>' +
      '<circle class="fill" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
    '</svg>' +
    '<div class="val"><span>' + (inner == null ? Math.round(pct * 100) + '<small>%</small>' : inner) + '</span></div>' +
  '</div>';
}

function videoRow(ex) {
  const v = VIDEOS[ex.name];
  if (!v || !v.id) return '';
  return '<a class="vid" href="https://www.youtube.com/watch?v=' + esc(v.id) + '" target="_blank" rel="noopener noreferrer" aria-label="Watch how to do ' + esc(ex.name) + ' on YouTube">' +
    '<span class="th">' +
      '<img src="https://i.ytimg.com/vi/' + esc(v.id) + '/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">' +
      '<span class="pl"><span>' + ICON.play + '</span></span>' +
    '</span>' +
    '<span class="vt"><b>How to do it</b><span>' + esc(v.channel) + ' · YouTube</span></span>' +
    '<span class="arw">' + ICON.arrow + '</span>' +
  '</a>';
}

/* ---------------- views ---------------- */
function renderNav(active) {
  const items = [['#/', 'home', 'Home'], ['#/history', 'hist', 'History'], ['#/exercises', 'lib', 'Exercises'], ['#/body', 'body', 'Body'], ['#/notes', 'notes', 'Notes']];
  document.getElementById('nav').innerHTML = '<div class="inner">' + items.map((it) =>
    '<a href="' + it[0] + '" class="' + (active === it[1] ? 'on' : '') + '"' + (active === it[1] ? ' aria-current="page"' : '') + '>' + ICON[it[1]] + '<span>' + it[2] + '</span></a>'
  ).join('') + '</div>';
}

function renderTrain() {
  const ti = todayIdx();
  const today = ti < 6 ? PLAN.days[ti] : null;
  const now = new Date();
  const dateLine = now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

  let html = GRAD_DEF;

  html += '<header class="top"><div>' +
    '<p class="date">' + esc(dateLine) + '</p>' +
    '<h1 class="display">Your <em>week</em></h1>' +
  '</div></header>';

  if (today) {
    const p = dayProgress(today);
    const pct = p.total ? p.done / p.total : 0;
    const parts = today.title.split(', ');
    const dayHTML = parts.length > 1 ? esc(parts[0]) + ', <em>' + esc(parts.slice(1).join(', ')) + '</em>' : esc(today.title);
    html += '<section class="hero"><div class="hero-in"><span class="orb"></span>' +
      '<div class="hero-body">' +
        '<div class="lbl">Today · ' + esc(WEEK_LABELS[ti]) + '</div>' +
        '<div class="day">' + dayHTML + '</div>' +
        '<div class="meta">' + today.exercises.length + ' exercises · ' + p.total + ' sets' + (p.done ? ' · ' + p.done + ' done' : '') + '</div>' +
        '<ul class="exlist">' + today.exercises.map((ex) =>
          '<li><span class="dot"></span>' + esc(ex.name) + '</li>').join('') + '</ul>' +
        '<a class="go" href="#/day/' + today.id + '">' + (isDayDone(today) ? 'Open session' : p.done ? 'Continue session' : 'Start session') + ICON.chev + '</a>' +
      '</div>' +
      '<div class="hero-ring">' + ring(pct, 74, 6, p.done ? p.done + '<small>/' + p.total + '</small>' : null) + '</div>' +
    '</div></section>';
  } else {
    html += '<section class="hero"><div class="hero-in"><span class="orb"></span>' +
      '<div class="hero-body">' +
        '<div class="lbl">Today · Sunday</div>' +
        '<div class="day">Rest <em>day</em></div>' +
        '<div class="meta">Nothing to lift. Walk or easy bike only.</div>' +
        '<ul class="exlist"><li><span class="dot"></span>' + esc(PLAN.week[6].detail) + '</li></ul>' +
        '<a class="go" href="#/week">See the whole week' + ICON.chev + '</a>' +
      '</div>' +
    '</div></section>';
  }

  // week stats
  let daysDone = 0, setsLogged = 0, volume = 0;
  PLAN.days.forEach((d) => {
    if (isDayDone(d)) daysDone++;
    const pr = dayProgress(d);
    setsLogged += pr.done;
    volume += volumeOf(d);
  });
  html += '<section class="sec" style="margin-top:18px"><div class="statgrid">' +
    '<div class="sg"><b>' + daysDone + '<span>/6</span></b><i>Days done</i></div>' +
    '<div class="sg"><b>' + setsLogged + '</b><i>Sets logged</i></div>' +
    '<div class="sg"><b>' + (volume >= 1000 ? Math.round(volume / 100) / 10 + '<span>k</span>' : volume) + '</b><i>Kg lifted</i></div>' +
  '</div></section>';

  html += '<section class="sec"><div class="sec-h"><h2>The six days</h2><span class="aside">' + esc(PLAN.week[6].session) + ' Sunday</span></div><div class="rows">';
  PLAN.days.forEach((day, i) => {
    const p = dayProgress(day);
    const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;
    const done = isDayDone(day);
    const names = day.exercises.map((ex) => ex.name.split(' or ')[0].split(',')[0]).join(' · ');
    html += '<button class="dayrow' + (i === ti ? ' today' : '') + (done ? ' done' : '') + '" data-act="open-day" data-id="' + day.id + '">' +
      '<span class="dhead">' +
        '<span class="dow">' + WEEK_LABELS[i] + '</span>' +
        '<span class="ttl">' + esc(day.title) + '</span>' +
        (done ? '<span class="badge-done">Done</span>' : p.done ? '<span class="badge-part">' + p.done + '/' + p.total + '</span>' : '') +
      '</span>' +
      '<span class="dnames">' + esc(names) + '</span>' +
      '<span class="prog"><i style="width:' + pct + '%"></i></span>' +
    '</button>';
  });
  html += '</div></section>';
  html += '<p class="foot">' + esc(PLAN.week[6].detail) + '</p>';
  return html;
}

function renderSession(day) {
  const pos = PLAN.days.findIndex((d) => d.id === day.id);
  const p = dayProgress(day);
  const done = isDayDone(day);
  const pct = p.total ? p.done / p.total : 0;

  let html = GRAD_DEF +
    '<div class="shead">' +
      '<button class="back" data-act="back" aria-label="Back">' + ICON.back + '</button>' +
      '<div class="t"><div class="k">' + esc(day.label) + ' · ' + esc(WEEK_LABELS[pos]) + '</div><div class="n">' + esc(day.title) + '</div></div>' +
      ring(pct, 46, 4, '<span style="font-size:9.5px;letter-spacing:-0.03em">' + p.done + '/' + p.total + '</span>') +
      '<div class="barline"><i style="width:' + (pct * 100) + '%"></i></div>' +
    '</div>';

  if (day.note) html += '<p class="note">' + esc(day.note) + '</p>';

  html += '<details class="warm"><summary>Warm-up<span class="plus">+</span></summary><ul>' +
    PLAN.warmup.map((w) => '<li>' + esc(w) + '</li>').join('') + '</ul></details>';

  day.exercises.forEach((ex) => {
    const sets = setsOf(day)[ex.order];
    const machine = isMachine(day.id, ex.order);
    const reps = machine ? ADJ.reps : ex.repRange;
    const rir = machine ? ADJ.rir : ex.rir;
    const allDone = sets.length > 0 && sets.every((s) => s.d);
    const prev = lastSessionWeight(ex.name);

    html += '<article class="ex' + (allDone ? ' done' : '') + '" data-card="' + ex.order + '">' +
      '<div class="h">' +
        '<div class="idx">' + ex.order + '</div>' +
        '<div class="nm">' + esc(ex.name) + (ex.perSide ? ' <span style="color:#78818F;font-weight:500;font-size:12px">each side</span>' : '') + '</div>' +
        '<div class="mus">' + esc(ex.muscle) + '</div>' +
      '</div>' +
      '<div class="stats">' +
        '<div class="stat"><div class="v">' + ex.sets + '</div><div class="k">sets</div></div>' +
        '<div class="stat hl"><div class="v">' + esc(reps) + '</div><div class="k">reps</div></div>' +
        '<div class="stat"><div class="v">' + esc(rir) + '</div><div class="k">RIR</div></div>' +
        '<div class="stat"><div class="v">' + esc(ex.rest) + '</div><div class="k">rest</div></div>' +
      '</div>' +
      (machine ? '<div class="adjust">Adjusted for fat loss · the plan had ' + esc(ex.repRange) + ' reps at ' + esc(ex.rir) + ' RIR</div>' : '') +
      videoRow(ex) +
      (ex.cue ? '<div class="cue"><b>Form</b>' + esc(ex.cue) + '</div>' : '') +
      (prev ? '<div class="guide"><div class="gl"><span class="k">Last time</span><b>' + prev.w + ' kg</b><span class="w">' + esc(prev.when) + '</span></div>' +
        '<p>Match it, then add a rep. Type the weight and reps for each set below.</p></div>' : '') +
      '<div class="sethdr"><span>Set</span><span>Weight</span><span>Reps</span><span>Done</span></div>' +
      '<div class="setlist">' +
        sets.map((s, i) => {
          const lastW = lastSetOf(ex.name, i);
          const w = s.w !== '' ? s.w : (lastW != null ? lastW : '');
          return '<div class="setrow' + (s.d ? ' on' : '') + '" style="animation-delay:' + (i * 45) + 'ms">' +
            '<span class="sn">' + (i + 1) + '</span>' +
            '<label class="inp"><input type="number" inputmode="decimal" step="0.5" min="0" data-w="' + esc(ex.name) + '" data-order="' + ex.order + '" data-i="' + i + '" data-f="w" value="' + w + '" placeholder="' + (lastW != null ? lastW : '—') + '" aria-label="Weight in kg, set ' + (i + 1) + '"><i>kg</i></label>' +
            '<label class="inp"><input type="number" inputmode="numeric" min="0" data-order="' + ex.order + '" data-i="' + i + '" data-f="r" value="' + (s.r === '' ? '' : s.r) + '" placeholder="' + esc(reps.split('-')[0]) + '" aria-label="Reps, set ' + (i + 1) + '"><i>reps</i></label>' +
            '<button class="tick" data-act="toggle-set" data-order="' + ex.order + '" data-i="' + i + '" data-ex="' + esc(ex.name) + '" data-rest="' + restSeconds(ex.rest) + '" aria-pressed="' + !!s.d + '" aria-label="Mark set ' + (i + 1) + ' done">' + ICON.tick + '</button>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<button class="addset" data-act="add-set" data-order="' + ex.order + '">+ Add a set</button>' +
    '</article>';
  });

  html += '<button class="finish' + (done ? ' on' : '') + '" data-act="finish">' + (done ? 'Session complete' : 'Finish session') + '</button>';
  html += '<p class="foot">' + esc(PLAN.plan.title) + ' · v' + esc(PLAN.plan.version) + '</p>';
  return html;
}

function renderWeek() {
  const ti = todayIdx();
  const wk = startOfWeek(new Date());
  const end = new Date(wk.getTime() + 6 * 86400000);
  const fmt = (d) => d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

  let doneCount = 0, setsDone = 0, setsTotal = 0;
  let rows = '';
  PLAN.week.forEach((w, i) => {
    const day = i < 6 ? PLAN.days[i] : null;
    const isToday = i === ti;
    let status = '', cls = '';
    if (!day) { status = 'Rest'; cls = ''; }
    else {
      const p = dayProgress(day);
      setsDone += p.done; setsTotal += p.total;
      if (isDayDone(day)) { status = 'Done'; cls = 'done'; doneCount++; }
      else if (isToday) { status = 'Today'; cls = 'today'; }
      else if (i < ti) { status = '—'; cls = ''; }
      else { status = 'Next'; cls = ''; }
    }
    const inner =
      '<span class="dow">' + esc(WEEK_LABELS[i]) + '</span>' +
      '<span class="nm"><span class="a">' + esc(w.session) + '</span><span class="b">' + esc(w.detail) + '</span></span>' +
      '<span class="st ' + cls + '">' + status + '</span>' +
      '<span class="dot ' + (cls === 'done' ? 'done' : isToday ? 'today' : '') + '"></span>';
    rows += day
      ? '<button class="wrow2' + (isToday ? ' today' : '') + (cls === 'done' ? ' done' : '') + '" data-act="open-day" data-id="' + day.id + '">' + inner + '</button>'
      : '<div class="wrow2' + (isToday ? ' today' : '') + '">' + inner + '</div>';
  });

  const pct = setsTotal ? setsDone / setsTotal : 0;

  let html = GRAD_DEF +
    '<header class="top"><div>' +
      '<p class="eyebrow">' + fmt(wk) + ' – ' + fmt(end) + '</p>' +
      '<h1 class="display">This <em>week</em></h1>' +
      '<p class="sub">' + setsDone + ' of ' + setsTotal + ' sets ticked</p>' +
    '</div></header>' +

    '<section class="hero"><div class="hero-in"><span class="orb"></span>' +
      '<div class="body">' +
        '<div class="lbl">This week</div>' +
        '<div class="day">' + doneCount + ' of 6 done</div>' +
        '<div class="meta">' + (6 - doneCount) + ' sessions left</div>' +
      '</div>' + ring(pct, 78, 6) +
    '</div></section>' +

    '<div class="week">' + rows + '</div>';

  html += '<section class="sec"><div class="sec-h"><h2>Conditioning</h2><span class="aside">after lifting</span></div>' +
    '<div class="panel"><p class="kicker">Fat-loss adjustment</p>' +
    '<p class="lede">Four easy 30–45 minute sessions a week, plus one interval session.</p>' +
    '<ul>' +
      '<li><b>Easy × 4</b> — 30–45 min on the bike or an incline treadmill at a talkable pace.</li>' +
      '<li><b>Intervals × 1</b> — 6 × 2 min hard with 2 min easy, or 4 × 4 min hard with 3 min easy.</li>' +
      '<li>Do them <b>after lifting or on Sunday</b>, never before a session, and not the day before Legs A.</li>' +
    '</ul></div></section>';

  html += '<section class="sec"><div class="sec-h"><h2>Diet</h2></div>' +
    '<div class="panel"><p class="lede">Protein 150–200 g a day, a 400–500 kcal daily deficit, one weigh-in a week — about 0.5 kg a week.</p>' +
    '<p>Lift as written and this is a slow recomp: the scale moves slowly, the log and the mirror move faster.</p></div></section>';

  return html;
}

function renderNotes() {
  const rirRules = (PLAN.rirGuide.rules || []).map((r) => '<li>' + esc(r) + '</li>').join('');
  const progSteps = (PLAN.progression.steps || []).map((r) => '<li>' + esc(r) + '</li>').join('');
  const risks = (PLAN.formRisks || []).map((r) => '<li><b>' + esc(r.lift) + '</b> — ' + esc(r.cue) + '</li>').join('');
  const cond = (PLAN.conditioning || []).map((c) => '<li><b>' + esc(c.name) + '</b> — ' + esc(c.detail) + '</li>').join('');
  const weekly = Object.keys(PLAN.weeklySets || {}).map((k) =>
    '<div class="kv"><span>' + esc(k) + '</span><span>' + PLAN.weeklySets[k] + ' sets</span></div>').join('');
  const srcs = (PLAN.sources || []).map((s) =>
    '<a href="' + esc(s.href) + '" target="_blank" rel="noopener noreferrer"><span>' + esc(s.label) + '</span><i>↗</i></a>').join('');

  return GRAD_DEF +
  '<header class="top"><div>' +
    '<p class="eyebrow">How this plan is built</p>' +
    '<h1 class="display">The <em>why</em></h1>' +
    '<p class="sub">Goal: fat loss alongside muscle</p>' +
  '</div></header>' +

  '<section class="sec" style="margin-top:2px"><div class="sec-h"><h2>Three adjustments</h2></div>' +
    '<div class="panel">' +
      '<p class="kicker">01 · Conditioning</p>' +
      '<p>Four easy 30–45 minute sessions a week on the bike or an incline treadmill, plus the one interval session. All of it after lifting or on the rest day.</p>' +
      '<p class="kicker gap">02 · Reps on machines and cables</p>' +
      '<p>Machine, cable and isolation work moves to <strong>12–20 reps at 1 RIR</strong>. Barbell, dumbbell and bodyweight compounds keep the plan\'s own rep ranges and RIR. Each exercise shows the adjusted numbers.</p>' +
      '<p class="kicker gap">03 · Diet</p>' +
      '<p><strong>Protein 150–200 g a day, a 400–500 kcal daily deficit, one weigh-in a week</strong> — about 0.5 kg a week.</p>' +
    '</div></section>' +

  '<section class="sec"><div class="sec-h"><h2>RIR</h2></div><div class="panel">' +
    '<p>' + esc(PLAN.rirGuide.meaning) + '</p><ul>' + rirRules + '</ul></div></section>' +

  '<section class="sec"><div class="sec-h"><h2>Progression</h2><span class="aside">' + esc(PLAN.progression.type) + '</span></div>' +
    '<div class="panel"><ul>' + progSteps + '</ul>' +
    '<p style="margin-top:12px"><strong>If you stall:</strong> ' + esc(PLAN.progression.stallRule) + '</p></div></section>' +

  '<section class="sec"><div class="sec-h"><h2>Warm-up</h2></div><div class="panel"><ul>' +
    PLAN.warmup.map((w) => '<li>' + esc(w) + '</li>').join('') + '</ul></div></section>' +

  '<section class="sec"><div class="sec-h"><h2>Form worth watching</h2></div><div class="panel"><ul>' + risks + '</ul></div></section>' +

  '<section class="sec"><div class="sec-h"><h2>Conditioning detail</h2></div><div class="panel"><ul>' + cond + '</ul></div></section>' +

  '<section class="sec"><div class="sec-h"><h2>Weekly sets</h2><span class="aside">as planned</span></div>' +
    '<div class="panel">' + weekly + '</div></section>' +

  '<section class="sec"><div class="sec-h"><h2>Deload</h2></div><div class="panel">' +
    '<p><strong>Every</strong> ' + esc(PLAN.deload.every) + '</p><p>' + esc(PLAN.deload.how) + '</p></div></section>' +

  '<section class="sec"><div class="sec-h"><h2>On the phone</h2></div><div class="panel">' +
    '<p>Works offline once it has loaded. To keep it, add it to the home screen: in Safari tap Share, then <strong>Add to Home Screen</strong>; in Chrome tap the menu, then <strong>Install app</strong>. It opens full screen with its own icon.</p>' +
    '<p>Ticks and logged weights are stored on this phone only. The week resets every Monday; weights are kept.</p></div></section>' +

  '<section class="sec"><div class="sec-h"><h2>Sources</h2></div><div class="panel srcs">' + srcs + '</div></section>' +

  '<p class="foot">' + esc(PLAN.disclaimer) + '<br>' + esc(PLAN.plan.title) + ' · v' + esc(PLAN.plan.version) + ' · built ' + esc(PLAN.plan.built) + '</p>';
}

function burst() {
  const n = 22;
  const box = document.createElement('div');
  box.className = 'burst';
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i');
    const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
    const d = 70 + Math.random() * 110;
    s.style.setProperty('--x', Math.cos(a) * d + 'px');
    s.style.setProperty('--y', Math.sin(a) * d - 40 + 'px');
    s.style.animationDelay = (Math.random() * 90) + 'ms';
    s.style.background = i % 3 === 0 ? '#7CF0BB' : i % 3 === 1 ? '#45D9C0' : '#F3C77D';
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 1400);
}

/* ---------------- history data ---------------- */
function allSessions() {
  const out = [];
  Object.keys(state.sets).forEach((key) => {
    const parts = key.split('|');
    const wk = parts[0], id = parts[1];
    const day = dayById(id);
    if (!day) return;
    const m = state.sets[key];
    let done = 0, total = 0, vol = 0;
    day.exercises.forEach((ex) => {
      const arr = m[ex.order] || [];
      arr.forEach((s) => {
        total++;
        if (s && s.d) {
          done++;
          const w = Number(s.w), r = Number(s.r);
          if (isFinite(w) && isFinite(r)) vol += w * r;
        }
      });
    });
    if (done > 0) out.push({ wk: wk, id: id, day: day, done: done, total: total, vol: Math.round(vol) });
  });
  return out.sort((a, b) => (a.wk < b.wk ? 1 : a.wk > b.wk ? -1 : 0));
}
function records() {
  const out = [];
  PLAN.days.forEach((day) => day.exercises.forEach((ex) => {
    const log = weightLog(ex.name);
    if (!log.length) return;
    const best = log.reduce((a, e) => (Number(e.w) > Number(a.w) ? e : a), log[0]);
    if (!Number(best.w)) return;
    const bestSet = (best.sets || []).filter((s) => Number(s.r) > 0)
      .reduce((a, s) => (Number(s.w) * Number(s.r) > Number(a.w) * Number(a.r) ? s : a), { w: 0, r: 0 });
    const orm = bestSet.w && bestSet.r ? Math.round(Number(bestSet.w) * (1 + Number(bestSet.r) / 30)) : null;
    out.push({ name: ex.name, muscle: ex.muscle, w: Number(best.w), ts: best.ts, orm: orm });
  }));
  return out.sort((a, b) => b.w - a.w);
}
function volumeByMuscle() {
  const map = {};
  PLAN.days.forEach((day) => {
    const m = setsOf(day);
    day.exercises.forEach((ex) => {
      const done = (m[ex.order] || []).filter((s) => s && s.d).length;
      map[ex.muscle] = (map[ex.muscle] || 0) + done;
    });
  });
  return map;
}
function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}

/* ---------------- history ---------------- */
function renderHistory(seg) {
  const segs = [['sessions', 'Sessions'], ['records', 'Records'], ['volume', 'Volume']];
  let html = GRAD_DEF +
    '<header class="top"><div><p class="date">Everything you have logged</p><h1 class="display">Your <em>progress</em></h1></div></header>' +
    '<div class="segbar">' + segs.map((s) =>
      '<a href="#/history' + (s[0] === 'sessions' ? '' : '/' + s[0]) + '" class="seg' + (seg === s[0] ? ' on' : '') + '">' + s[1] + '</a>').join('') + '</div>';

  if (seg === 'records') {
    const recs = records();
    html += '<section class="sec"><div class="sec-h"><h2>Personal bests</h2><span class="aside">' + recs.length + ' logged</span></div>';
    if (!recs.length) html += '<div class="panel"><p>No weights logged yet. Log a set and your best lift appears here.</p></div>';
    else {
      html += '<div class="rows">' + recs.map((r) =>
        '<div class="rec"><div class="rl"><b>' + esc(r.name) + '</b><span>' + esc(r.muscle) + '</span></div>' +
        '<div class="rr"><b>' + r.w + ' kg</b>' + (r.orm ? '<span>~' + r.orm + ' kg 1RM</span>' : '') + '</div></div>').join('') + '</div>';
    }
    html += '</section>';
    return html;
  }

  if (seg === 'volume') {
    const vol = volumeByMuscle();
    const planned = PLAN.weeklySets || {};
    const keys = Object.keys(planned).sort((a, b) => planned[b] - planned[a]);
    const totalDone = keys.reduce((a, k) => a + (vol[k] || 0), 0);
    html += '<section class="sec"><div class="statgrid">' +
      '<div class="sg"><b>' + totalDone + '</b><i>Sets this week</i></div>' +
      '<div class="sg"><b>' + keys.reduce((a, k) => a + planned[k], 0) + '</b><i>Planned</i></div>' +
      '<div class="sg"><b>' + Math.round((totalDone / Math.max(1, keys.reduce((a, k) => a + planned[k], 0))) * 100) + '<span>%</span></b><i>Done</i></div>' +
    '</div></section>';
    html += '<section class="sec"><div class="sec-h"><h2>Sets by muscle</h2><span class="aside">this week</span></div><div class="rows">' +
      keys.map((k) => {
        const done = vol[k] || 0;
        const plan = planned[k];
        const pct = Math.min(100, Math.round((done / Math.max(1, plan)) * 100));
        return '<div class="vrow"><div class="vl"><b>' + esc(k) + '</b><span>' + done + ' / ' + plan + '</span></div>' +
          '<div class="vbar"><i style="width:' + pct + '%"></i></div></div>';
      }).join('') + '</div></section>';
    return html;
  }

  const sess = allSessions();
  html += '<section class="sec"><div class="sec-h"><h2>Sessions</h2><span class="aside">' + sess.length + ' logged</span></div>';
  if (!sess.length) html += '<div class="panel"><p>Nothing logged yet. Tick a set in a session and it shows up here.</p></div>';
  else {
    html += '<div class="rows">' + sess.map((s) =>
      '<button class="sess" data-act="open-day" data-id="' + s.id + '">' +
        '<div class="sl"><b>' + esc(s.day.title) + '</b><span>' + fmtDate(s.wk) + ' · ' + esc(s.day.label) + '</span></div>' +
        '<div class="sr"><b>' + s.done + '/' + s.total + '</b><span>' + (s.vol ? s.vol.toLocaleString() + ' kg' : 'sets') + '</span></div>' +
      '</button>').join('') + '</div>';
  }
  html += '</section>';
  return html;
}

/* ---------------- exercises library ---------------- */
function renderExercises() {
  const seen = {};
  PLAN.days.forEach((day) => day.exercises.forEach((ex) => {
    if (!seen[ex.name]) seen[ex.name] = { ex: ex, days: [] };
    seen[ex.name].days.push(WEEK_LABELS[PLAN.days.indexOf(day)]);
  }));
  const list = Object.keys(seen).map((k) => seen[k]);
  list.sort((a, b) => a.ex.muscle.localeCompare(b.ex.muscle));

  let html = GRAD_DEF +
    '<header class="top"><div><p class="date">' + list.length + ' movements in the plan</p><h1 class="display">Exercise <em>library</em></h1></div></header>' +
    '<section class="sec" style="margin-top:0"><div class="rows">';

  list.forEach((item) => {
    const ex = item.ex;
    const v = VIDEOS[ex.name];
    const best = weightLog(ex.name).reduce((a, e) => (Number(e.w) > Number(a) ? Number(e.w) : a), 0);
    html += '<div class="librow">' +
      '<div class="lh"><b>' + esc(ex.name) + '</b>' +
        '<span class="mus">' + esc(ex.muscle) + '</span></div>' +
      '<div class="lmeta">' + esc(ex.sets) + ' × ' + esc(ex.repRange) + ' · RIR ' + esc(ex.rir) + ' · rest ' + esc(ex.rest) +
        (best ? ' · <em>best ' + best + ' kg</em>' : '') + '</div>' +
      '<div class="lfoot">' +
        '<span class="ldays">' + esc(item.days.join(' · ')) + '</span>' +
        (v ? '<a class="lvid" href="https://www.youtube.com/watch?v=' + esc(v.id) + '" target="_blank" rel="noopener noreferrer">▶ ' + esc(v.channel) + '</a>' : '') +
      '</div>' +
    '</div>';
  });
  html += '</div></section>';
  return html;
}

/* ---------------- body map ---------------- */
function renderBody() {
  const vol = volumeByMuscle();
  const planned = PLAN.weeklySets || {};
  const max = Math.max(1, ...Object.keys(planned).map((k) => planned[k]));
  const shade = (m) => {
    const d = vol[m] || 0;
    if (!d) return 'rgba(255,255,255,.055)';
    const a = 0.18 + 0.62 * Math.min(1, d / Math.max(1, planned[m] || max));
    return 'rgba(124,240,187,' + a.toFixed(2) + ')';
  };
  const label = (m) => (vol[m] || 0) + '/' + (planned[m] || 0);

  const fig = (back) => `
  <svg viewBox="0 0 120 210" class="bodysvg">
    <g fill="rgba(255,255,255,.045)" stroke="rgba(255,255,255,.10)" stroke-width=".8">
      <circle cx="60" cy="16" r="9"/>
      <rect x="49" y="27" width="22" height="8" rx="4"/>
      <rect x="46" y="36" width="28" height="46" rx="9"/>
      <rect x="43" y="84" width="34" height="26" rx="8"/>
      <rect x="30" y="40" width="12" height="46" rx="6"/>
      <rect x="78" y="40" width="12" height="46" rx="6"/>
      <rect x="31" y="88" width="11" height="42" rx="5.5"/>
      <rect x="78" y="88" width="11" height="42" rx="5.5"/>
      <rect x="45" y="112" width="13" height="52" rx="6.5"/>
      <rect x="62" y="112" width="13" height="52" rx="6.5"/>
      <rect x="46" y="166" width="11" height="34" rx="5.5"/>
      <rect x="63" y="166" width="11" height="34" rx="5.5"/>
    </g>
    ${back ? `
      <rect x="50" y="38" width="20" height="16" rx="6" fill="${shade('Traps')}" class="m"/>
      <path d="M47 56h26l-3 30H50z" fill="${shade('Back')}" class="m"/>
      <ellipse cx="36" cy="46" rx="5" ry="6" fill="${shade('Rear delts')}" class="m"/>
      <ellipse cx="84" cy="46" rx="5" ry="6" fill="${shade('Rear delts')}" class="m"/>
      <ellipse cx="36" cy="66" rx="4.5" ry="11" fill="${shade('Triceps')}" class="m"/>
      <ellipse cx="84" cy="66" rx="4.5" ry="11" fill="${shade('Triceps')}" class="m"/>
      <ellipse cx="52" cy="96" rx="7" ry="8" fill="${shade('Glutes')}" class="m"/>
      <ellipse cx="68" cy="96" rx="7" ry="8" fill="${shade('Glutes')}" class="m"/>
      <rect x="46" y="116" width="11" height="40" rx="5" fill="${shade('Hamstrings')}" class="m"/>
      <rect x="63" y="116" width="11" height="40" rx="5" fill="${shade('Hamstrings')}" class="m"/>
      <ellipse cx="51" cy="176" rx="5" ry="11" fill="${shade('Calves')}" class="m"/>
      <ellipse cx="69" cy="176" rx="5" ry="11" fill="${shade('Calves')}" class="m"/>
    ` : `
      <ellipse cx="53" cy="52" rx="9" ry="8" fill="${shade('Chest')}" class="m"/>
      <ellipse cx="67" cy="52" rx="9" ry="8" fill="${shade('Chest')}" class="m"/>
      <ellipse cx="35" cy="44" rx="5.5" ry="6.5" fill="${shade('Side delts')}" class="m"/>
      <ellipse cx="85" cy="44" rx="5.5" ry="6.5" fill="${shade('Side delts')}" class="m"/>
      <ellipse cx="35" cy="64" rx="4.5" ry="10" fill="${shade('Biceps')}" class="m"/>
      <ellipse cx="85" cy="64" rx="4.5" ry="10" fill="${shade('Biceps')}" class="m"/>
      <rect x="52" y="64" width="16" height="26" rx="5" fill="${shade('Abs')}" class="m"/>
      <rect x="46" y="118" width="11" height="38" rx="5" fill="${shade('Quads')}" class="m"/>
      <rect x="63" y="118" width="11" height="38" rx="5" fill="${shade('Quads')}" class="m"/>
      <ellipse cx="51" cy="176" rx="5" ry="11" fill="${shade('Calves')}" class="m"/>
      <ellipse cx="69" cy="176" rx="5" ry="11" fill="${shade('Calves')}" class="m"/>
    `}
  </svg>`;

  const keys = Object.keys(planned).sort((a, b) => planned[b] - planned[a]);
  let html = GRAD_DEF +
    '<header class="top"><div><p class="date">What you have hit this week</p><h1 class="display">Body <em>map</em></h1></div></header>' +
    '<section class="hero"><div class="hero-in"><span class="orb"></span><div class="hero-body">' +
      '<div class="lbl">This week</div>' +
      '<div class="day">' + (function(){const n=keys.reduce((a,k)=>a+(vol[k]||0),0);return n + ' <em>' + (n===1?'set':'sets') + '</em>';})() + '</div>' +
      '<div class="meta">Shaded by how much of the planned work each muscle has done.</div>' +
    '</div></div></section>' +
    '<section class="sec"><div class="mapwrap">' +
      '<div class="mapcol"><div class="maplbl">Front</div>' + fig(false) + '</div>' +
      '<div class="mapcol"><div class="maplbl">Back</div>' + fig(true) + '</div>' +
    '</div></section>' +
    '<section class="sec"><div class="sec-h"><h2>Muscles</h2><span class="aside">done / planned</span></div><div class="rows">' +
      keys.map((k) => '<div class="musk"><span class="sw" style="background:' + shade(k) + '"></span><b>' + esc(k) + '</b><span>' + label(k) + '</span></div>').join('') +
    '</div></section>';
  return html;
}

/* ---------------- router ---------------- */
function currentRoute() {
  const h = (location.hash || '').replace(/^#/, '');
  if (h.indexOf('/day/') === 0) return { view: 'day', id: h.slice(5) };
  if (h === '/history') return { view: 'history', seg: 'sessions' };
  if (h === '/history/records') return { view: 'history', seg: 'records' };
  if (h === '/history/volume') return { view: 'history', seg: 'volume' };
  if (h === '/exercises') return { view: 'exercises' };
  if (h === '/body') return { view: 'body' };
  if (h === '/notes') return { view: 'notes' };
  if (h === '/week') return { view: 'week' };
  return { view: 'train' };
}

let lastRoute = '';
function render() {
  const r = currentRoute();
  let html = '', nav = 'home';
  if (r.view === 'day') {
    const day = dayById(r.id);
    html = day ? renderSession(day) : renderTrain();
  } else if (r.view === 'history') { html = renderHistory(r.seg || 'sessions'); nav = 'hist'; }
  else if (r.view === 'exercises') { html = renderExercises(); nav = 'lib'; }
  else if (r.view === 'body') { html = renderBody(); nav = 'body'; }
  else if (r.view === 'notes') { html = renderNotes(); nav = 'notes'; }
  else if (r.view === 'week') { html = renderWeek(); nav = 'home'; }
  else html = renderTrain();

  document.getElementById('app').innerHTML = '<div class="view">' + html + '</div>';
  renderNav(nav);
  paintTimer(true);
  ensureTicker();
  const key = r.view + ':' + (r.seg || r.id || '');
  if (key !== lastRoute) { lastRoute = key; window.scrollTo(0, 0); }
}

/* ---------------- interaction ---------------- */
document.addEventListener('click', function (e) {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.getAttribute('data-act');

  if (act === 'open-day') { location.hash = '#/day/' + t.getAttribute('data-id'); return; }
  if (act === 'back') {
    if (history.length > 1) history.back(); else location.hash = '#/';
    return;
  }
  if (act === 'toggle-set') {
    const day = dayById(currentRoute().id);
    if (!day) return;
    const order = Number(t.getAttribute('data-order'));
    const i = Number(t.getAttribute('data-i'));
    const m = setsOf(day);
    const cell = m[order][i];
    if (!cell) return;
    const was = cell.d;
    cell.d = !was;
    const p = dayProgress(day);
    if (p.done === p.total) state.done[sessionKey(day.id)] = Date.now();
    else delete state.done[sessionKey(day.id)];
    save();

    t.setAttribute('aria-pressed', String(!was));
    const row = t.closest('.setrow');
    if (row) row.classList.toggle('on', !was);
    const card = t.closest('.ex');
    if (card) card.classList.toggle('done', m[order].every((s) => s.d));
    const headRing = document.querySelector('.shead .ring .val');
    if (headRing) headRing.innerHTML = '<span style="font-size:9.5px;letter-spacing:-0.03em">' + p.done + '/' + p.total + '</span>';
    const bl = document.querySelector('.shead .barline i');
    if (bl) bl.style.width = (p.total ? (p.done / p.total) * 100 : 0) + '%';
    const fill = document.querySelector('.shead .ring .fill');
    if (fill) {
      const c = Number(fill.getAttribute('stroke-dasharray'));
      fill.setAttribute('stroke-dashoffset', (c * (1 - (p.total ? p.done / p.total : 0))).toFixed(1));
    }
    buzz(16);
    if (!was) saveSetWeights(day);

    if (!was) {
      if (p.done === p.total) { burst(); toast('Session complete'); beep(2); render(); }
      else startRest(Number(t.getAttribute('data-rest')) || 90, t.getAttribute('data-ex'));
    }
    return;
  }
  if (act === 'add-set') {
    const day = dayById(currentRoute().id);
    if (!day) return;
    const order = Number(t.getAttribute('data-order'));
    const m = setsOf(day);
    m[order].push({ w: '', r: '', d: false });
    save(); render();
    return;
  }
  if (act === 'timer-pause') { togglePause(); return; }
  if (act === 'timer-add') { addRest(30); return; }
  if (act === 'timer-skip') { skipRest(); return; }
  if (act === 'finish') {
    const day = dayById(currentRoute().id);
    if (!day) return;
    const k = sessionKey(day.id);
    if (state.done[k]) delete state.done[k];
    else { state.done[k] = Date.now(); toast('Day marked done'); saveSetWeights(day); burst(); }
    save(); render();
    return;
  }
});

document.addEventListener('change', function (e) {
  const inp = e.target.closest('input[data-order]');
  if (!inp) return;
  const day = dayById(currentRoute().id);
  if (!day) return;
  const order = Number(inp.getAttribute('data-order'));
  const i = Number(inp.getAttribute('data-i'));
  const field = inp.getAttribute('data-f');
  const m = setsOf(day);
  if (!m[order] || !m[order][i]) return;
  m[order][i][field] = inp.value === '' ? '' : Number(inp.value);
  save();
  const row = inp.closest('.setrow');
  if (row) { row.classList.add('flash'); setTimeout(() => row.classList.remove('flash'), 420); }
});

document.addEventListener('input', function (e) {
  const inp = e.target.closest('input[data-order]');
  if (!inp) return;
  const day = dayById(currentRoute().id);
  if (!day) return;
  const order = Number(inp.getAttribute('data-order'));
  const i = Number(inp.getAttribute('data-i'));
  const m = setsOf(day);
  if (!m[order] || !m[order][i]) return;
  m[order][i][inp.getAttribute('data-f')] = inp.value === '' ? '' : Number(inp.value);
  clearTimeout(window.__sv);
  window.__sv = setTimeout(save, 350);
});

window.addEventListener('hashchange', render);
render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  });
}
