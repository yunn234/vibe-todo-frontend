const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://vibe-todo-backend-pje0.onrender.com/todos';

// 모든 할일 조회
export const fetchTodos = async () => {
  try {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error('할일 목록을 불러오는데 실패했습니다.');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// 할일 생성
export const createTodo = async (title, content) => {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, content }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || '할일 생성에 실패했습니다.');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// 할일 수정
export const updateTodo = async (id, title, content) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, content }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || '할일 수정에 실패했습니다.');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// 할일 삭제
export const deleteTodo = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || '할일 삭제에 실패했습니다.');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};
