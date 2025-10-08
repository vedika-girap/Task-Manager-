export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const handleApiError = (error: unknown): { message: string; statusCode: number } => {
  if (error instanceof AppError) {
    return {
      message: error.message,
      statusCode: error.statusCode,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      statusCode: 500,
    };
  }

  return {
    message: 'An unexpected error occurred',
    statusCode: 500,
  };
};

export const errorMessages = {
  auth: {
    invalidCredentials: 'The email or password you entered is incorrect',
    emailExists: 'This email is already registered. Please log in or use a different email',
    userNotFound: 'Account not found. Please register first',
    invalidToken: 'Your session has expired. Please log in again to continue',
    unauthorized: 'Please log in to access your tasks',
  },
  tasks: {
    notFound: 'Task not found',
    createFailed: 'Unable to create task',
    updateFailed: 'Unable to update task',
    deleteFailed: 'Unable to delete task',
    loadFailed: 'Unable to load tasks',
  },
  server: {
    connectionError: 'Unable to connect to the server',
    databaseError: 'Database connection error',
    internalError: 'An internal server error occurred',
  },
  validation: {
    invalidEmail: 'Please enter a valid email address',
    invalidPassword: 'Password must be at least 6 characters long',
    requiredField: (field: string) => `${field} is required`,
  }
};
