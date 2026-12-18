import type { HapticType } from "../../functions";
import type { IoIcons } from "../icons";

export type Toast = {
  hapticFeedback?: HapticType;
  icon?: IoIcons;
  message: string;
  variant: ToastVariant;
};

export type ToastOptions = Omit<Toast, "message">;

export type ToastVariant = "error" | "info" | "success" | "warning";
