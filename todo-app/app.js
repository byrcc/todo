// HTML 요소 가져오기
const input = document.getElementById('todo-input');   // 텍스트 입력창
const addBtn = document.getElementById('add-btn');     // 추가 버튼
const list = document.getElementById('todo-list');     // 할 일 목록 ul
const tabs = document.querySelectorAll('.tab');        // 탭 버튼 3개 (전체/진행중/완료)

// 앱 상태
let todos = JSON.parse(localStorage.getItem('todos') || '[]'); // 저장된 할 일 불러오기
let currentFilter = 'all'; // 현재 선택된 탭 ('all' | 'active' | 'done')

// 탭 클릭 이벤트 — 선택된 탭을 active로 표시하고 목록 다시 그리기
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    render();
  });
});

// localStorage에 todos 배열 저장
function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// 목록 화면 다시 그리기
function render() {
  // 현재 탭에 맞게 todos 필터링
  const filtered = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.done; // 진행중: 완료 안 된 것만
    if (currentFilter === 'done') return todo.done;    // 완료: 완료된 것만
    return true;                                        // 전체: 모두 표시
  });

  list.innerHTML = ''; // 기존 목록 초기화

  filtered.forEach((todo) => {
    const i = todos.indexOf(todo); // 필터된 항목의 원본 배열 인덱스 (삭제/수정에 사용)

    // 목록 아이템 생성
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.done ? ' done' : '');

    // 완료 체크박스
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.done;
    checkbox.addEventListener('change', () => {
      todos[i].done = checkbox.checked; // 완료 상태 토글
      save();
      render();
    });

    // 할 일 텍스트
    const span = document.createElement('span');
    span.textContent = todo.text;

    // 삭제 버튼
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '✕';
    deleteBtn.addEventListener('click', () => {
      todos.splice(i, 1); // 원본 배열에서 제거
      save();
      render();
    });

    li.append(checkbox, span, deleteBtn);
    list.appendChild(li);
  });

  // 해당 탭에 항목이 없을 때 안내 메시지 표시
  if (filtered.length === 0) {
    const empty = document.createElement('li');
    empty.style.cssText = 'text-align:center;color:#aaa;padding:24px 0;font-size:0.9rem;';
    const labels = { all: '할 일이 없습니다.', active: '진행중인 항목이 없습니다.', done: '완료된 항목이 없습니다.' };
    empty.textContent = labels[currentFilter];
    list.appendChild(empty);
  }
}

// 새 할 일 추가
function addTodo() {
  const text = input.value.trim();
  if (!text) return; // 빈 값이면 무시
  todos.push({ text, done: false });
  input.value = ''; // 입력창 초기화
  save();
  render();
}

// 버튼 클릭 또는 Enter 키로 추가
addBtn.addEventListener('click', addTodo);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

// 페이지 로드 시 초기 렌더링
render();
