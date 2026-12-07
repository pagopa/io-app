import type { Toast } from "./types";

export type ToastContext = {
  addToast: (props: Toast) => void;
  removeAllToasts: () => void;
  removeToast: (id: number) => void;
};
