import { useState, useEffect } from 'react'
import './App.css'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './utils/api'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  // 입력 필드 상태
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  
  // 수정 모드 상태
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')

  // 할일 목록 불러오기
  useEffect(() => {
    loadTodos()
  }, [])

  const loadTodos = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchTodos()
      setTodos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // 할일 추가
  const handleAddTodo = async (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      setError('제목과 내용을 모두 입력해주세요.')
      return
    }

    setLoading(true)
    setError(null)
    try {
      const newTodo = await createTodo(title.trim(), content.trim())
      setTodos([newTodo, ...todos])
      setTitle('')
      setContent('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // 할일 수정 시작
  const handleStartEdit = (todo) => {
    setEditingId(todo._id)
    setEditTitle(todo.title)
    setEditContent(todo.content)
  }

  // 할일 수정 취소
  const handleCancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
    setEditContent('')
  }

  // 할일 수정 완료
  const handleUpdateTodo = async (id) => {
    if (!editTitle.trim() || !editContent.trim()) {
      setError('제목과 내용을 모두 입력해주세요.')
      return
    }

    setLoading(true)
    setError(null)
    try {
      const updatedTodo = await updateTodo(id, editTitle.trim(), editContent.trim())
      setTodos(todos.map(todo => todo._id === id ? updatedTodo : todo))
      setEditingId(null)
      setEditTitle('')
      setEditContent('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // 할일 삭제
  const handleDeleteTodo = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return
    }

    setLoading(true)
    setError(null)
    try {
      await deleteTodo(id)
      setTodos(todos.filter(todo => todo._id !== id))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <h1>할일 관리</h1>
        
        {/* 에러 메시지 */}
        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError(null)} className="close-btn">×</button>
          </div>
        )}

        {/* 할일 추가 폼 */}
        <form onSubmit={handleAddTodo} className="todo-form">
          <div className="form-group">
            <label htmlFor="title">제목</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="할일 제목을 입력하세요"
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label htmlFor="content">내용</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="할일 내용을 입력하세요"
              rows="3"
              disabled={loading}
            />
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? '추가 중...' : '할일 추가'}
          </button>
        </form>

        {/* 할일 목록 */}
        <div className="todos-section">
          <h2>할일 목록 ({todos.length})</h2>
          {loading && todos.length === 0 ? (
            <div className="loading">로딩 중...</div>
          ) : todos.length === 0 ? (
            <div className="empty-state">할일이 없습니다. 새로운 할일을 추가해보세요!</div>
          ) : (
            <div className="todos-list">
              {todos.map((todo) => (
                <div key={todo._id} className="todo-item">
                  {editingId === todo._id ? (
                    // 수정 모드
                    <div className="edit-form">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="edit-input"
                        disabled={loading}
                      />
                      <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="edit-textarea"
                        rows="3"
                        disabled={loading}
                      />
                      <div className="edit-actions">
                        <button
                          onClick={() => handleUpdateTodo(todo._id)}
                          disabled={loading}
                          className="btn btn-save"
                        >
                          저장
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          disabled={loading}
                          className="btn btn-cancel"
                        >
                          취소
                        </button>
                      </div>
                    </div>
                  ) : (
                    // 보기 모드
                    <>
                      <div className="todo-content">
                        <h3 className="todo-title">{todo.title}</h3>
                        <p className="todo-text">{todo.content}</p>
                        <span className="todo-date">
                          {new Date(todo.createdAt).toLocaleString('ko-KR')}
                        </span>
                      </div>
                      <div className="todo-actions">
                        <button
                          onClick={() => handleStartEdit(todo)}
                          disabled={loading}
                          className="btn btn-edit"
                        >
                          수정
                        </button>
                        <button
                          onClick={() => handleDeleteTodo(todo._id)}
                          disabled={loading}
                          className="btn btn-delete"
                        >
                          삭제
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
