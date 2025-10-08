import { Task } from '../types/Task';

const API_BASE_URL = 'http://localhost:3001/api';

export class TaskAPI {
  private static getHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    };
  }

  static async getAllTasks(): Promise<Task[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        headers: this.getHeaders()
      });
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Tasks endpoint not found. Please check if the server is running on the correct port.');
        } else if (response.status === 401) {
          throw new Error('Unauthorized. Please log in again.');
        } else if (response.status >= 500) {
          throw new Error('Server error. Please check if the server is running and try again.');
        }
        throw new Error('Failed to fetch tasks. Please try again later.');
      }
      
      const tasks = await response.json();
      return tasks.map((task: any) => ({
        ...task,
        _id: task._id,
        createdAt: new Date(task.createdAt),
        dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
      }));
    } catch (error) {
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        throw new Error('Unable to connect to the server. Please check if the server is running.');
      }
      console.error('Error fetching tasks:', error);
      throw error;
    }
  }

  static async createTask(task: Omit<Task, '_id' | 'createdAt'>): Promise<Task> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(task),
      });
      if (!response.ok) {
        throw new Error('Failed to create task');
      }
      const newTask = await response.json();
      return {
        ...newTask,
        _id: newTask._id,
        createdAt: new Date(newTask.createdAt),
        dueDate: newTask.dueDate ? new Date(newTask.dueDate) : undefined,
      };
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }

  static async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(updates),
      });
      if (!response.ok) {
        throw new Error('Failed to update task');
      }
      const updatedTask = await response.json();
      return {
        ...updatedTask,
        _id: updatedTask._id,
        createdAt: new Date(updatedTask.createdAt),
        dueDate: updatedTask.dueDate ? new Date(updatedTask.dueDate) : undefined,
      };
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  }

  static async deleteTask(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      if (!response.ok) {
        throw new Error('Failed to delete task');
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  }
}