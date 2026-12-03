export const TOKEN_STORAGE_KEY = "authToken";
export const USERS_STORAGE_KEY = "registeredUsers";
export const CURRENT_USER_STORAGE_KEY = "currentUser";
export const USER_DETAILS_STORAGE_KEY = "userDetails";

export function getAuthToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}
