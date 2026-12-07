import type { HapticType } from "../../functions";
import type { IOIcons } from "../icons";

export type Toast = {
  hapticFeedback?: HapticType;
  icon?: IOIcons;
  message: string;
  variant: ToastVariant;
};

export type ToastOptions = Omit<Toast, "message">;

export type ToastVariant = "error" | "info" | "success" | "warning";
