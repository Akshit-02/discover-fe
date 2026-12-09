const MESSAGES: Record<string, string> = {
  NotAuthorizedException: "Incorrect email or password.",
  UserNotFoundException: "Incorrect email or password.",
  UsernameExistsException: "An account with this email already exists. Try signing in.",
  CodeMismatchException: "That code isn't right. Check your email and try again.",
  ExpiredCodeException: "This code has expired. Request a new one.",
  LimitExceededException: "Too many attempts. Please wait a moment and try again.",
  TooManyRequestsException: "Too many attempts. Please wait a moment and try again.",
  TooManyFailedAttemptsException: "Too many attempts. Please wait a moment and try again.",
  InvalidPasswordException: "Password doesn't meet the requirements.",
  UserAlreadyAuthenticatedException: "You're already signed in.",
  CodeDeliveryFailureException: "We couldn't send the code. Please try again in a moment.",
  InvalidParameterException: "Some of those details look invalid. Check them and try again.",
  NetworkError: "Can't reach the server. Check your connection and try again.",
};

const GENERIC = "Something went wrong. Please try again.";

/**
 * Maps an Amplify/Cognito error to user-facing copy. `overrides` lets a screen word an error for its
 * own context (e.g. password reset has no password to be "incorrect"). Unmapped AWS service errors
 * (`*Exception`) get a generic message so raw backend text is never shown; app-thrown errors keep theirs.
 */
export const authErrorMessage = (error: unknown, overrides?: Record<string, string>) => {
  const name = (error as { name?: string })?.name;
  if (name && overrides?.[name]) return overrides[name];
  if (name && MESSAGES[name]) return MESSAGES[name];
  if (name && /Exception$/.test(name)) return GENERIC;
  return (error as { message?: string })?.message || GENERIC;
};
