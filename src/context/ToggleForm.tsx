import { useState, createContext, type ReactNode } from "react";

interface FormsContextType {
  actionForm: string | null;
  editingItemId: string | null;
  openForm: (formName: string, itemId?: string | null) => void;
  closeForm: () => void;
}

const FormsContext = createContext<FormsContextType| null>(null);
export default FormsContext;

export function FormProvider({ children }: { children: ReactNode }) {
  const [actionForm, setActionForm] = useState<string | null>(null);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  const openForm = (formName: string, itemId: string | null = null) => {
    setEditingItemId(itemId);
    setActionForm(formName);
  };

  const closeForm = () => {
    setActionForm(null);
    setEditingItemId(null);
  };

  return (
    <FormsContext.Provider
      value={{ actionForm, editingItemId, openForm, closeForm }}
    >
      {children}
    </FormsContext.Provider>
  );
}