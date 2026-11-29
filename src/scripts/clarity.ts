import {
  clarityAreas, clarityGoals, clarityModes, clarityShareStorage, clarityStorage, clarityVersion, evaluateClarity, levels,
  readClarityShare, type Answer, type ClarityDraft, type ClarityMode, type ClarityShare,
} from '../data/clarity';
import { solutionHref } from '../data/solutions';
import { paths } from '../data/site';
import { recordMetric } from './metrics';

type Snapshot = ClarityShare & { savedAt: string; total: number | null };
type Archive = { version: number; mode: ClarityMode; drafts: Record<ClarityMode, ClarityDraft>; history: Snapshot[] };

function fresh(): Archive {
  return {version:clarityVersion, mode:'quick', drafts:{quick:{ goal:'overview', answers:{} },deep:{ goal:'overview', answers:{} }},history:[]};
}

function loadArchive(): Archive {
  const archive = fresh();
  try {
    const stored = JSON.parse(localStorage.getItem(clarityStorage) ?? 'null') as Partial<Archive> | null;
    if (stored?.version !== clarityVersion) return archive;
    if (stored.mode === 'deep') archive.mode = 'deep';
    for (const {id} of clarityModes) {
      const draft = stored.drafts?.[id];
      if (!draft) continue;
      if (clarityGoals.some(goal => goal.id === draft.goal)) archive.drafts[id].goal = draft.goal;
      for (const [question, value] of Object.entries(draft.answers ?? {})) {
        if (/^[a-z]+-[1-4]$/.test(question) && levels.some(level => level.value === value)) archive.drafts[id].answers[question] = value;
      }
    }
    if (Array.isArray(stored.history)) archive.history = stored.history.filter(snapshot =>
      readClarityShare(snapshot) && typeof snapshot.savedAt === 'string' && Number.isFinite(new Date(snapshot.savedAt).getTime()) &&
      (snapshot.total === null || (Number.isInteger(snapshot.total) && snapshot.total >= 0 && snapshot.total <= 100))
    ).slice(0, 24);
  } catch { /* Continue in memory if browser storage is unavailable. */ }
  return archive;
}

function textNode<Tag extends keyof HTMLElementTagNameMap>(tag: Tag, content: string) {
  const node = document.createElement(tag);
  node.textContent = content;
  return node;
}

function chart(container: SVGSVGElement, scores: (number | null)[]) {
  const axis = (index: number, ratio: number) => {
    const angle = index * 2 * Math.PI / clarityAreas.length - Math.PI / 2;
    return [140 + 106 * ratio * Math.cos(angle), 140 + 106 * ratio * Math.sin(angle)];
  };
  const setShape = (tag: 'line'|'polygon'|'circle'|'text', attributes: Record<string,string|number>) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
    container.append(node);
    return node;
  };
  const points = (ratios: number[]) => ratios.map((ratio,index) => axis(index,ratio).join(',')).join(' ');
  container.replaceChildren();
  for (const radius of [.25,.5,.75,1]) {
    setShape('polygon',{points:points(scores.map(() => radius)),fill:'none',stroke:'#d0b9d3'});
  }
  scores.forEach((_,index) => {
    const [x,y] = axis(index,1);
    setShape('line',{x1:140,y1:140,x2:x,y2:y,stroke:'#cfb7d2'});
    const [labelX,labelY] = axis(index,1.17);
    setShape('text',{x:labelX,y:labelY+4,'text-anchor':'middle','font-size':13,fill:'#452654'}).textContent = String(index+1);
  });
  if (scores.every(value => value !== null)) {
    setShape('polygon',{points:points(scores.map(value => (value ?? 0) / 100)),class:'radar-fill'});
  }
  scores.forEach((value,index) => {
    if (value === null) return;
    const [x,y] = axis(index,value/100);
    setShape('circle',{cx:x,cy:y,r:4,fill:'#603771'});
  });
}

const app = document.querySelector<HTMLElement>('#clarity-app');
if (app) start(app);

