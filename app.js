'use strict';

/* Plan data is injected verbatim from ppl-plan.json at build time. */
const PLAN = {"plan":{"title":"Six days of push, pull, legs, twice","version":"1.0","built":"2026-12-18","page":"https://files.instinct.com/avthih015pn8-six-days-of-push-pull-legs","daysPerWeek":6,"sessionMinutes":"55-75","goal":"Muscle and strength, with conditioning","assumptions":["Gym with barbell, dumbbells, cables and machines","Can already squat, bench, row and deadlift a bar, or will learn on light loads","No injury being worked around","Goal is muscle and strength with some conditioning (he did not name a goal)"]},"week":[{"day":"Mon","session":"Push A","detail":"Heavy bench, then shoulders and triceps"},{"day":"Tue","session":"Pull A","detail":"Pull-ups and rows for width"},{"day":"Wed","session":"Legs A","detail":"Squat, then hamstrings and calves"},{"day":"Thu","session":"Push B","detail":"Overhead press, incline, more shoulder volume"},{"day":"Fri","session":"Pull B","detail":"Deadlift, then back thickness and arms"},{"day":"Sat","session":"Legs B","detail":"Machine squat, single leg, glutes, calves"},{"day":"Sun","session":"Off","detail":"Walk or easy bike only. This day is what makes the other six work"}],"days":[{"id":"push-a-chest-led","label":"Day 1","title":"Push A, chest-led","note":"Press heavy while you are fresh. Rest 3 minutes between the bench sets.","exercises":[{"order":1,"name":"Barbell bench press","sets":4,"repRange":"5-8","perSide":false,"rir":"2","rest":"3 min","muscle":"Chest","cue":"Shoulder blades tucked, elbows 45-60 degrees from your sides, bar to the lower chest. Safeties or a spotter on the last set."},{"order":2,"name":"Seated dumbbell shoulder press","sets":3,"repRange":"8-12","perSide":false,"rir":"2","rest":"2 min","muscle":"Shoulders","cue":null},{"order":3,"name":"Incline dumbbell press","sets":3,"repRange":"8-12","perSide":false,"rir":"1-2","rest":"2 min","muscle":"Chest","cue":null},{"order":4,"name":"Cable lateral raise","sets":3,"repRange":"12-15","perSide":false,"rir":"1","rest":"60-90 s","muscle":"Side delts","cue":null},{"order":5,"name":"Overhead rope triceps extension","sets":3,"repRange":"10-15","perSide":false,"rir":"1","rest":"90 s","muscle":"Triceps","cue":null},{"order":6,"name":"Cable triceps pushdown","sets":2,"repRange":"12-15","perSide":false,"rir":"0-1","rest":"60 s","muscle":"Triceps","cue":null}]},{"id":"pull-a-width","label":"Day 2","title":"Pull A, width","note":"Pull with the elbows, not the hands. Full stretch at the top of every rep.","exercises":[{"order":1,"name":"Weighted pull-up or lat pulldown","sets":4,"repRange":"6-10","perSide":false,"rir":"2","rest":"3 min","muscle":"Back","cue":null},{"order":2,"name":"Barbell row or chest-supported row","sets":4,"repRange":"6-10","perSide":false,"rir":"2","rest":"3 min","muscle":"Back","cue":null},{"order":3,"name":"Seated cable row, neutral grip","sets":3,"repRange":"10-12","perSide":false,"rir":"1-2","rest":"2 min","muscle":"Back","cue":null},{"order":4,"name":"Face pull","sets":3,"repRange":"12-20","perSide":false,"rir":"1","rest":"60 s","muscle":"Rear delts","cue":null},{"order":5,"name":"Incline dumbbell curl","sets":3,"repRange":"8-12","perSide":false,"rir":"1","rest":"90 s","muscle":"Biceps","cue":null},{"order":6,"name":"Hammer curl","sets":3,"repRange":"10-15","perSide":false,"rir":"0-1","rest":"60 s","muscle":"Biceps","cue":null}]},{"id":"legs-a-squat","label":"Day 3","title":"Legs A, squat","note":"The hardest day of the week. Keep the squats two reps short of failure and the rest long.","exercises":[{"order":1,"name":"Back squat","sets":4,"repRange":"5-8","perSide":false,"rir":"2","rest":"3 min","muscle":"Quads","cue":"Brace before you descend, keep the bar over mid-foot, and squat only as deep as you can hold position."},{"order":2,"name":"Romanian deadlift","sets":3,"repRange":"8-10","perSide":false,"rir":"2","rest":"2-3 min","muscle":"Hamstrings","cue":"Push the hips back, keep the bar against the legs, stop where the hamstrings stretch."},{"order":3,"name":"Leg press","sets":3,"repRange":"10-12","perSide":false,"rir":"1-2","rest":"2 min","muscle":"Quads","cue":null},{"order":4,"name":"Seated or lying leg curl","sets":4,"repRange":"10-15","perSide":false,"rir":"1","rest":"90 s","muscle":"Hamstrings","cue":null},{"order":5,"name":"Standing calf raise","sets":4,"repRange":"8-12","perSide":false,"rir":"1","rest":"60-90 s","muscle":"Calves","cue":null},{"order":6,"name":"Hanging leg raise or ab wheel","sets":3,"repRange":"10-15","perSide":false,"rir":"1","rest":"60 s","muscle":"Abs","cue":null}]},{"id":"push-b-shoulder-led","label":"Day 4","title":"Push B, shoulder-led","note":"More total pressing than Day 1, lighter loads. Shoulders first, chest second.","exercises":[{"order":1,"name":"Standing overhead press, barbell or dumbbell","sets":4,"repRange":"6-10","perSide":false,"rir":"2","rest":"3 min","muscle":"Shoulders","cue":"Squeeze the glutes, keep the ribs down, and let the rep fail instead of the lower back taking it."},{"order":2,"name":"Incline barbell press","sets":4,"repRange":"8-12","perSide":false,"rir":"2","rest":"2-3 min","muscle":"Chest","cue":null},{"order":3,"name":"Machine chest press or dumbbell fly","sets":3,"repRange":"10-15","perSide":false,"rir":"1","rest":"90 s","muscle":"Chest","cue":null},{"order":4,"name":"Dumbbell lateral raise","sets":4,"repRange":"12-20","perSide":false,"rir":"1","rest":"60 s","muscle":"Side delts","cue":null},{"order":5,"name":"Parallel-bar dip or close-grip bench","sets":3,"repRange":"8-12","perSide":false,"rir":"1-2","rest":"2 min","muscle":"Triceps","cue":"Stop at parallel and add weight instead of depth."},{"order":6,"name":"Overhead cable triceps extension","sets":3,"repRange":"12-15","perSide":false,"rir":"1","rest":"60 s","muscle":"Triceps","cue":null}]},{"id":"pull-b-thickness","label":"Day 5","title":"Pull B, thickness","note":"One heavy pull from the floor, then rows. Stop the deadlift set when your back position changes.","exercises":[{"order":1,"name":"Trap-bar or conventional deadlift","sets":3,"repRange":"4-6","perSide":false,"rir":"3","rest":"3 min","muscle":"Back","cue":"Bar over mid-foot, take the slack out, end the set when your back position changes rather than when the bar stops moving."},{"order":2,"name":"Neutral-grip lat pulldown","sets":4,"repRange":"8-12","perSide":false,"rir":"2","rest":"2 min","muscle":"Back","cue":null},{"order":3,"name":"Chest-supported row, machine or T-bar","sets":3,"repRange":"8-12","perSide":false,"rir":"2","rest":"2 min","muscle":"Back","cue":null},{"order":4,"name":"Reverse pec-deck or rear-delt cable fly","sets":3,"repRange":"12-20","perSide":false,"rir":"1","rest":"60 s","muscle":"Rear delts","cue":null},{"order":5,"name":"Preacher or cable curl","sets":3,"repRange":"10-12","perSide":false,"rir":"1","rest":"90 s","muscle":"Biceps","cue":null},{"order":6,"name":"Dumbbell shrug","sets":3,"repRange":"10-15","perSide":false,"rir":"1","rest":"60 s","muscle":"Traps","cue":null}]},{"id":"legs-b-machine-and-single-leg","label":"Day 6","title":"Legs B, machine and single leg","note":"No barbell on your back today. Push the machines hard, they are safe to take close to failure.","exercises":[{"order":1,"name":"Hack squat or front squat","sets":4,"repRange":"8-12","perSide":false,"rir":"2","rest":"2-3 min","muscle":"Quads","cue":null},{"order":2,"name":"Hip thrust or 45° back extension","sets":3,"repRange":"8-12","perSide":false,"rir":"2","rest":"2 min","muscle":"Glutes","cue":null},{"order":3,"name":"Walking lunge or Bulgarian split squat","sets":3,"repRange":"10-12","perSide":true,"rir":"2","rest":"90 s","muscle":"Quads","cue":null},{"order":4,"name":"Leg extension","sets":3,"repRange":"12-15","perSide":false,"rir":"1","rest":"60-90 s","muscle":"Quads","cue":null},{"order":5,"name":"Seated calf raise","sets":4,"repRange":"12-20","perSide":false,"rir":"1","rest":"60 s","muscle":"Calves","cue":null},{"order":6,"name":"Cable crunch","sets":3,"repRange":"12-15","perSide":false,"rir":"1","rest":"60 s","muscle":"Abs","cue":null}]}],"warmup":["Five minutes of easy cardio on the bike, rower or skipping rope.","Ramp the first big lift: empty bar for 8, about half the working weight for 5, about three quarters for 3, then work sets.","One light set on the second exercise.","No static stretching before heavy sets."],"rirGuide":{"meaning":"Reps in reserve: how many clean reps were left when the weight was racked.","rules":["0-1 RIR on the last set of machine, cable and dumbbell work.","2-3 RIR on squats, deadlifts and free-weight pressing.","Never grind a squat or deadlift to failure without safeties."]},"progression":{"type":"double progression","steps":["Start at a load that puts you at the bottom of the rep range at the target RIR.","Each week, try to add one rep to each set at the same weight.","When you hit the top of the rep range on every set at the target RIR, add 2.5 kg to an upper-body lift or 5 kg to a lower-body lift, then drop back to the bottom of the range.","Log top-set weight and reps for every exercise."],"stallRule":"If you miss the bottom of the rep range twice in a row on the same exercise, take one set off that exercise for two weeks and keep the weight."},"deload":{"every":"6-8 weeks, or early if two lifts drop for two sessions, joints ache, or sleep and appetite go bad","how":"Same exercises and weights, half the sets, stop 4-5 reps short of failure."},"conditioning":[{"name":"Easy, twice a week","detail":"30-40 minutes on the bike or an incline treadmill at a talkable pace. After lifting, or on Sunday."},{"name":"Hard, once a week","detail":"6 x 2 minutes hard with 2 minutes easy, or 4 x 4 minutes hard with 3 minutes easy. Never the day before Legs A."},{"name":"Same-day order","detail":"Lift first, condition after. Six hours apart if you can split them."},{"name":"Extra, optional","detail":"8-10 minutes of sled pushes or farmer's carries at the end of a push or pull day."},{"name":"Cap","detail":"One hard conditioning session a week while strength is the goal."}],"formRisks":[{"lift":"Bench press","cue":"Elbows flared to 90 degrees and the bar bouncing off the chest. Tuck the shoulder blades, keep the elbows around 45-60 degrees from your sides, touch the lower chest, use safeties or a spotter on the last set."},{"lift":"Back squat","cue":"Lower back rounding before the legs are worked, or the knees caving in. Brace before you descend, bar over mid-foot, squat only as deep as you can hold position."},{"lift":"Deadlift","cue":"Jerking the bar off the floor with a soft back. Bar over mid-foot, take the slack out, end the set when your back position changes."},{"lift":"Overhead press","cue":"Leaning back to finish the rep. Squeeze the glutes, keep the ribs down, let the rep fail instead of the lower back."},{"lift":"Romanian deadlift","cue":"Rounding to get lower. Push the hips back, bar against the legs, stop where the hamstrings stretch."},{"lift":"Dips","cue":"Sinking below parallel when the shoulders complain. Stop at parallel and add weight instead of depth."}],"weeklySets":{"Back":21,"Quads":17,"Chest":14,"Triceps":11,"Biceps":9,"Calves":8,"Shoulders":7,"Side delts":7,"Hamstrings":7,"Rear delts":6,"Abs":6,"Traps":3,"Glutes":3},"sources":[{"label":"Schoenfeld, Ogborn & Krieger, weekly volume (2017)","href":"https://pubmed.ncbi.nlm.nih.gov/27433992/"},{"label":"Pelland et al., volume and frequency dose-response (2025)","href":"https://link.springer.com/article/10.1007/s40279-025-02344-w"},{"label":"Schoenfeld, Grgic & Krieger, frequency (2019)","href":"https://www.tandfonline.com/doi/full/10.1080/02640414.2018.1555906"},{"label":"Grgic et al., strength frequency (2018)","href":"https://link.springer.com/article/10.1007/s40279-018-0872-x"},{"label":"Refalo et al., proximity to failure (2023, 2024)","href":"https://link.springer.com/article/10.1007/s40279-024-02069-2"},{"label":"Schoenfeld et al., low versus high loads (2017)","href":"https://pubmed.ncbi.nlm.nih.gov/28834797/"},{"label":"Schoenfeld et al., rest intervals (2016)","href":"https://pubmed.ncbi.nlm.nih.gov/26605807/"},{"label":"Pallares et al., range of motion (2021)","href":"https://onlinelibrary.wiley.com/doi/full/10.1111/sms.14006"},{"label":"Nunes et al., exercise order (2021)","href":"https://onlinelibrary.wiley.com/doi/10.1080/17461391.2020.1733672"},{"label":"Kassiano et al., exercise variation (2022)","href":"https://pubmed.ncbi.nlm.nih.gov/35438660/"},{"label":"Wilson et al., concurrent training (2012)","href":"https://pubmed.ncbi.nlm.nih.gov/22002517/"}],"disclaimer":"Not medical or rehab advice."};

