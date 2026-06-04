// Service layer for future backend integration placeholders

export const login = async () => {
  // TODO: ASP.NET Core JWT Authentication integration
  console.log('Login service called (Mock)');
};

export const sendMessage = async (message: string, channelId: string) => {
  // TODO: SignalR Integration for real-time messaging
  console.log(`Sending message to ${channelId}: ${message}`);
};

export const uploadFile = async (file: File) => {
  // TODO: Cloudflare R2 Integration for persistent file storage
  // Currently using local state and URL.createObjectURL
  console.log('Uploading file:', file.name);
  return URL.createObjectURL(file);
};

export const getNotifications = async () => {
  // TODO: ASP.NET API for fetching user notifications
  console.log('Fetching notifications from API');
};

export const updateTaskStatus = async (taskId: string, status: string) => {
  // TODO: ASP.NET API for updating task status
  console.log(`Updating task ${taskId} status to ${status}`);
};