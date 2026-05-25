import api from "./api";

export const createWebhook = async (webhookData) => {
  const response = await api.post("/webhooks", webhookData);
  return response.data;
};

export const getAllWebhooks = async () => {
  const response = await api.get("/webhooks");
  return response.data;
};

export const getWebhookById = async (id) => {
  const response = await api.get(`/webhooks/${id}`);
  return response.data;
};

export const deleteWebhook = async (id) => {
  const response = await api.delete(`/webhooks/${id}`);
  return response.data;
};

export const triggerWebhook = async (data) => {
  const response = await api.post("/webhooks/trigger", data);
  return response.data;
};

export const getWebhookLogs = async (webhookId) => {
  const response = await api.get(
    `/webhooks/logs/${webhookId}`
  );

  return response.data;
};

