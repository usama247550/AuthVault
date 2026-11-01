import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../api/axiosInstance.js";

// PROFILE API
export const profile = createAsyncThunk(
  "auth/profile",
  async (_, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const { data } = await axiosInstance.get("/api/v1/profile", config);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// UPDATE PROFILE API
export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (myForm, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };
      const { data } = await axiosInstance.put(
        "/api/v1/profile/update",
        myForm,
        config,
      );
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Profile not updated, Try again later",
      );
    }
  },
);

//  UPDATE PASSWORD API
export const updatePassword = createAsyncThunk(
  "auth/updatePassword",
  async (myForm, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };

      const { data } = await axiosInstance.put(
        "/api/v1/password/update",
        myForm,
        config,
      );
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Password not updated, Try again later",
      );
    }
  },
);

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  success: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearSuccess: (state) => {
      state.success = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // PROFILE
    builder
      .addCase(profile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(profile.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload?.user;
        state.isAuthenticated = true;
      })
      .addCase(profile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message || "Something went wrong";
      });

    // UPDATE PROFILE
    builder
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload?.user;
        state.success = action.payload?.success;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message || "Something went wrong";
      });

    // UPDATE PASSWORD
    builder
      .addCase(updatePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePassword.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.success = action.payload?.success;
      })
      .addCase(updatePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message || "Something went wrong";
      });
  },
});

export const { clearSuccess, clearError } = userSlice.actions;
export default userSlice.reducer;