/* Movements done on a machine or cable stack, or as isolation.
   These take the fat-loss adjustment (12-20 reps at 1 RIR).
   Barbell, dumbbell and bodyweight compounds keep the plan's own range. */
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

/* ---------------- helpers ---------------- */
const pad2 = (n) => (n < 10 ? '0' + n : '' + n);
const ymd = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function startOfWeek(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dow = (x.getDay() + 6) % 7;
  x.setDate(x.getDate() - dow);
  return x;
}
const todayIdx = () => (new Date().getDay() + 6) % 7;
const weekKey = () => ymd(startOfWeek(new Date()));
const sessionKey = (dayId) => weekKey() + '|' + dayId;
const isMachine = (dayId, order) => (MACHINE[dayId] || []).indexOf(order) > -1;

function dayById(id) {
  for (let i = 0; i < PLAN.days.length; i++) if (PLAN.days[i].id === id) return PLAN.days[i];
  return null;
}
function dayTotalSets(day) {
  return day.exercises.reduce((a, e) => a + e.sets, 0);
}

/* rest strings like "3 min", "2-3 min", "60-90 s", "90 s" -> seconds */
function restSeconds(s) {
  if (!s) return 90;
  const nums = (String(s).match(/\d+/g) || []).map(Number);
  if (!nums.length) return 90;
  let v = nums.length > 1 ? (nums[0] + nums[1]) / 2 : nums[0];
  if (/min/i.test(s)) v *= 60;
  return Math.max(15, Math.round(v / 5) * 5);
}

