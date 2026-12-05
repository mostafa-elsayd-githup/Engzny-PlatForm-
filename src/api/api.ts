import axios from "axios";

const restUrl = import.meta.env.VITE_SUPABASE_REST_URL;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const api = axios.create({
  baseURL: restUrl,
  headers: {
    "Content-Type": "application/json",
    apikey: publishableKey,
    Authorization: `Bearer ${publishableKey}`,
  },
});
