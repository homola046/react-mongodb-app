const APPWRITE_MESSAGES = {
  user_already_exists: 'A user with this email already exists.',
  user_invalid_credentials: 'Invalid email or password.',
  general_unauthorized_scope: 'You do not have permission to perform this action.',
  general_argument_invalid: 'Something went wrong with password.',
  user_unauthorized: 'First, you must log in.',
  storage_file_not_found: 'The avatar file was not found in the bucket.',
  storage_invalid_file_size: 'The uploaded file exceeded the allowed size.',
  storage_invalid_file_type: 'This file format is not allowed in the bucket.',
  document_not_found: 'The requested document does not exist in the database.',
  collection_not_found: 'The collection was not found in the Appwrite database.',
  database_not_found: 'The database in Appwrite was not found.',
  general_rate_limit_exceeded: 'Too many requests in a short time. Please try again in a moment.',
  network_error: 'Failed to connect to the Appwrite server. Check your internet connection.',
};

/**
 * Převede libovolnou chybu (AppwriteException, Error, string, objekt)
 * na jednotný objekt pro zobrazení v UI.
 *
 * @param {unknown} err
 * @returns {{
 *   message: string,
 *   originalMessage: string,
 *   code: number | string | null,
 *   type: string | null,
 *   response: unknown
 * } | null}
 */
export function parseAppwriteError(err) {
  if (!err) {
    return null;
  }

  if (typeof err === 'string') {
    return {
      message: err,
      originalMessage: err,
      code: null,
      type: null,
      response: null,
    };
  }

  const errorObj = typeof err === 'object' ? err : {};

  const code =
    typeof errorObj.code === 'number' || typeof errorObj.code === 'string'
      ? errorObj.code
      : null;

  const type =
    typeof errorObj.type === 'string' && errorObj.type.trim() !== ''
      ? errorObj.type
      : null;

  const originalMessage =
    typeof errorObj.message === 'string' && errorObj.message.trim() !== ''
      ? errorObj.message
      : 'Unexpected error while communicating with Appwrite.';

  const response = errorObj.response ?? null;

  const translatedByType = type ? APPWRITE_MESSAGES[type] : null;
  const translatedByCode =
    code === 401
      ? 'The session has expired or you are not logged in (401).'
      : code === 404
        ? 'The requested record or resource was not found (404).'
        : code === 409
          ? 'The record already exists or a data conflict occurred (409).'
          : code === 429
            ? 'Request limit exceeded (429). Try again in a moment.'
            : null;

  const message = translatedByType || translatedByCode || originalMessage;

  return {
    message,
    originalMessage,
    code,
    type,
    response,
  };
}