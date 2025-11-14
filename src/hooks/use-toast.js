import { toast as sonnerToast } from "sonner";

export function useToast() {
  const toast = ({ title, description }) => {
    sonnerToast(title, {
      description,
    });
  };

  return { toast };
}
