export const initialAuthState = {
  user: null,          // aktuálně přihlášený uživatel + profil z kolekce users
  users: [],         // seznam všech registrovaných uživatelů
  loading: false,      // probíhá asynchronní požadavek
  error: null,         // validační nebo aplikační chyba
  appwriteError: null, // chyba z Appwrite SDK
  alertMessage: null,  // stavová zpráva pro uživatele
};

export const AUTH_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_USER: 'SET_USER',
  SET_USERS: 'SET_USERS',
  SET_ERROR: 'SET_ERROR',
  SET_APPWRITE_ERROR: 'SET_APPWRITE_ERROR',
  SET_ALERT: 'SET_ALERT',
  CLEAR_MESSAGES: 'CLEAR_MESSAGES',
  LOGOUT: 'LOGOUT',
};

export function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };

    case AUTH_ACTIONS.SET_USER:
      return {
        ...state,
        user: action.payload,
        loading: false,
        error: null,
        appwriteError: null,
      };

    case AUTH_ACTIONS.SET_USERS:
      return {
        ...state,
        users: action.payload,
        loading: false,
      };

    case AUTH_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case AUTH_ACTIONS.SET_APPWRITE_ERROR:
      return {
        ...state,
        appwriteError: action.payload,
        loading: false,
      };

    case AUTH_ACTIONS.SET_ALERT:
      return {
        ...state,
        alertMessage: action.payload,
      };

    case AUTH_ACTIONS.CLEAR_MESSAGES:
      return {
        ...state,
        error: null,
        appwriteError: null,
        alertMessage: null,
      };

    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        loading: false,
        error: null,
        appwriteError: null,
      };

    default:
      return state;
  }
}
