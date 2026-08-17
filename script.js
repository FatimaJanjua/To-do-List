let tasks = [
  { id: 1, text: 'Review the quarterly report', done: false },
  { id: 2, text: 'Book flights for the conference', done: true },
  { id: 3, text: 'Reply to design feedback', done: false },
];
let nextId = 4;
let filter = 'all';

const listEl = document.getElementById('list');
const inputEl = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const countLabel = document.getElementById('countLabel');
const clearDoneBtn = document.getElementById('clearDone');
const ringFg = document.getElementById('ringFg');
const ringLabel = document.getElementById('ringLabel');
const dateLine = document.getElementById('dateLine');
const filterBtns = document.querySelectorAll('.filter-btn');

dateLine.textContent = new Date().toLocaleDateString(undefined, { weekday:'long', month:'long', day:'numeric' });

const CIRC = 2 * Math.PI * 26;

function addTask(){
  const val = inputEl.value.trim();
  if(!val) return;
  tasks.unshift({ id: nextId++, text: val, done: false });
  inputEl.value = '';
  render();
}

function toggleTask(id){
  const t = tasks.find(t => t.id === id);
  if(t) t.done = !t.done;
  render();
}

function deleteTask(id){
  tasks = tasks.filter(t => t.id !== id);
  render();
}

function clearCompleted(){
  tasks = tasks.filter(t => !t.done);
  render();
}

function setFilter(f){
  filter = f;
  filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === f));
  render();
}

function checkIcon(){
  return '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 13L9.5 17.5L19 7" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

function render(){
  const visible = tasks.filter(t => {
    if(filter === 'active') return !t.done;
    if(filter === 'done') return t.done;
    return true;
  });

  listEl.innerHTML = '';

  if(visible.length === 0){
    const empty = document.createElement('div');
    empty.className = 'empty';
    const msg = filter === 'done' ? 'No completed tasks yet.' :
                filter === 'active' ? 'Nothing active — nice work.' :
                'No tasks yet. Add your first one above.';
    empty.innerHTML = `<div class="empty-icon">🗂️</div><p>${msg}</p>`;
    listEl.appendChild(empty);
  } else {
    visible.forEach(t => {
      const li = document.createElement('li');
      li.className = 'item' + (t.done ? ' done' : '');

      const checkbox = document.createElement('div');
      checkbox.className = 'checkbox';
      checkbox.innerHTML = checkIcon();
      checkbox.addEventListener('click', () => toggleTask(t.id));

      const body = document.createElement('div');
      body.className = 'item-body';
      const textEl = document.createElement('div');
      textEl.className = 'item-text';
      textEl.textContent = t.text;
      body.appendChild(textEl);

      const del = document.createElement('button');
      del.className = 'delete-btn';
      del.innerHTML = '✕';
      del.setAttribute('aria-label', 'Delete task');
      del.addEventListener('click', () => deleteTask(t.id));

      li.appendChild(checkbox);
      li.appendChild(body);
      li.appendChild(del);
      listEl.appendChild(li);
    });
  }

  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  countLabel.textContent = total === 0
    ? '0 tasks'
    : `${done} of ${total} task${total === 1 ? '' : 's'} done`;

  ringLabel.textContent = pct + '%';
  const offset = CIRC - (pct / 100) * CIRC;
  ringFg.style.strokeDashoffset = offset;
}

addBtn.addEventListener('click', addTask);
inputEl.addEventListener('keydown', e => { if(e.key === 'Enter') addTask(); });
clearDoneBtn.addEventListener('click', clearCompleted);
filterBtns.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));

render();
