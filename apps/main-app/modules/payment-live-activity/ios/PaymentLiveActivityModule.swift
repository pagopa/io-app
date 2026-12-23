import ActivityKit
import ExpoModulesCore
import Foundation

public class PaymentLiveActivityModule: Module {
  private var supportsLiveActivities: Bool {
    Bundle.main.object(forInfoDictionaryKey: "NSSupportsLiveActivities") as? Bool == true
  }

  public func definition() -> ModuleDefinition {
    Name("PaymentLiveActivity")

    AsyncFunction("start") {
      (title: String, expiredTitle: String, description: String, amount: String, stepTitles: [String], durationMs: Double) -> String in
      guard supportsLiveActivities else {
        return "unsupported"
      }
      guard ActivityAuthorizationInfo().areActivitiesEnabled else {
        return "disabled"
      }

      let now = Date()
      guard !Activity<PaymentActivityAttributes>.activities.contains(where: {
        $0.attributes.expiresAt > now && $0.activityState == .active
      }) else {
        return "already-active"
      }

      let expiresAt = now.addingTimeInterval(durationMs / 1000)
      let attributes = PaymentActivityAttributes(
        title: title,
        expiredTitle: expiredTitle,
        description: description,
        amount: amount,
        stepTitles: stepTitles,
        expiresAt: expiresAt
      )
      let content = ActivityContent(
        state: PaymentActivityAttributes.ContentState(activeStep: 1),
        staleDate: expiresAt
      )
      _ = try Activity.request(attributes: attributes, content: content, pushType: nil)
      return "started"
    }.runOnQueue(.main)

    AsyncFunction("update") { (activeStep: Int) in
      let activities = Activity<PaymentActivityAttributes>.activities
      for activity in activities {
        await activity.update(
          ActivityContent(
            state: PaymentActivityAttributes.ContentState(activeStep: activeStep),
            staleDate: activity.attributes.expiresAt
          )
        )
      }
      return !activities.isEmpty
    }

    AsyncFunction("end") {
      for activity in Activity<PaymentActivityAttributes>.activities {
        await activity.end(nil, dismissalPolicy: .immediate)
      }
    }

    OnAppBecomesActive {
      guard supportsLiveActivities else {
        return
      }

      Task {
        for activity in Activity<PaymentActivityAttributes>.activities where activity.attributes.expiresAt <= Date() {
          await activity.end(nil, dismissalPolicy: .immediate)
        }
      }
    }
  }
}
