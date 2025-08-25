import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  email: string;
  username: string;
  password: string;
}

interface AuthState {
  users: User[];
  isAuthenticated: boolean;
  currentUser: User | null;
}

const loadState = (): AuthState => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("authState");
    if (saved) return JSON.parse(saved) as AuthState;
  }
  return {
    users: [],
    isAuthenticated: false,
    currentUser: null,
  };
};

const initialState: AuthState = loadState();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    register: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
      localStorage.setItem("authState", JSON.stringify(state));
    },
    login: (
      state,
      action: PayloadAction<{ emailOrUsername: string; password: string }>
    ) => {
      const { emailOrUsername, password } = action.payload;
      const foundUser = state.users.find(
        (user) =>
          (user.email === emailOrUsername ||
            user.username === emailOrUsername) &&
          user.password === password
      );
      if (foundUser) {
        state.isAuthenticated = true;
        state.currentUser = foundUser;
      } else {
        state.isAuthenticated = false;
        state.currentUser = null;
      }
      localStorage.setItem("authState", JSON.stringify(state));
    },
  },
});

export const { register, login } = authSlice.actions;
export default authSlice.reducer;
