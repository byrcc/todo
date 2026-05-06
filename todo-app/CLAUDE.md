# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 앱 실행 방법

빌드 과정 없음. `index.html` 파일을 브라우저에서 직접 열면 바로 실행됩니다.

## 코드 구조

빌드 도구나 외부 라이브러리 없이 HTML/CSS/JS 3개 파일로만 구성된 순수 바닐라 JS 앱입니다.

```
index.html  → 화면 뼈대 (입력창, 버튼, 탭, 목록 영역)
style.css   → 모든 시각적 스타일 (탭 활성화, 완료 항목 등)
app.js      → 모든 동작 로직 (추가, 삭제, 완료 처리, 탭 필터)
```

## 상태 관리

앱에서 관리하는 데이터는 두 가지입니다.

```js
let todos = [{ text: '할 일 내용', done: false }, ...]  // localStorage에 저장, 새로고침해도 유지
let currentFilter = 'all'  // 'all' | 'active' | 'done' — 메모리에만 존재, 새로고침 시 'all'로 초기화
```

## 데이터 흐름

모든 동작은 아래 순서로 실행됩니다.

```
사용자 액션 (추가/삭제/체크)
  → todos 배열 직접 수정
  → save()   : localStorage에 저장
  → render() : 화면 전체 다시 그리기
```

탭 클릭은 todos를 수정하지 않고 `currentFilter`만 바꾼 뒤 `render()`를 호출합니다.

## 핵심 함수

| 함수 | 하는 일 |
|------|---------|
| `save()` | todos 배열을 localStorage에 JSON으로 저장 |
| `render()` | currentFilter로 todos를 걸러낸 뒤 목록을 처음부터 다시 그림 |
| `addTodo()` | 입력창 값을 todos에 추가하고 save → render 호출 |

## 주의사항

- `render()` 안에서 필터된 항목의 원본 인덱스를 `todos.indexOf(todo)`로 조회합니다. 필터 상태와 무관하게 원본 배열을 기준으로 삭제/수정하기 위해서입니다.
- 새 기능을 추가할 때는 todos 배열을 수정한 뒤 반드시 `save()` → `render()` 순서로 호출하세요.
- 빈 항목은 `addTodo()` 진입 시 `input.value.trim()` 검사로 걸러집니다.
- 브랜드 색상은 `#4f46e5`(인디고)이며 hover 시 `#4338ca`로 어두워집니다. style.css를 수정할 때 일관성을 유지하세요.
