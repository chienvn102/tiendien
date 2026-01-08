import notifee, {
    AndroidImportance,
    TimestampTrigger,
    TriggerType,
    RepeatFrequency,
} from '@notifee/react-native';

const CHANNEL_ID = 'electricity_reminder';
const NOTIFICATION_ID = 'monthly_reminder';

/**
 * Request notification permission
 */
export async function requestNotificationPermission(): Promise<boolean> {
    const settings = await notifee.requestPermission();
    return settings.authorizationStatus >= 1; // AUTHORIZED or PROVISIONAL
}

/**
 * Create notification channel (Android only)
 */
export async function createNotificationChannel(): Promise<void> {
    await notifee.createChannel({
        id: CHANNEL_ID,
        name: 'Nhắc thanh toán tiền điện',
        importance: AndroidImportance.HIGH,
        sound: 'default',
    });
}

/**
 * Schedule monthly notification on the 24th
 */
export async function scheduleMonthlyNotification(): Promise<void> {
    // Cancel existing scheduled notification
    await notifee.cancelNotification(NOTIFICATION_ID);

    // Calculate next 24th
    const now = new Date();
    let nextDate = new Date(now.getFullYear(), now.getMonth(), 24, 9, 0, 0); // 9:00 AM

    // If past the 24th this month, schedule for next month
    if (now.getDate() > 24 || (now.getDate() === 24 && now.getHours() >= 9)) {
        nextDate = new Date(now.getFullYear(), now.getMonth() + 1, 24, 9, 0, 0);
    }

    const trigger: TimestampTrigger = {
        type: TriggerType.TIMESTAMP,
        timestamp: nextDate.getTime(),
        repeatFrequency: RepeatFrequency.NONE, // We'll reschedule after each notification
    };

    await notifee.createTriggerNotification(
        {
            id: NOTIFICATION_ID,
            title: 'Nhắc thanh toán tiền điện',
            body: 'Hôm nay là ngày 24, vui lòng kiểm tra và thanh toán hóa đơn tiền điện.',
            android: {
                channelId: CHANNEL_ID,
                pressAction: {
                    id: 'default',
                },
            },
        },
        trigger,
    );

    console.log('Scheduled notification for:', nextDate.toLocaleString());
}

/**
 * Initialize notifications - call once on app start
 */
export async function initializeNotifications(): Promise<void> {
    const hasPermission = await requestNotificationPermission();

    if (hasPermission) {
        await createNotificationChannel();
        await scheduleMonthlyNotification();
    }
}

/**
 * Show immediate test notification
 */
export async function showTestNotification(): Promise<void> {
    await notifee.displayNotification({
        title: 'Test thông báo',
        body: 'Thông báo hoạt động bình thường!',
        android: {
            channelId: CHANNEL_ID,
            pressAction: {
                id: 'default',
            },
        },
    });
}
