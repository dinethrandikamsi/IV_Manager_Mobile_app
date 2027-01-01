// ==========================================================================
// MODULE  : User-Friendly Error Messages
// FILE    : src/services/customerMessage.ts
// PURPOSE : HTTP status codes saha backend errors user ta therena message walata harawima
// ==========================================================================

export function customerMessage(
  status: number,
  detail?: unknown,
  signingIn = false,
): string {
  // Singlish: Status 0 kiyanne network fail wela ho 15s timeout abort wela
  if (!status) {
    return "We couldn't connect to IV Manager. Check your Wi-Fi or mobile data and try again.";
  }

  // Singlish: 500+ backend server errors
  if (status >= 500) {
    return 'IV Manager is temporarily unavailable. Please try again in a moment.';
  }

  // Singlish: 401 - login weddi nam waradi password/email kiyala kiyanawa; naththam session expire kiyala kiyanawa
  if (status === 401) {
    return signingIn
      ? 'Check your email address and password, then try again.'
      : 'Please sign in again to continue.';
  }

  // Singlish: 429 - rate limit (godak parak try karala block wela)
  if (status === 429) {
    return 'There have been too many attempts. Wait a few minutes and try again.';
  }

  // Singlish: Backend eken ena known domain error messages regex walin match karala clear messages denawa
  const message = typeof detail === 'string' ? detail.trim() : '';
  const known: Array<[RegExp, string]> = [
    [
      /^invalid nic format$/i,
      'Enter a NIC with 12 digits, or 9 digits followed by V or X.',
    ],
    [
      /^invalid date of birth$/i,
      'Enter a valid date of birth that is today or earlier.',
    ],
    [/^patient already exists/i, 'A patient with this NIC is already registered.'],
    [
      /^(email already exists|user already exists)/i,
      'An account already uses this email address.',
    ],
    [
      /^no device is assigned to this bed/i,
      'Ask an administrator to assign a monitor to this bed.',
    ],
    [
      /^ask an administrator to assign your account to a ward/i,
      'Ask an administrator to assign you to a ward.',
    ],
    [
      /^this product is inactive/i,
      'This product is unavailable. Choose another IV product.',
    ],
    [
      /^iv session has already ended/i,
      'This IV session has already ended. Refresh to see the latest details.',
    ],
    [
      /^select different primary and backup nurses/i,
      'Choose a primary nurse first, then choose a different backup nurse.',
    ],
    [
      /^the bed or patient has already been assigned/i,
      'This bed or patient already has an assignment. Refresh the list.',
    ],
    [/^a valid prescription id is required/i, 'Choose a prescription to continue.'],
  ];

  for (const [pattern, text] of known) {
    if (pattern.test(message)) {
      return text;
    }
  }

  // Singlish: Role permission nathi unama (403), item nathi unama (404), conflict (409), validation (400/422)
  if (status === 403) {
    return "Your account doesn't have permission to do this. Ask your ward administrator for help.";
  }

  if (status === 404) {
    return "We couldn't find this item. Refresh the list and try again.";
  }

  if (status === 409) {
    return "This change couldn't be saved. Refresh to see the latest details before trying again.";
  }

  if (status === 400 || status === 422) {
    return 'Check the details you entered or selected and try again.';
  }

  return "We couldn't complete your request. Please try again.";
}