function start(root: HTMLElement) {
  const get = <T extends Element = HTMLElement>(id: string) => root.querySelector<T>('#clarity-' + id)!;
  const archive = loadArchive();
  const goal = get<HTMLSelectElement>('goal');
  const forms = [...root.querySelectorAll<HTMLElement>('[data-clarity-questions]')];
  const modeInputs = [...root.querySelectorAll<HTMLInputElement>('[name="clarity-mode"]')];
  const notice = get('notice');
  const saveStatus = get('save-status');
  const report = get('report');
  const reportTitle = get('report-title');
  const historySelect = get<HTMLSelectElement>('history');
  const saveButton = get<HTMLButtonElement>('save');
  const shareButton = get<HTMLButtonElement>('share');
  let current: Snapshot | undefined;
  let compared: Snapshot[] = [];
  const date = new Intl.DateTimeFormat('vi-VN',{dateStyle:'medium',timeStyle:'short'});

  function persist() {
    try {
      localStorage.setItem(clarityStorage,JSON.stringify(archive));
      return true;
    } catch { return false; }
  }

  const controls = (mode: ClarityMode) => [...(forms.find(panel=>panel.dataset.clarityQuestions===mode)
    ?.querySelectorAll<HTMLSelectElement>('[data-question]') ?? [])];

  function syncProgress() {
    const questions = controls(archive.mode);
    const completed = questions.filter(item => item.value !== '').length;
    get('progress').textContent = 'Đã trả lời ' + completed + '/' + questions.length + ' câu.';
  }

  function hideReport() {
    current = undefined;
    report.hidden = true;
    saveStatus.textContent = '';
  }

  function syncForm() {
    for (const input of modeInputs) input.checked = input.value === archive.mode;
    for (const form of forms) form.hidden = form.dataset.clarityQuestions !== archive.mode;
    goal.value = archive.drafts[archive.mode].goal;
    for (const select of controls(archive.mode)) select.value = archive.drafts[archive.mode].answers[select.dataset.question!] ?? '';
    syncProgress();
    hideReport();
  }

  function compare() {
    const previous = historySelect.value ? compared[Number(historySelect.value)] : undefined;
    const summary = get('comparison');
    const list = get('comparison-scores');
    list.replaceChildren();
    if (!current || !previous) {
      summary.textContent = '';
      return;
    }
    const signed = (delta: number) => delta > 0 ? '+' + delta : String(delta);
    summary.textContent = current.total !== null && previous.total !== null
      ? 'Chênh lệch điểm chung ' + signed(current.total-previous.total) + ' điểm.'
      : 'So theo những mặt có điểm ở cả hai lần.';
    current.scores.forEach((score,index) => {
      const older = previous.scores[index];
      if (score !== null && older !== null) list.append(textNode('li', clarityAreas[index].title + ' · ' + signed(score-older) + ' điểm'));
    });
    if (!list.children.length) list.append(textNode('li','Hai lần chưa có mặt nào đủ điểm để so sánh.'));
  }

  function historyOptions() {
    compared = archive.history.filter(snapshot => snapshot.mode === archive.mode && snapshot.savedAt !== current?.savedAt);
    historySelect.replaceChildren(new Option('Chọn một lần đã lưu',''),...compared.map((snapshot,index) =>
      new Option(date.format(new Date(snapshot.savedAt)),String(index))));
    get('compare').hidden = !compared.length;
    compare();
  }

  function render() {
    const draft = archive.drafts[archive.mode];
    const assessment = evaluateClarity(archive.mode,draft);
    if (!controls(archive.mode).some(select => select.value)) {
      notice.textContent = 'Hãy chọn ít nhất một câu trả lời để bắt đầu xem kết quả.';
      return;
    }
    notice.textContent = '';
    const scores = assessment.scores.map(area => area.score);
    current = {mode:archive.mode,goal:draft.goal,scores,total:assessment.total,savedAt:new Date().toISOString()};
    const haveScore = scores.some(value => value !== null);
    saveButton.disabled = !haveScore;
    shareButton.disabled = !haveScore;
    get('report-mode').textContent = (clarityModes.find(mode=>mode.id===archive.mode)?.label ?? '') + ' · ' +
      (clarityGoals.find(item=>item.id===draft.goal)?.title ?? '');
    get('total').textContent = assessment.total === null
      ? 'Cần thêm câu trả lời để có điểm chung. Bạn có thể xem từng mặt đủ dữ liệu bên dưới.'
      : 'Điểm chung ' + assessment.total + '/100';
    chart(get<SVGSVGElement>('chart'),scores);
    get('scores').replaceChildren(...assessment.scores.map((area,index) => {
      const row = document.createElement('tr');
      const header = textNode('th',(index+1) + '. ' + area.title);
      header.scope = 'row';
      row.append(header,textNode('td',area.score===null?'Chưa đủ':area.score + '/100'),textNode('td',area.known + '/' + area.applicable));
      return row;
    }));
    get('strengths').textContent = assessment.strengths.length
      ? assessment.strengths.map(area=>area.title).join(', ') + ' có điểm từ 75 trong lần tự đánh giá này.'
      : 'Có thể xem thêm câu trả lời về một việc cụ thể để nhận ra phần đang làm tốt.';
    get('clarify').replaceChildren(...(assessment.clarify.length ? assessment.clarify.slice(0,4).map(area =>
      textNode('li',area.title + ' · ' + (area.applicable ? area.questions[0] : 'Mặt này có liên quan đến mục tiêu hiện tại không?'))) :
      [textNode('li','Hãy hỏi một người khác trong nhóm để đối chiếu cách nhìn.')]));
    const priority = get('priorities');
    priority.replaceChildren();
    for (const area of assessment.prioritized) {
      const item = textNode('li',area.first + ' ');
      const link = textNode('a','Xem hướng thử');
      link.href = solutionHref(area.solution);
      link.setAttribute('aria-label','Xem hướng thử cho ' + area.title.toLocaleLowerCase('vi-VN'));
      item.append(link);
      priority.append(item);
    }
    if (!priority.children.length) priority.append(textNode('li','Chọn một việc có ví dụ thật để cùng nhóm xem lại trước.'));
    const top = assessment.prioritized[0];
    const plan = [
      ['30 ngày',top?.first ?? 'Ghi một tình huống thật và cách đo trước khi đổi.'],
      ['90 ngày',top?.trial ?? 'Thử một cách làm nhỏ và đo lại bằng cùng cách.'],
      ['180 ngày',top?.next ?? 'Cùng quyết định giữ, chỉnh hay dừng và ghi cách bàn giao.'],
    ];
    get('plan').replaceChildren(...plan.map(([label,work]) => {
      const card = document.createElement('div');
      card.className = 'customer-card';
      const title = document.createElement('dt');
      title.append(textNode('strong',label));
      card.append(title,textNode('dd',work));
      return card;
    }));
    historyOptions();
    report.hidden = false;
    if (controls(archive.mode).every(select => select.value)) recordMetric('clarity_complete');
    reportTitle.focus();
  }

  root.addEventListener('change',event => {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.name === 'clarity-mode') {
      archive.mode = input.value === 'deep' ? 'deep' : 'quick';
      syncForm();
    } else if (input === goal) {
      archive.drafts[archive.mode].goal = goal.value as ClarityDraft['goal'];
      hideReport();
    } else if (input instanceof HTMLSelectElement && input.dataset.question) {
      const answers = archive.drafts[archive.mode].answers;
      if (input.value) answers[input.dataset.question] = input.value as Answer;
      else delete answers[input.dataset.question];
      syncProgress();
      hideReport();
    } else return;
    notice.textContent = persist() ? '' : 'Trình duyệt đang giữ câu trả lời trong phiên này.';
  });
  get('show').addEventListener('click',render);
  saveButton.addEventListener('click',() => {
    if (!current || archive.history.some(snapshot=>snapshot.savedAt===current?.savedAt)) return;
    archive.history = [current,...archive.history].slice(0,24);
    saveStatus.textContent = persist() ? 'Đã lưu kết quả trên thiết bị này.' : 'Đã giữ trong phiên hiện tại.';
    saveButton.disabled = true;
    historyOptions();
  });
  get('print').addEventListener('click',() => window.print());
  shareButton.addEventListener('click',() => {
    if (!current) return;
    const summary = readClarityShare(current);
    if (!summary) return;
    try {
      sessionStorage.setItem(clarityShareStorage,JSON.stringify(summary));
      location.assign(paths.contact + '?tu-danh-gia=1#contact-form-section');
    } catch {
      saveStatus.textContent = 'Trình duyệt chưa chuyển được bản tóm tắt. Bạn có thể in hoặc lưu PDF.';
    }
  });
  historySelect.addEventListener('change',compare);
  get('reset').addEventListener('click',() => {
    if (!window.confirm('Làm lại câu trả lời ở cách đánh giá này?')) return;
    archive.drafts[archive.mode] = {goal:'overview',answers:{}};
    persist();
    syncForm();
    notice.textContent = 'Bạn có thể bắt đầu trả lời lại.';
  });
  get('delete').addEventListener('click',() => {
    if (!window.confirm('Xóa câu trả lời và tất cả kết quả Zenwork đã lưu trên thiết bị này?')) return;
    Object.assign(archive,fresh());
    let removed = true;
    try { localStorage.removeItem(clarityStorage); } catch { removed = false; }
    try { sessionStorage.removeItem(clarityShareStorage); } catch { removed = false; }
    syncForm();
    notice.textContent = removed ? 'Đã xóa dữ liệu đã lưu trên thiết bị này.' : 'Đã xóa dữ liệu đang mở trong phiên này.';
  });
  syncForm();
  root.hidden = false;
}
