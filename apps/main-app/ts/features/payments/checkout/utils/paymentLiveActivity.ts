import { requireOptionalNativeModule } from "expo";
import I18n from "i18next";

type PaymentLiveActivityModule = {
  end: () => Promise<boolean | void>;
  start: (
    title: string,
    expiredTitle: string,
    description: string,
    amount: string,
    stepTitles: Array<string>,
    durationMs: number
  ) => Promise<"already-active" | "disabled" | "started" | "unsupported">;
  update: (activeStep: number) => Promise<boolean>;
};

// eslint-disable-next-line functional/no-let
let latestStep = 1;

const CONFIRMATION_WINDOW_MS = 15 * 60 * 1000;

export const startPaymentLiveActivity = (
  description: string,
  amount: string
) => {
  const module = requireOptionalNativeModule<PaymentLiveActivityModule>(
    "PaymentLiveActivity"
  );
  if (!module) {
    return;
  }

  void module
    .start(
      I18n.t("wallet.payment.outcome.liveActivity.title"),
      I18n.t("wallet.payment.outcome.liveActivity.expired"),
      description,
      amount,
      [
        I18n.t("wallet.payment.outcome.liveActivity.steps.notice"),
        I18n.t("wallet.payment.outcome.liveActivity.steps.method"),
        I18n.t("wallet.payment.outcome.liveActivity.steps.review"),
        I18n.t("wallet.payment.outcome.liveActivity.steps.result")
      ],
      CONFIRMATION_WINDOW_MS
    )
    .then(status => {
      if (status === "started" && latestStep > 1) {
        void module.update(latestStep);
      }
      if (status && status !== "started" && status !== "already-active") {
        // eslint-disable-next-line no-console -- diagnostics for the local native prototype
        console.warn(`Payment Live Activity was not started: ${status}`);
      }
    })
    .catch((error: unknown) => {
      // eslint-disable-next-line no-console -- diagnostics for the local native prototype
      console.warn("Unable to start the payment Live Activity", error);
    });
};

export const endPaymentLiveActivity = () => {
  const module = requireOptionalNativeModule<PaymentLiveActivityModule>(
    "PaymentLiveActivity"
  );
  if (!module) {
    return;
  }

  latestStep = 1;
  void module.end().catch((error: unknown) => {
    // eslint-disable-next-line no-console -- diagnostics for the local native prototype
    console.warn("Unable to end the payment Live Activity", error);
  });
};

export const updatePaymentLiveActivity = (activeStep: number) => {
  const module = requireOptionalNativeModule<PaymentLiveActivityModule>(
    "PaymentLiveActivity"
  );
  if (!module) {
    return;
  }

  latestStep = activeStep;
  void module
    .update(activeStep)
    .then(updated => {
      if (!updated) {
        // eslint-disable-next-line no-console -- diagnostics for the local native prototype
        console.warn("Payment Live Activity not updated: no active activity");
      }
    })
    .catch((error: unknown) => {
      // eslint-disable-next-line no-console -- diagnostics for the local native prototype
      console.warn("Unable to update the payment Live Activity", error);
    });
};