/* ---------------- state ---------------- */
const blank = () => ({ v: 1, sets: {}, weights: {}, done: {}, timer: null });
let state = blank();
try {
  const raw = localStorage.getItem(STORE_KEY);
  if (raw) state = Object.assign(blank(), JSON.parse(raw));
} catch (e) { state = blank(); }

let saveOK = true;
function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (e) {
    saveOK = false;
  }
}

function setsOf(day) {
  const k = sessionKey(day.id);
  if (!state.sets[k]) state.sets[k] = {};
  const m = state.sets[k];
  day.exercises.forEach((ex) => {
    const cur = m[ex.order];
    const arr = new Array(ex.sets).fill(false);
    if (Array.isArray(cur)) for (let i = 0; i < ex.sets; i++) arr[i] = !!cur[i];
    m[ex.order] = arr;
  });
  return m;
}
function dayProgress(day) {
  const m = setsOf(day);
  let done = 0;
  day.exercises.forEach((ex) => { done += m[ex.order].filter(Boolean).length; });
  return { done: done, total: dayTotalSets(day) };
}
function isDayDone(day) {
  const p = dayProgress(day);
  return !!state.done[sessionKey(day.id)] || (p.total > 0 && p.done === p.total);
}
function exerciseDone(day, ex) {
  return setsOf(day)[ex.order].every(Boolean);
}

