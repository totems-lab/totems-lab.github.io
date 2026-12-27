// Turns the list of datasets into tabs: one is shown at a time. Without this script, all of them are listed on the page.
const tabs = [...document.querySelectorAll('[role=tab]')], panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
function show(i, focus) {
  tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; });
  if (focus) tabs[i].focus();
}
const find = () => Math.max(0, panels.findIndex(p => '#' + p.id === location.hash));
tabs.forEach((t, i) => {
  t.addEventListener('click', e => { e.preventDefault(); show(i); history.replaceState(null, '', '#' + panels[i].id); });
  t.addEventListener('keydown', e => {
    const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault(); const k = (n + tabs.length) % tabs.length; show(k, true); history.replaceState(null, '', '#' + panels[k].id);
  });
});
addEventListener('hashchange', () => show(find()));
document.querySelector('.picker').classList.add('ready');
show(find());
