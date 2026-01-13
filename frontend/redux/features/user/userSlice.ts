import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Role = "General" | "Student" | "Teacher" | "Parent" | "SuperAdmin";

export interface ICurrentUser {
  email: string;
  username: string;
  _id: string;
  role: Role;
  isEmailVerified: boolean;
  profilePicture: string;
  plan: {
    planType: "Basic" | "Standard" | "Premium" | "None";
    dateActivated: Date;
  };
  gender: "male" | "female";
  userClass: string;
  level: string;
  affiliationId?: string;
}

interface UserState {
  currentUser: ICurrentUser | null;
  token?: string;
}

const initialState: UserState = {
  currentUser: null,
  token: ""
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: (
      state,
      action: PayloadAction<{ currentUser: ICurrentUser; token?: string }>
    ) => {
      state.currentUser = action.payload.currentUser;
      if (action.payload.token) {
        state.token = action.payload.token;
      }
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
    updatePlan: (
      state,
      action: PayloadAction<{
        plan: {
          dateActivated: Date;
          planType: "Basic" | "Standard" | "Premium" | "None";
        };
        affiliationId: string;
      }>
    ) => {
      if (state.currentUser) {
        state.currentUser.plan = action.payload.plan;
        state.currentUser.affiliationId = action.payload.affiliationId;
      }
    },
  },
});

export const { setUserData, updatePlan , setToken} = userSlice.actions;

export default userSlice.reducer;
