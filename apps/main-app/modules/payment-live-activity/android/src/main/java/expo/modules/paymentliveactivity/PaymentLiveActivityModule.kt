package expo.modules.paymentliveactivity

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.pm.PackageManager
import android.content.res.Configuration
import android.graphics.Color
import android.graphics.drawable.Icon
import android.os.Build
import androidx.core.app.NotificationCompat
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

private const val CHANNEL_ID = "payment-live-activity"
private const val NOTIFICATION_ID = 1
private const val DEFAULT_NOTIFICATION_ICON = "expo.modules.notifications.default_notification_icon"

class PaymentLiveActivityModule : Module() {
  private var liveUpdate: LiveUpdate? = null

  override fun definition() = ModuleDefinition {
    Name("PaymentLiveActivity")

    AsyncFunction("start") {
      title: String,
      _: String,
      description: String,
      amount: String,
      stepTitles: List<String>,
      durationMs: Long
      ->
      val context = checkNotNull(appContext.reactContext)
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.BAKLAVA) {
        return@AsyncFunction "unsupported"
      }
      if (liveUpdate != null) {
        return@AsyncFunction "already-active"
      }
      liveUpdate = LiveUpdate(title, description, amount, stepTitles, durationMs)
      if (postLiveUpdate(context, liveUpdate!!, 1)) "started" else "disabled"
    }

    AsyncFunction("update") { activeStep: Int ->
      val context = appContext.reactContext ?: return@AsyncFunction false
      val update = liveUpdate ?: return@AsyncFunction false
      postLiveUpdate(context, update, activeStep)
    }

    AsyncFunction("end") {
      val context = appContext.reactContext ?: return@AsyncFunction false
      context.getSystemService(NotificationManager::class.java)
        .cancel(CHANNEL_ID, NOTIFICATION_ID)
      liveUpdate = null
      true
    }
  }

  @android.annotation.TargetApi(Build.VERSION_CODES.BAKLAVA)
  private fun postLiveUpdate(
    context: Context,
    update: LiveUpdate,
    activeStep: Int
  ): Boolean {
    val manager = context.getSystemService(NotificationManager::class.java)
    if (!manager.areNotificationsEnabled() ||
      !manager.canPostPromotedNotifications()
    ) {
      return false
    }

    val channel = NotificationChannel(CHANNEL_ID, update.title, NotificationManager.IMPORTANCE_DEFAULT).apply {
      setSound(null, null)
      enableVibration(false)
    }
    manager.createNotificationChannel(channel)

    val launchIntent = checkNotNull(context.packageManager.getLaunchIntentForPackage(context.packageName))
    val openApp = PendingIntent.getActivity(context, NOTIFICATION_ID, launchIntent, PendingIntent.FLAG_IMMUTABLE)
    val appInfo = context.packageManager.getApplicationInfo(
      context.packageName,
      PackageManager.ApplicationInfoFlags.of(PackageManager.GET_META_DATA.toLong())
    )
    val smallIcon = appInfo.metaData?.getInt(DEFAULT_NOTIFICATION_ICON, appInfo.icon) ?: appInfo.icon
    val stepTitle = update.stepTitles.getOrNull(activeStep - 1)
      ?: error("Invalid payment Live Update step: $activeStep")
    val stepCount = update.stepTitles.size
    val stepCounter = "$activeStep/$stepCount"
    val nightMode = context.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK
    // Match the checkout Stepper's foreground.accent token.
    val accent = if (nightMode == Configuration.UI_MODE_NIGHT_YES) {
      Color.rgb(109, 139, 238)
    } else {
      Color.rgb(11, 62, 227)
    }
    val notification = NotificationCompat.Builder(context, CHANNEL_ID)
      .setSmallIcon(smallIcon)
      .setLargeIcon(Icon.createWithResource(context, appInfo.icon))
      .setContentTitle("$stepCounter · $stepTitle · ${update.amount}")
      .setContentText("${update.title} · ${update.description}")
      .setShortCriticalText(stepCounter)
      .setContentIntent(openApp)
      .setVisibility(Notification.VISIBILITY_PRIVATE)
      .setOngoing(true)
      .setRequestPromotedOngoing(true)
      .setOnlyAlertOnce(true)
      .setColor(accent)
      .setProgress(stepCount, activeStep, false)
      .setTimeoutAfter(update.durationMs)
      .build()

    manager.notify(CHANNEL_ID, NOTIFICATION_ID, notification)
    return true
  }
}

private data class LiveUpdate(
  val title: String,
  val description: String,
  val amount: String,
  val stepTitles: List<String>,
  val durationMs: Long
)
