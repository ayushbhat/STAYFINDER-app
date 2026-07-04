import axios from 'axios';

const api = axios.create({
  baseURL: 'https://demohotelsapi.pythonanywhere.com',
  timeout: 15000,
});

const normalizeEnvelope = (payload) => {
  if (Array.isArray(payload)) {
    return { data: payload, count: payload.length, returned: payload.length, message: '' };
  }

  if (payload?.data && !Array.isArray(payload.data)) {
    return {
      data: [payload.data],
      count: Number(payload?.count ?? 1),
      returned: Number(payload?.returned ?? 1),
      message: payload?.message ?? '',
    };
  }

  return {
    data: Array.isArray(payload?.data) ? payload.data : payload ? [payload] : [],
    count: Number(payload?.count ?? payload?.data?.length ?? 0),
    returned: Number(payload?.returned ?? payload?.data?.length ?? 0),
    message: payload?.message ?? '',
  };
};

export async function getHotels(params = {}) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined),
  );
  const response = await api.get('/hotels/', { params: cleanParams });
  return normalizeEnvelope(response.data);
}

export async function getHotelById(id) {
  const response = await api.get(`/hotels/${id}/`);
  const envelope = normalizeEnvelope(response.data);
  return envelope.data[0] ?? response.data;
}