/* weights: { name: [{w, ts}] }. One entry per session: a second entry within
   8 hours of the last one replaces it, so the log stays one line per workout. */
const SESSION_GAP = 8 * 3600 * 1000;

function weightLog(name) {
  return Array.isArray(state.weights[name]) ? state.weights[name].slice().sort((a, b) => b.ts - a.ts) : [];
}
function latestWeight(name) {
  const l = weightLog(name);
  return l.length ? l[0] : null;
}
function lastSessionWeight(name) {
  const l = weightLog(name);
  const cutoff = Date.now() - SESSION_GAP;
  const prev = l.filter((e) => e.ts <= cutoff)[0];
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
  save();
  paintTimer(true);
  ensureTicker();
}
function togglePause() {
  const t = state.timer;
  if (!t) return;
  if (t.paused) { t.endsAt = Date.now() + t.remaining; t.paused = false; }
  else { t.remaining = Math.max(0, t.endsAt - Date.now()); t.paused = true; }
  save();
  paintTimer(true);
  ensureTicker();
}
function addRest(sec) {
  const t = state.timer;
  if (!t) return;
  if (t.paused) t.remaining = Math.max(0, t.remaining) + sec * 1000;
  else t.endsAt += sec * 1000;
  t.total = Math.max(t.total, 0) + sec;
  t.done = false;
  save();
  paintTimer(true);
}
function skipRest() {
  state.timer = null;
  save();
  paintTimer(true);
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
function buzz(pattern) {
  try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) {}
}

