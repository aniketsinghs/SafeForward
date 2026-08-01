import { SampleMessage } from '../types';

export const SAMPLE_MESSAGES: SampleMessage[] = [
  {
    id: 'lottery',
    label: 'Try: Fake Lottery Win',
    tag: 'Scam',
    text: `CONGRATULATIONS! Your mobile number was selected in the International Mega Millions Online Draw 2026. You have won $750,000 USD! To claim your prize, reply immediately with your full name, home address, and bank account details, or pay a small processing fee of $250 via iTunes gift card to process your transfer. Call agent Mr. John at +1-800-555-0199 now!`,
  },
  {
    id: 'bank',
    label: 'Try: Fake Bank Alert',
    tag: 'Phishing',
    text: `U.R.G.E.N.T: Security Alert from First National Bank. Your debit card ending in #4912 has been BLOCKED due to suspicious login attempt from outside your country. Verify your identity and unlock your account immediately by clicking: http://bank-secure-verify-update.com/login or your account will be permanently suspended within 2 hours. Do not ignore.`,
  },
  {
    id: 'health',
    label: 'Try: Health Misinformation',
    tag: 'Misinformation',
    text: `Forwarded many times: IMPORTANT HEALTH WARNING FROM TOP DOCTORS!! Boiling garlic and drinking it with hot lemon juice twice a day completely kills all viruses in 24 hours and cures high blood pressure permanently! Big Pharma doesn't want you to know this simple secret. Share this with 10 friends and family members to save lives today!`,
  },
  {
    id: 'family',
    label: 'Try: Safe Family Message',
    tag: 'Safe',
    text: `Hi Grandma! Hope you're having a wonderful Sunday morning. Just checking in to see if you're free for lunch this Wednesday at 1:00 PM? Mom said she can pick you up around 12:30 PM. Let me know whenever you get a chance! Love you!`,
  },
];
