import ContactModal from "@/components/ContactModal";
import Layout, { useLayoutContext } from "@/components/Layout";
import AboutSection from "@/pages/AboutSection";
import GallerySection from "@/pages/GallerySection";
import HeroSection from "@/pages/HeroSection";
import HowItWorksSection from "@/pages/HowItWorksSection";
import ServicesSection from "@/pages/ServicesSection";

function AppContent() {
  const { modal, closeModal, updateForm } = useLayoutContext();
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <HowItWorksSection />
      <GallerySection />
      <ContactModal
        isOpen={modal.isOpen}
        formData={modal.formData}
        onClose={closeModal}
        onUpdateField={updateForm}
      />
    </>
  );
}

export default function App() {
  return (
    <Layout>
      <AppContent />
    </Layout>
  );
}
