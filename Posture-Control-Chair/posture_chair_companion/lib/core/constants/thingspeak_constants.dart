/// Hard-coded ThingSpeak credentials.
/// Swap these values with your real Channel ID and Read API Key.
abstract final class ThingSpeakConstants {
  static const channelId  = '3428380';
  static const readApiKey = 'MZ1EEJ9SI6CV0PDR';

  /// How often (in seconds) the service polls for new data.
  static const pollIntervalSeconds = 15;
}
