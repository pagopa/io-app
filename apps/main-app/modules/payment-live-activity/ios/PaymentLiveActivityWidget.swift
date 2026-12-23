import ActivityKit
import SwiftUI
import WidgetKit

private extension Color {
  static let ioBlue = Color(red: 11 / 255, green: 62 / 255, blue: 227 / 255)
  static let ioBlueLight = Color(red: 206 / 255, green: 216 / 255, blue: 249 / 255)
  static let ioAppBackgroundDark = Color(red: 14 / 255, green: 15 / 255, blue: 19 / 255)
}

private struct Palette {
  let background: Color
  let primary: Color
  let secondary: Color

  static let dark = Palette(
    background: .ioAppBackgroundDark, primary: .white, secondary: .ioBlueLight)
  static let light = Palette(
    background: .white,
    primary: Color(red: 3 / 255, green: 19 / 255, blue: 68 / 255),
    secondary: Color(red: 99 / 255, green: 107 / 255, blue: 130 / 255))
}

private struct LockScreenView: View {
  @Environment(\.colorScheme) private var colorScheme
  let context: ActivityViewContext<PaymentActivityAttributes>

  var body: some View {
    let palette = colorScheme == .dark ? Palette.dark : Palette.light
    VStack(alignment: .leading, spacing: 12) {
      HStack(spacing: 10) {
        PaymentLogo()
        Text("IO · pagoPA").font(.subheadline.weight(.semibold))
        Spacer()
      }
      HStack(alignment: .firstTextBaseline) {
        Text(context.attributes.title).font(.headline).lineLimit(1)
        Spacer(minLength: 8)
        Text(context.attributes.amount).font(.headline).lineLimit(1).fixedSize()
      }
      if context.isStale {
        Text(context.attributes.expiredTitle).font(.headline)
      } else {
        Text(context.attributes.description)
          .font(.footnote).foregroundStyle(palette.secondary).lineLimit(2)
        ProgressStepper(
          titles: context.attributes.stepTitles, activeStep: context.state.activeStep,
          darkSurface: colorScheme == .dark)
      }
    }
    .padding(.horizontal, 20)
    .padding(.vertical, 16)
    .frame(maxWidth: .infinity, alignment: .leading)
    .foregroundStyle(palette.primary)
    .activityBackgroundTint(palette.background)
    .activitySystemActionForegroundColor(palette.primary)
  }
}

@main
struct PaymentLiveActivityWidget: Widget {
  var body: some WidgetConfiguration {
    ActivityConfiguration(for: PaymentActivityAttributes.self) { context in
      LockScreenView(context: context)
    } dynamicIsland: { context in
      DynamicIsland {
        DynamicIslandExpandedRegion(.leading) {
          logo.padding(.leading, 4)
        }
        DynamicIslandExpandedRegion(.center) {
          Text("IO · pagoPA").font(.subheadline.weight(.semibold))
        }
        DynamicIslandExpandedRegion(.bottom) {
          VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .firstTextBaseline) {
              Text(context.attributes.title)
                .font(.subheadline.weight(.semibold))
                .lineLimit(1)
              Spacer(minLength: 8)
              Text(context.attributes.amount)
                .font(.subheadline.weight(.semibold))
                .lineLimit(1)
                .fixedSize()
            }
            Text(context.attributes.description)
              .font(.caption)
              .foregroundStyle(Color.ioBlueLight)
              .lineLimit(1)
            ProgressStepper(
              titles: context.attributes.stepTitles,
              activeStep: context.state.activeStep
            )
          }
          .padding(.top, 4)
          .padding(.horizontal, 4)
        }
      } compactLeading: {
        logo
      } compactTrailing: {
        Text("\(context.state.activeStep)/\(context.attributes.stepTitles.count)")
          .font(.footnote.weight(.semibold))
          .foregroundStyle(Color.ioBlueLight)
      } minimal: {
        logo
      }
      .keylineTint(.ioBlue)
    }
  }

  private var logo: some View { PaymentLogo() }
}

private struct PaymentLogo: View {
  var body: some View {
    Image("PaymentAppIcon")
      .resizable()
      .scaledToFit()
      .frame(width: 30, height: 30)
      .clipShape(RoundedRectangle(cornerRadius: 7, style: .continuous))
      .accessibilityLabel("IO")
  }
}

private struct ProgressStepper: View {
  let titles: [String]
  let activeStep: Int
  var darkSurface = true

  // Match the checkout Stepper's foreground.accent and foreground.inactive tokens.
  private var accent: Color {
    darkSurface ? Color(red: 109 / 255, green: 139 / 255, blue: 238 / 255) : .ioBlue
  }

  private var track: Color {
    darkSurface
      ? Color(red: 85 / 255, green: 92 / 255, blue: 112 / 255)
      : Color(red: 210 / 255, green: 214 / 255, blue: 227 / 255)
  }

  private var activeForeground: Color {
    darkSurface ? .ioAppBackgroundDark : .white
  }

  private var labelColor: Color {
    darkSurface ? Palette.dark.primary : Palette.light.primary
  }

  var body: some View {
    HStack(alignment: .top, spacing: 0) {
      ForEach(titles.indices, id: \.self) { index in
        let step = index + 1
        ZStack(alignment: .top) {
          HStack(spacing: 0) {
            line(filled: step <= activeStep).opacity(index == 0 ? 0 : 1)
            line(filled: step < activeStep).opacity(index == titles.count - 1 ? 0 : 1)
          }
          .frame(height: 24)
          VStack(spacing: 4) {
            ZStack {
              Circle()
                .fill(step <= activeStep ? accent : track)
                .frame(width: 24, height: 24)
              if step < activeStep {
                Image(systemName: "checkmark")
                  .font(.system(size: 11, weight: .bold))
                  .foregroundStyle(activeForeground)
              } else {
                Text("\(step)")
                  .font(.system(size: 11, weight: .semibold))
                  .foregroundStyle(step == activeStep ? activeForeground : labelColor)
              }
            }
            Text(titles[index])
              .font(.system(size: 9, weight: .medium))
              .foregroundStyle(labelColor)
              .lineLimit(1)
              .minimumScaleFactor(0.7)
          }
        }
        .frame(maxWidth: .infinity)
      }
    }
  }

  private func line(filled: Bool) -> some View {
    Rectangle()
      .fill(filled ? accent : track)
      .frame(height: 2)
      .frame(maxWidth: .infinity)
      .padding(.top, 0)
  }
}