function ensureTicker() {
  if (ticker) return;
  ticker = setInterval(() => {
    const t = state.timer;
    if (!t) { clearInterval(ticker); ticker = null; return; }
    if (!t.paused && remainingMs() <= 0 && !t.done) {
      t.done = true;
      save();
      beep(2);
      buzz([0, 140, 90, 140]);
      paintTimer(true);
    }
    updateClock();
  }, 250);
}

function paintTimer(force) {
  const bar = document.getElementById('timerbar');
  if (!bar) return;
  const t = state.timer;
  document.body.classList.toggle('has-timer', !!t);
  if (!t) {
    bar.hidden = true;
    bar.innerHTML = '';
    timerSig = '';
    return;
  }
  const sig = [t.label, t.paused, t.done, t.total].join('~');
  if (force || sig !== timerSig) {
    timerSig = sig;
    bar.hidden = false;
    const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5.5" width="3.4" height="13" rx="1.2"/><rect x="13.6" y="5.5" width="3.4" height="13" rx="1.2"/></svg>';
    const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5.4v13.2L19 12z"/></svg>';
    const ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';
    bar.innerHTML =
      '<div class="inner">' +
        '<div class="clock" id="clock">' + (t.done ? '0:00' : fmtClock(remainingMs())) + '</div>' +
        '<div class="lab"><b>' + (t.done ? 'Rest over' : esc(t.label)) + '</b>' + (t.paused ? 'paused' : 'rest timer') + '</div>' +
        (t.done
          ? '<button class="tbtn wide" data-act="timer-skip">Done</button>'
          : '<button class="tbtn" data-act="timer-add">+30</button>' +
            '<button class="tbtn icon" data-act="timer-pause" aria-label="' + (t.paused ? 'Resume timer' : 'Pause timer') + '">' + (t.paused ? ICON_PLAY : ICON_PAUSE) + '</button>' +
            '<button class="tbtn icon" data-act="timer-skip" aria-label="Skip rest">' + ICON_X + '</button>') +
      '</div>';
  }
  updateClock();
}
function updateClock() {
  const t = state.timer;
  const c = document.getElementById('clock');
  if (!c || !t) return;
  const ms = remainingMs();
  c.textContent = t.done ? '0:00' : fmtClock(ms);
  if (ms <= 0) c.classList.add('zero'); else c.classList.remove('zero');
}

/* ---------------- toast ---------------- */
let toastTimer = null;
function toast(msg) {
  let n = document.querySelector('.toast');
  if (n) n.remove();
  n = document.createElement('div');
  n.className = 'toast';
  n.textContent = msg;
  document.body.appendChild(n);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { if (n.parentNode) n.remove(); }, 2200);
}

/* ---------------- views ---------------- */
const NAV_ICONS = {
  train: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/></svg>',
  week: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/></svg>',
  notes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1z"/><path d="M14.5 3.5v4h4M8.5 12h7M8.5 16h4.5"/></svg>'
};

function renderNav(active) {
  const nav = document.getElementById('nav');
  const items = [['#/', 'train', 'Train'], ['#/week', 'week', 'Week'], ['#/notes', 'notes', 'Notes']];
  nav.innerHTML = '<div class="inner">' + items.map((it) =>
    '<a href="' + it[0] + '" class="' + (active === it[1] ? 'on' : '') + '">' + NAV_ICONS[it[1]] + '<span>' + it[2] + '</span></a>'
  ).join('') + '</div>';
}

