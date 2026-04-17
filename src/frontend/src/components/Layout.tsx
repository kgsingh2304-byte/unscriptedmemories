import type { ContactFormData, ContactModalState } from "@/types";
import { type ReactNode, createContext, useContext, useState } from "react";
import Footer from "./Footer";
import Header from "./Header";

interface LayoutContextValue {
  modal: ContactModalState;
  openModal: () => void;
  closeModal: () => void;
  updateForm: (field: keyof ContactFormData, value: string) => void;
}

const LayoutContext = createContext<LayoutContextValue | null>(null);

export function useLayoutContext() {
  const ctx = useContext(LayoutContext);
  if (!ctx) throw new Error("useLayoutContext must be used within Layout");
  return ctx;
}

const DEFAULT_FORM: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  vision: "",
};

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [modal, setModal] = useState<ContactModalState>({
    isOpen: false,
    formData: DEFAULT_FORM,
  });

  const openModal = () => setModal((m) => ({ ...m, isOpen: true }));
  const closeModal = () => setModal({ isOpen: false, formData: DEFAULT_FORM });
  const updateForm = (field: keyof ContactFormData, value: string) =>
    setModal((m) => ({ ...m, formData: { ...m.formData, [field]: value } }));

  return (
    <LayoutContext.Provider
      value={{ modal, openModal, closeModal, updateForm }}
    >
      <div className="min-h-screen flex flex-col bg-background">
        <Header onPlanSurprise={openModal} />
        <main className="flex-1">{children}</main>
        <Footer onPlanSurprise={openModal} />
      </div>
    </LayoutContext.Provider>
  );
}
