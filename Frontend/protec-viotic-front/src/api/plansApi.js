import api from "../services/api";


export async function getPlans({ page = 1, limit = 50 } = {}) {
  const response = await api.get("/plans", {
    params: { page, limit },
  });

  const payload = response.data || {};

  return {
    total: payload.total ?? 0,
    page: payload.page ?? 1,
    limit: payload.limit ?? limit,
    data: Array.isArray(payload.data) ? payload.data : [],
  };
}


export async function getPlanById(id) {
  const response = await api.get(`/plans/${id}`);
  const payload = response.data;
  return payload?.data ?? payload;
}

export async function createPlan(planData) {
  const response = await api.post("/plans", planData);
  const payload = response.data;
  return payload?.data ?? payload;
}


export async function updatePlan(id, planData) {
  const response = await api.put(`/plans/${id}`, planData);
  const payload = response.data;
  return payload?.data ?? payload;
}


export async function deletePlan(id) {
  const response = await api.delete(`/plans/${id}`);
  const payload = response.data;
  return payload?.data ?? payload;
}