function renderTrain() {
  const ti = todayIdx();
  const todayName = ti < 6 ? PLAN.week[ti].session : 'Rest';
  let html = '<header class="top"><div>' +
    '<p class="eyebrow">Push · Pull · Legs</p>' +
    '<h1>Six days</h1>' +
    '<p class="sub">' + esc(PLAN.plan.sessionMinutes) + ' min · 6 days</p>' +
    '</div><div class="today-chip">Today <b>' + esc(todayName) + '</b></div></header>';

  html += '<div class="stack">';
  PLAN.days.forEach((day, i) => {
    const p = dayProgress(day);
    const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;
    const done = isDayDone(day);
    const isToday = i === ti;
    html += '<button class="daycard' + (isToday ? ' is-today' : '') + '" data-act="open-day" data-id="' + day.id + '">' +
      '<span class="num">' + (i + 1) + '</span>' +
      '<span class="body">' +
        '<span class="name">' + esc(day.title) +
          (done ? '<span class="badge done">Done</span>' : '') +
        '</span>' +
        '<span class="meta">' + day.exercises.length + ' exercises · ' + p.total + ' sets' +
          (p.done > 0 && !done ? ' · ' + p.done + ' ticked' : '') + '</span>' +
        '<span class="bar"><i style="width:' + pct + '%"></i></span>' +
      '</span>' +
      '<span class="chev">›</span>' +
    '</button>';
  });
  html += '</div>';
  html += '<p class="foot">' + esc(PLAN.week[6].detail) + '</p>';
  return html;
}

function renderSession(day) {
  const ti = todayIdx();
  const pos = PLAN.days.findIndex((d) => d.id === day.id);
  const p = dayProgress(day);
  const done = isDayDone(day);

  let html = '<div class="sess-head">' +
    '<button class="back" data-act="back" aria-label="Back to days"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button>' +
    '<div class="t"><div class="k">' + esc(day.label) + ' · ' + esc(WEEK_LABELS[pos]) + '</div><div class="n">' + esc(day.title) + '</div></div>' +
    '<div class="count' + (p.done === p.total ? ' all' : '') + '">' + p.done + '/' + p.total + '</div>' +
  '</div>';

  if (day.note) html += '<p class="note">' + esc(day.note) + '</p>';

  html += '<details class="warm"><summary>Warm-up</summary><ul>' +
    PLAN.warmup.map((w) => '<li>' + esc(w) + '</li>').join('') + '</ul></details>';

  day.exercises.forEach((ex) => {
    const sets = setsOf(day)[ex.order];
    const machine = isMachine(day.id, ex.order);
    const reps = machine ? ADJ.reps : ex.repRange;
    const rir = machine ? ADJ.rir : ex.rir;
    const allDone = sets.every(Boolean);
    const logged = latestWeight(ex.name);
    const prev = lastSessionWeight(ex.name);

    html += '<article class="ex' + (allDone ? ' is-done' : '') + '">' +
      '<div class="row1">' +
        '<div class="idx">' + ex.order + '</div>' +
        '<div class="nm">' + esc(ex.name) + (ex.perSide ? ' <span style="color:#828B99;font-weight:500;font-size:12.5px">each side</span>' : '') + '</div>' +
        '<div class="muscle">' + esc(ex.muscle) + '</div>' +
      '</div>' +
      '<div class="specs">' +
        '<span class="chip reps"><b>' + ex.sets + ' × ' + esc(reps) + '</b> reps</span>' +
        '<span class="chip">RIR <b>' + esc(rir) + '</b></span>' +
        '<span class="chip rest">rest <b>' + esc(ex.rest) + '</b></span>' +
      '</div>' +
      (machine ? '<div class="adjust">Fat-loss adjustment · plan had ' + esc(ex.repRange) + ' reps at ' + esc(ex.rir) + ' RIR</div>' : '') +
      (ex.cue ? '<div class="cue">' + esc(ex.cue) + '</div>' : '') +
      '<div class="wrow">' +
        '<label class="win"><input type="number" inputmode="decimal" step="0.5" min="0" placeholder="Weight" ' +
          'aria-label="Weight in kg for ' + esc(ex.name) + '" data-w="' + esc(ex.name) + '" value="' + (logged ? logged.w : '') + '"><span class="unit">kg</span></label>' +
        (prev ? '<div class="last"><b>' + prev.w + ' kg</b><span>' + esc(prev.when) + '</span></div>' : '<div class="last none">no log yet</div>') +
      '</div>' +
      '<div class="sets">' +
        sets.map((on, i) =>
          '<button class="set" data-act="toggle-set" data-order="' + ex.order + '" data-i="' + i + '" data-ex="' + esc(ex.name) + '" data-rest="' + restSeconds(ex.rest) + '" aria-pressed="' + on + '">' + (i + 1) + '<span class="tick">✓</span></button>'
        ).join('') +
      '</div>' +
    '</article>';
  });

  html += '<button class="finish' + (done ? ' done' : '') + '" data-act="finish">' +
    (done ? 'Session complete ✓' : 'Finish session') + '</button>';
  html += '<p class="foot">' + esc(PLAN.plan.title) + ' · v' + esc(PLAN.plan.version) + '</p>';
  return html;
}

