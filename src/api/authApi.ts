import axios from "axios";
const authUrl = import.meta.env.VITE_SUPABASE_AUTH_URL;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const authApi = axios.create({
  baseURL: authUrl,
  headers: {
    "Content-Type": "application/json",
    apikey: publishableKey,
    Authorization: `Bearer ${publishableKey}`,
  },
});
