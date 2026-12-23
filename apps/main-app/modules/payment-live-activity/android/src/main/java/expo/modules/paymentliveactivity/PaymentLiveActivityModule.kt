package expo.modules.paymentliveactivity

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.os.Build
import androidx.core.app.NotificationCompat
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

private const val CHANNEL_ID = "payment-live-activity"
private const val NOTIFICATION_ID = 1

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
    val notification = NotificationCompat.Builder(context, CHANNEL_ID)
      .setSmallIcon(android.R.drawable.ic_popup_sync)
      .setContentTitle(update.title)
      .setContentText("${update.description} · ${update.amount} · ${update.stepTitles[activeStep - 1]}")
      .setContentIntent(openApp)
      .setVisibility(Notification.VISIBILITY_PRIVATE)
      .setOngoing(true)
      .setRequestPromotedOngoing(true)
      .setOnlyAlertOnce(true)
      .setProgress(update.stepTitles.size, activeStep, false)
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
