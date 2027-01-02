'use strict';
const demo = document.querySelector('#demo');
if (demo) {
  const buttons = document.querySelectorAll('[data-shot]');
  const caption = document.createElement('p');
  caption.id = 'caption';
  caption.setAttribute('aria-live','polite');
  demo.prepend(caption);
  function selectShot(button) {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const path = '../../assets/lememo/' + button.dataset.shot + '.webp';
    const screen = demo.querySelector('img');
    screen.src = path;
    screen.alt = button.firstChild.textContent + 'の画面';
    demo.querySelector('a').href = path;
    caption.textContent = button.querySelector('span').textContent;
  }
  buttons.forEach(b => b.addEventListener('click', () => selectShot(b)));
  selectShot(buttons[0]);
}
const search = document.querySelector('#search');
if (search) {
  search.hidden = false;
  const field = search.querySelector('input');
  const items = [...document.querySelectorAll('.lesson')];
  const norm = s => s.normalize('NFKC').toLowerCase();
  function filter() {
    const terms = norm(field.value.trim()).split(/\s+/);
    let count = 0;
    for (const item of items) {
      const match = terms.every(term => norm(item.textContent).includes(term));
      item.hidden = !match;
      document.querySelector('.toc a[href="#' + item.id + '"]').hidden = !match;
      if (match) count++;
    }
    document.querySelector('#count').textContent = !field.value ? '' : count ? count+'件の手順' : '見つかりませんでした。短い言葉で検索してみてください。';
  }
  field.addEventListener('input',filter);
  filter();
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.hidden) {field.value='';filter();target.scrollIntoView();}
  });
}
