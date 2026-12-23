import ActivityKit
import Foundation

struct PaymentActivityAttributes: ActivityAttributes {
  struct ContentState: Codable, Hashable {
    let activeStep: Int
  }

  let title: String
  let expiredTitle: String
  let description: String
  let amount: String
  let stepTitles: [String]
  let expiresAt: Date
}