function renderWeek() {
  const ti = todayIdx();
  const wk = startOfWeek(new Date());
  const end = new Date(wk.getTime() + 6 * 86400000);
  const fmt = (d) => d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

  let doneCount = 0;
  let setsDone = 0;
  let setsTotal = 0;

  let rows = '';
  PLAN.week.forEach((w, i) => {
    const day = i < 6 ? PLAN.days[i] : null;
    const isToday = i === ti;
    let status = '';
    let cls = '';
    if (!day) {
      status = 'Rest';
      cls = 'rest';
    } else {
      const p = dayProgress(day);
      setsDone += p.done;
      setsTotal += p.total;
      if (isDayDone(day)) { status = 'Done'; cls = 'done'; doneCount++; }
      else if (isToday) { status = 'Today'; cls = 'today'; }
      else if (i < ti) { status = '—'; cls = 'past'; }
      else { status = 'Upcoming'; cls = ''; }
    }
    const inner =
      '<span class="dow">' + esc(WEEK_LABELS[i]) + '</span>' +
      '<span class="nm"><span class="a">' + esc(w.session) + '</span><span class="b">' + esc(w.detail) + '</span></span>' +
      '<span class="st ' + cls + '">' + status + '</span>' +
      '<span class="dot ' + (cls === 'done' ? 'done' : isToday ? 'today' : '') + '"></span>';
    rows += day
      ? '<button class="wrow2' + (isToday ? ' today' : '') + '" data-act="open-day" data-id="' + day.id + '">' + inner + '</button>'
      : '<div class="wrow2' + (isToday ? ' today' : '') + '">' + inner + '</div>';
  });

  const pct = setsTotal ? Math.round((setsDone / setsTotal) * 100) : 0;

  let html = '<header class="top"><div>' +
    '<p class="eyebrow">Week of ' + fmt(wk) + ' – ' + fmt(end) + '</p>' +
    '<h1>' + doneCount + ' of 6 done</h1>' +
    '<p class="sub">' + setsDone + ' of ' + setsTotal + ' sets ticked this week</p>' +
    '</div></header>';

  html += '<div class="wbar"><i style="width:' + pct + '%"></i></div>';

  html += '<div class="week">' + rows + '</div>';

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
    '<p>Lift as written and this is a slow recomp: the scale moves slowly, the mirror and the log move faster.</p></div></section>';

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
    '<a href="' + esc(s.href) + '" target="_blank" rel="noopener"><span>' + esc(s.label) + '</span><i>↗</i></a>').join('');

  return '<header class="top"><div>' +
    '<p class="eyebrow">Why it is written this way</p>' +
    '<h1>Notes</h1>' +
    '<p class="sub">Goal: fat loss alongside muscle</p>' +
    '</div></header>' +

  '<section class="sec" style="margin-top:6px"><div class="sec-h"><h2>The three adjustments</h2></div>' +
    '<div class="panel">' +
      '<p class="kicker">1 · Conditioning</p>' +
      '<p>Four easy 30–45 minute sessions a week on the bike or an incline treadmill, plus the one interval session. All of it after lifting or on the rest day.</p>' +
      '<p class="kicker" style="margin-top:16px">2 · Reps on machines and cables</p>' +
      '<p>Machine, cable and isolation work moves to <strong>12–20 reps at 1 RIR</strong>. Barbell, dumbbell and bodyweight compounds keep the plan\'s own rep ranges and RIR. The app already shows the adjusted numbers on each exercise.</p>' +
      '<p class="kicker" style="margin-top:16px">3 · Diet</p>' +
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
    '<p>Ticks and logged weights are stored on this phone only. They reset each Monday.</p></div></section>' +

  '<section class="sec"><div class="sec-h"><h2>Sources</h2></div><div class="panel srcs">' + srcs + '</div></section>' +

  '<p class="foot">' + esc(PLAN.disclaimer) + '<br>' + esc(PLAN.plan.title) + ' · v' + esc(PLAN.plan.version) + ' · built ' + esc(PLAN.plan.built) + '</p>';
}

