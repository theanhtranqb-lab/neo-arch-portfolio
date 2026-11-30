export {};
const controls = document.querySelector<HTMLElement>('#project-controls');
const search = document.querySelector<HTMLInputElement>('#project-search');
const cards = [...document.querySelectorAll<HTMLElement>('[data-project]')];
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
const count = document.querySelector<HTMLElement>('#project-count');
const empty = document.querySelector<HTMLElement>('#no-projects');

if (controls && search && count && empty) {
  controls.hidden = false;
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  let active = 'all';
  function apply(syncURL = true) {
    const term = normalize(search!.value.trim());
    let total = 0;
    cards.forEach(card => {
      const match = (active === 'all' || card.dataset.category === active) && normalize(card.dataset.search || '').includes(term);
      card.hidden = !match;
      if (match) total++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === active)));
    count!.textContent = `${total} ${count!.dataset.noun || 'dự án'}${term || active !== 'all' ? ` / ${cards.length} dự án` : ''}`;
    empty!.hidden = total > 0;
    if (syncURL) {
      const url = new URL(location.href);
      active === 'all' ? url.searchParams.delete('loai') : url.searchParams.set('loai', active);
      search!.value.trim() ? url.searchParams.set('q', search!.value.trim()) : url.searchParams.delete('q');
      history.replaceState(null, '', url);
    }
  }
  function readURL() {
    const params = new URL(location.href).searchParams;
    const category = params.get('loai');
    active = buttons.some(button => button.dataset.filter === category) ? category! : 'all';
    search!.value = (params.get('q') || '').slice(0, 100);
    apply(false);
  }
  buttons.forEach(button => button.addEventListener('click', () => { active = button.dataset.filter || 'all'; apply(); }));
  search.addEventListener('input', () => apply());
  document.querySelector('#clear-filters')?.addEventListener('click', () => { active = 'all'; search.value = ''; apply(); search.focus(); });
  addEventListener('popstate', readURL);
  readURL();
}
