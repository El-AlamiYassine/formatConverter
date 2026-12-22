import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, timeout: 15000 });

export const FORMATS = ['json', 'xml', 'yaml'];
const PAIRS = ['json-to-xml', 'yaml-to-xml', 'xml-to-json', 'xml-to-yaml'];
export const isSupported = (from, to) => PAIRS.includes(`${from}-to-${to}`);

export async function convert(from, to, data) {
  if (!isSupported(from, to)) throw new Error('This conversion is not supported.');
  try {
    // Le backend reçoit et renvoie du texte brut (@RequestBody String)
    const res = await api.post(`/convert/${from}-to-${to}`, data, {
      headers: { 'Content-Type': 'text/plain;charset=UTF-8', Accept: 'text/plain' },
      responseType: 'text',
      transformResponse: (body) => body,
    });
    return res.data;
  } catch (e) {
    const status = e.response?.status;
    if (status === 500) throw new Error(`Conversion failed. Check that the input is valid ${from.toUpperCase()}. If it is, check that the services are running.`);
    if (status) throw new Error(`The API Gateway returned HTTP ${status}.`);
    throw new Error('Cannot reach the API Gateway. Check that it is running on port 8080.');
  }
}
