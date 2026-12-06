import { getAssessment } from '../data/assessments';
import { assessmentTransferKey, fitDirection, isClarityScore, radarPoint, rankClarity, type Answers, type Kind } from '../data/assessment-rules';
import { getLanguage, translate } from '../i18n/language';
import { readStored, removeStored, storeValue } from './browser-storage';

type Run = { date: number; answers: Answers };
const lang = getLanguage(document.documentElement.lang);
const t = translate(lang);
const dateFormat = new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });

function mount(root: HTMLElement, kind: Kind) {
  const content = getAssessment(lang, kind);
  const choices = new Map(content.choices);
  const itemMap = new Map(content.items.map(item => [item.id, item]));
  const storageKey = 'zenwork:' + kind + ':runs:v1';
  const migrationKey = 'zenwork:' + kind + ':locale:v1';
  const form = root.querySelector<HTMLFormElement>('#assessment-form');
  const results = root.querySelector<HTMLElement>('[data-assessment-result]');
  const heading = root.querySelector<HTMLElement>('[data-assessment-heading]');
  const table = root.querySelector<HTMLTableSectionElement>('[data-assessment-rows]');
  const actions = root.querySelector<HTMLOListElement>('[data-assessment-actions]');
  const summary = root.querySelector<HTMLElement>('[data-assessment-summary]');
  const status = root.querySelector<HTMLElement>('[data-assessment-status]');
  const historyPanel = root.querySelector<HTMLElement>('[data-assessment-history]');
  const historyList = root.querySelector<HTMLSelectElement>('[data-assessment-history-list]');
  const share = root.querySelector<HTMLButtonElement>('[data-assess-share]');
  if (!form || !results || !heading || !table || !actions || !summary || !status || !historyPanel || !historyList || !share) return;

  const inputs = content.items.map(({ id }) => ({
    id,
    select: form.elements.namedItem(id) as HTMLSelectElement,
    check: form.elements.namedItem(id + '-evidence') as HTMLInputElement | null,
  }));
  const controls = root.querySelectorAll<HTMLButtonElement>('[data-assess-calculate]');
  const chart = root.querySelector<SVGPolygonElement>('[data-radar-score]');
  const dots = [...root.querySelectorAll<SVGCircleElement>('[data-radar-dot]')];
  const note = (message: string) => { status.textContent = message; };
  const selectAnswer = () => Object.fromEntries(inputs.filter(({ select }) => select.value).map(({ id, select, check }) => [
    id, { value: select.value, evidence: Boolean(check?.checked && isClarityScore(select.value)) },
  ]));

  function validatedAnswers(value: unknown): Answers {
    if (!value || typeof value !== 'object') return {};
    return Object.fromEntries(inputs.flatMap(({ id }) => {
      const answer = (value as Partial<Answers>)[id];
      return answer && choices.has(answer.value)
        ? [[id, { value: answer.value, evidence: answer.evidence === true && isClarityScore(answer.value) }]]
        : [];
    }));
  }

  const saved = readStored('localStorage', storageKey);
  let history: Run[] = Array.isArray(saved) ? saved.flatMap(item => {
    if (!item || typeof item.date !== 'number' || !Number.isFinite(item.date) || item.date <= 0 || item.date > Date.now()) return [];
    const answers = validatedAnswers(item.answers);
    return Object.keys(answers).length ? [{ date: item.date, answers }] : [];
  }).slice(0, 12) : [];

  function loadAnswers(answers: Answers) {
    for (const { id, select, check } of inputs) {
      select.value = answers[id]?.value ?? '';
      if (check) {
        check.disabled = !isClarityScore(select.value);
        check.checked = Boolean(answers[id]?.evidence && !check.disabled);
      }
    }
  }

  function refreshHistory(compare = 0) {
    historyList?.replaceChildren(...history.map((run, index) => new Option(dateFormat.format(run.date), String(index))));
    if (historyList) historyList.value = String(compare);
    if (historyPanel) historyPanel.hidden = history.length === 0;
  }

  function choiceLabel(answer?: Answers[string], short = false) {
    if (!answer) return '—';
    if (!isClarityScore(answer.value)) return choices.get(answer.value) ?? '—';
    return answer.value + '/5' + (short ? '' : ' · ' + (answer.evidence ? t('Có căn cứ', 'Evidence checked') : t('Tự đánh giá', 'Self-assessed')));
  }

  function render() {
    const answers = selectAnswer();
    if (!Object.keys(answers).length) return false;
    const ranked = rankClarity(answers);
    const direction = fitDirection(answers);
    const first = itemMap.get(ranked[0]);
    const missing = content.items.length - ranked.length;
    if (summary) summary.textContent = kind === 'fit'
      ? content.directions[direction] + '. ' + t('Kết quả giúp chuẩn bị cuộc trao đổi.', 'Use this result to prepare a conversation.')
      : ranked.length
        ? t('Đã chấm ', 'You scored ') + ranked.length + '/' + content.items.length + t(' mục. Còn ', ' areas. ') + missing + t(' mục chưa có điểm. Đây là ảnh chụp tự đánh giá ở thời điểm hiện tại.', ' areas have no score. This is a snapshot of your own assessment.')
        : t('Chưa có mục nào có điểm. Hãy tìm thêm căn cứ cho một mục quan trọng trước khi chọn ưu tiên.', 'There are no scores yet. Gather evidence for one important area before choosing a priority.');

    const compared = history[Number(historyList?.value)]?.answers;
    table?.replaceChildren();
    actions?.replaceChildren();
    for (const [index, item] of content.items.entries()) {
      const row = table?.insertRow();
      if (!row) continue;
      const title = document.createElement('th');
      title.scope = 'row';
      title.textContent = (kind === 'clarity' ? String(index + 1) + '. ' : '') + item.title;
      row.append(title);
      row.insertCell().textContent = choiceLabel(answers[item.id]);
      if (kind === 'clarity') row.insertCell().textContent = choiceLabel(compared?.[item.id], true);
    }
    if (chart) {
      const positions = inputs.map(({ id }, index) => {
        const value = answers[id]?.value ?? '';
        const dot = dots[index];
        if (!isClarityScore(value)) { dot?.setAttribute('visibility', 'hidden'); return null; }
        const point = radarPoint(index, inputs.length, Number(value));
        dot?.setAttribute('cx', String(point[0]));
        dot?.setAttribute('cy', String(point[1]));
        dot?.setAttribute('visibility', 'visible');
        return point.join(',');
      });
      chart.setAttribute('points', positions.every(Boolean) ? positions.join(' ') : '');
    }
    const next = kind === 'clarity' ? [
      t('30 ngày · ', '30 days · ') + (first ? first.title + '. ' + first.action : t('Chọn một mục chưa rõ và ghi ví dụ thực tế.', 'Pick an unclear area and record a real example.')),
      t('90 ngày · Thử một thay đổi trong phạm vi nhỏ. Đối chiếu tác vụ và điều kiện trước và sau.', '90 days · Try one small change. Compare the same task and conditions before and after.'),
      t('180 ngày · Xem lại kết quả, chi phí và người tiếp quản. Chọn giữ, chỉnh hoặc dừng.', '180 days · Review results, costs and ownership. Decide what to keep, adjust or stop.'),
    ] : content.items.filter(item => ['no', 'unknown'].includes(answers[item.id]?.value)).slice(0, 3).map(item => item.action);
    if (!next.length) next.push(t('Cùng chọn một việc nhỏ và ghi người phụ trách, thời gian, cách kiểm tra.', 'Choose one small task and record its owner, timing and check.'));
    for (const advice of next) {
      const line = document.createElement('li');
      line.textContent = advice;
      actions?.append(line);
    }
    if (results) results.hidden = false;
    return true;
  }

  function resultText(short = false) {
    const answers = selectAnswer();
    const lines = content.items.map(item => item.title + ' · ' + choiceLabel(answers[item.id], short));
    const body = [content.title, summary?.textContent ?? '', ...lines];
    if (!short) body.push('', ...[...(actions?.querySelectorAll('li') ?? [])].map(item => item.textContent ?? ''));
    return body.join('\n');
  }

  form.addEventListener('change', () => {
    for (const { select, check } of inputs) {
      if (check) {
        check.disabled = !isClarityScore(select.value);
        if (check.disabled) check.checked = false;
      }
    }
    if (!results.hidden && !render()) results.hidden = true;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!render()) { note(t('Hãy chọn ít nhất một câu trả lời.', 'Choose at least one answer.')); return; }
    note('');
    heading.focus();
    root.dispatchEvent(new CustomEvent('zenwork:assessment', { bubbles: true, detail: kind }));
  });
  root.querySelector('[data-assess-save]')?.addEventListener('click', () => {
    const latest = [{ date: Date.now(), answers: selectAnswer() }, ...history].slice(0, 12);
    if (!storeValue('localStorage', storageKey, latest)) { note(t('Thiết bị chưa cho phép lưu.', 'This device did not allow saving.')); return; }
    history = latest;
    refreshHistory(history.length > 1 ? 1 : 0);
    render();
    note(t('Đã lưu kết quả trên thiết bị.', 'Result saved on this device.'));
  });
  historyList.addEventListener('change', () => { if (!results.hidden) render(); });
  root.querySelector('[data-assess-restore]')?.addEventListener('click', () => {
    const run = history[Number(historyList.value)];
    if (!run) return;
    loadAnswers(run.answers);
    if (render()) heading.focus();
    note(t('Đã mở lại kết quả đã lưu.', 'Saved result restored.'));
  });
  root.querySelector('[data-assess-delete]')?.addEventListener('click', () => {
    if (!removeStored('localStorage', storageKey)) { note(t('Thiết bị chưa cho phép xóa.', 'This device did not allow deletion.')); return; }
    history = [];
    refreshHistory();
    if (!results.hidden) render();
    note(t('Đã xóa các lần lưu trên thiết bị.', 'Saved runs were removed from this device.'));
  });
  root.querySelector('[data-assess-export]')?.addEventListener('click', () => {
    const file = new Blob([resultText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'zenwork-' + kind + '-' + lang + '.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  root.querySelector('[data-assess-print]')?.addEventListener('click', () => window.print());
  share.addEventListener('click', () => {
    const path = share.dataset.contact;
    if (path && storeValue('sessionStorage', assessmentTransferKey, { at: Date.now(), text: resultText(true).slice(0, 1000) })) location.assign(path);
    else note(t('Chưa chuyển được qua biểu mẫu. Bạn có thể tải báo cáo rồi chép phần muốn gửi.', 'We could not move the summary. Download the report and copy the parts you want to share.'));
  });

  document.querySelectorAll<HTMLAnchorElement>('.language-link').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    storeValue('sessionStorage', migrationKey, { at: Date.now(), lang: link.hreflang, answers: selectAnswer(), show: !results.hidden });
  }));
  const transfer = readStored('sessionStorage', migrationKey) as { at?: number; lang?: string; answers?: unknown; show?: boolean } | null;
  if (transfer?.lang === lang) {
    removeStored('sessionStorage', migrationKey);
    if (typeof transfer.at === 'number' && Date.now() - transfer.at < 120000) {
      loadAnswers(validatedAnswers(transfer.answers));
      if (transfer.show) render();
    }
  }
  refreshHistory();
  controls.forEach(button => { button.disabled = false; });
}

const app = document.querySelector<HTMLElement>('[data-assessment]');
if (app) {
  const kind = app.dataset.assessment;
  if (kind === 'clarity' || kind === 'fit') mount(app, kind);
}
