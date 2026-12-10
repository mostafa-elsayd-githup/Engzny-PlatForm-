import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "sonner";
import { FormProvider } from "./context/ToggleForm.tsx";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FormProvider>
      <App />
      <Toaster />
    </FormProvider>
  </StrictMode>,
);