/* ---------------- router ---------------- */
function currentRoute() {
  const h = (location.hash || '').replace(/^#/, '');
  if (h.indexOf('/day/') === 0) return { view: 'day', id: h.slice(5) };
  if (h === '/week') return { view: 'week' };
  if (h === '/notes') return { view: 'notes' };
  return { view: 'train' };
}

let lastRoute = '';
function render() {
  const r = currentRoute();
  const app = document.getElementById('app');
  let html = '';
  let nav = 'train';

  if (r.view === 'day') {
    const day = dayById(r.id);
    if (day) { html = renderSession(day); nav = 'train'; }
    else { html = renderTrain(); }
  } else if (r.view === 'week') {
    html = renderWeek(); nav = 'week';
  } else if (r.view === 'notes') {
    html = renderNotes(); nav = 'notes';
  } else {
    html = renderTrain(); nav = 'train';
  }

  app.innerHTML = html;
  renderNav(nav);
  paintTimer(true);
  ensureTicker();

  const key = r.view + ':' + (r.id || '');
  if (key !== lastRoute) {
    lastRoute = key;
    window.scrollTo(0, 0);
  }
}

/* ---------------- interaction ---------------- */
document.addEventListener('click', function (e) {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.getAttribute('data-act');

  if (act === 'open-day') {
    location.hash = '#/day/' + t.getAttribute('data-id');
    return;
  }
  if (act === 'back') {
    if (history.length > 1) history.back();
    else location.hash = '#/';
    return;
  }
  if (act === 'toggle-set') {
    const day = dayById(currentRoute().id);
    if (!day) return;
    const order = Number(t.getAttribute('data-order'));
    const i = Number(t.getAttribute('data-i'));
    const m = setsOf(day);
    const was = m[order][i];
    m[order][i] = !was;
    const p = dayProgress(day);
    if (p.done === p.total) state.done[sessionKey(day.id)] = Date.now();
    else delete state.done[sessionKey(day.id)];
    save();

    // update the button in place so the screen does not jump
    t.setAttribute('aria-pressed', String(!was));
    const exEl = t.closest('.ex');
    if (exEl) {
      const allDone = m[order].every(Boolean);
      exEl.classList.toggle('is-done', allDone);
    }
    const head = document.querySelector('.sess-head .count');
    if (head) {
      head.textContent = p.done + '/' + p.total;
      head.classList.toggle('all', p.done === p.total);
    }
    buzz(18);

    if (!was) {
      const sec = Number(t.getAttribute('data-rest')) || 90;
      const exName = t.getAttribute('data-ex');
      if (p.done === p.total) {
        toast('Session complete — nice work');
        beep(1);
        render();
      } else {
        startRest(sec, exName);
      }
    }
    return;
  }
  if (act === 'timer-pause') { togglePause(); return; }
  if (act === 'timer-add') { addRest(30); return; }
  if (act === 'timer-skip') { skipRest(); return; }
  if (act === 'finish') {
    const day = dayById(currentRoute().id);
    if (!day) return;
    const k = sessionKey(day.id);
    if (state.done[k]) { delete state.done[k]; }
    else { state.done[k] = Date.now(); toast('Day marked done'); }
    save();
    render();
    return;
  }
});

document.addEventListener('change', function (e) {
  const inp = e.target.closest('input[data-w]');
  if (!inp) return;
  const name = inp.getAttribute('data-w');
  const v = inp.value.trim();
  if (v === '') return;
  logWeight(name, v);
  const prev = lastSessionWeight(name);
  const box = inp.closest('.wrow').querySelector('.last');
  if (box) {
    if (prev) { box.className = 'last'; box.innerHTML = '<b>' + prev.w + ' kg</b><span>' + esc(prev.when) + '</span>'; }
    else { box.className = 'last none'; box.textContent = 'no log yet'; }
  }
  toast('Logged ' + Number(v) + ' kg');
  buzz(15);
});

window.addEventListener('hashchange', render);

/* ---------------- boot ---------------- */
render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  });
}
