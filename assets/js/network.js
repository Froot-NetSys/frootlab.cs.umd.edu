// The ribbons are a visual index. A strand's width carries no quantitative meaning.
const topics = [...document.querySelectorAll('.topics a')];
const lanes = document.querySelector('#lanes');
const ns = 'http://www.w3.org/2000/svg';

function draw(parent, tag, attrs) {
  const el = document.createElementNS(ns, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  parent.append(el);
  return el;
}

const slots = [41, 115, 190, 265, 339];
const peers = [3, 4, 2, 0, 1];
const ribbons = topics.map((topic, group) => {
  // The equivalent text links below the graphic are the keyboard targets.
  const link = draw(lanes, 'a', {
    href: topic.href, tabindex: -1
  });
  const ink = getComputedStyle(topic).getPropertyValue('--ink').trim();
  draw(link, 'title', {}).textContent = topic.textContent;
  const y = slots[group], dest = slots[peers[group]];
  for (let i = -10; i <= 10; i++) {
    const offset = i * 3.2, bend = i * 14.3;
    const left = slots[4 - group] + offset;
    const right = slots[4 - peers[group]] - offset;
    const path = [
      'M -1 ' + left,
      'C 156 ' + (left - offset * 1.8) + ' ' + (208 + bend) + ' ' + y + ' 348 ' + y,
      'C ' + (510 - bend) + ' ' + y + ' ' + (527 + bend) + ' ' + (dest - offset) + ' 720 ' + (dest - offset),
      'S ' + (916 + bend) + ' ' + dest + ' 1092 ' + dest,
      'C ' + (1250 - bend) + ' ' + dest + ' 1300 ' + (right + offset * 1.7) + ' 1441 ' + right
    ].join(' ');
    draw(link, 'path', {d: path, stroke: ink});
    // Widen the hit area across gaps between adjacent strands.
    if (i % 2 === 0) draw(link, 'path', {d: path, class: 'hit', stroke: 'transparent'});
    if (i === 0) {
      draw(link, 'path', {d: path, class: 'stream', pathLength: 240, 'stroke-dashoffset': group * 11});
    }
  }
  for (const [cx, cy] of [[348, y], [1092, dest]]) {
    draw(link, 'circle', {cx, cy, r: 6, stroke: '#091628', 'stroke-width': 2, fill: ink});
  }
  return link;
});

function highlight(active) {
  topics.forEach((topic, i) => {
    topic.classList.toggle('active', i === active);
    ribbons[i].classList.toggle('muted', active !== -1 && i !== active);
    ribbons[i].classList.toggle('active', i === active);
  });
}
topics.forEach((topic, i) => {
  for (const el of [topic, ribbons[i]]) {
    el.addEventListener('pointerenter', () => highlight(i));
    el.addEventListener('pointerleave', () => highlight(-1));
  }
  topic.addEventListener('focus', () => highlight(i));
  topic.addEventListener('blur', () => highlight(-1));
});
