export const smsConsentLabel =
  'I agree to receive automated texts from MR Agentix LLC about my inquiry, discovery call scheduling and appointment reminders.';
export const smsConsentDetails =
  'Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not required to submit this form or make a purchase.';

// Keep the original contact phone for non-SMS requests. Bind opt-in to one normalized number.
export function smsNumber(phone: string): string | null {
  const match = /^(?:\+?1)?([2-9]\d{2}[2-9]\d{6})$/.exec(phone.replace(/[\s().-]/g, ''));
  return match ? `+1${match[1]}` : null;
}
