export interface Task {
  _id?: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  dueDate?: Date;
  description?: string;
  priority?: "Low" | "Medium" | "High";
}

export type Priority = "Low" | "Medium" | "High";