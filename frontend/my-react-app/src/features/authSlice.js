import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// REGISTER API
export const register = createAsyncThunk(
  "auth/registerUser",
  async (myForm, { rejectWithValue }) => {
    try {
      const link = "/api/v1/register";
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };
      const { data } = await axios.post(link, myForm, config);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Registration failed, Try again later",
      );
    }
  },
);

// LOGIN API
export const login = createAsyncThunk(
  "auth/loginUser",
  async (myForm, { rejectWithValue }) => {
    try {
      const link = "/api/v1/login";
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const { data } = await axios.post(link, myForm, config);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Login failed, Try again later",
      );
    }
  },
);

//FORGOT PASSWORD API
export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (myForm, { rejectWithValue }) => {
    try {
      const link = "/api/v1/password/forgot";
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };

      const { data } = await axios.post(link, myForm, config);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Forgot Password failed");
    }
  },
);

// RESET PASSWORD API
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ myForm, token }, { rejectWithValue }) => {
    try {
      const link = `/api/v1/password/reset/${token}`;
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const { data } = await axios.put(link, myForm, config);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Password not updated, Try again later",
      );
    }
  },
);

// GENRATE TOKEN
export const refreshSession = createAsyncThunk(
  "auth/refreshSession",
  async (_, { rejectWithValue }) => {
    try {
      const link = "/api/v1/refresh-token";
      const { data } = await axios.post(link, {}, { withCredentials: true });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Session expired");
    }
  },
);

// LOGOUT API
export const logout = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/api/v1/logout", {
        withCredentials: true,
      });
      return data;
    } catch (error) {
      return rejectWithValue(error.response.data || "Logout failed");
    }
  },
);

const userFromStorage = localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user"))
  : null;

const initialState = {
  user: userFromStorage,
  isAuthenticated: userFromStorage ? true : false,
  loading: false,
  success: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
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
    // REGISTER
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload?.user;
        state.success = action.payload?.success;
        state.isAuthenticated = true;
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });

    // LOGIN
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload.user;
        state.success = action.payload?.success;
        state.isAuthenticated = true;
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });

    // FORGOT PASSWORD
    builder
      .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.success = action.payload?.success;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });

    // FORGOT PASSWORD
    builder
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.success = action.payload.success;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Something went wrong";
      });

    // REFRESH TOKEN
    builder
      .addCase(refreshSession.fulfilled, (state, action) => {
        state.user = action.payload?.user;
        state.isAuthenticated = true;
        state.error = null;

        localStorage.setItem("user", JSON.stringify(action.payload?.user));
      })
      .addCase(refreshSession.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        localStorage.removeItem("user");
      });

    // LOGOUT
    builder
      .addCase(logout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logout.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = null;
        state.success = action.payload?.success;
        state.isAuthenticated = false;
        localStorage.removeItem("user");
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message || "Something went wrong";
      });
  },
});

export const { clearError, clearSuccess } = authSlice.actions;
export default authSlice.reducer;
