import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const KEY_API = "http://localhost:3000/tasks";

interface Task {
  id: number;
  title: string;
  priority: string;
  isDone: boolean;
}

interface TaskState {
  status: "idle" | "pending" | "fulfilled" | "rejected";
  tasks: Task[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  error: any;
}

const initialState: TaskState = {
  status: "idle",
  tasks: [],
  error: null,
};

export const fetchData = createAsyncThunk("task/fetchData", async () => {
  try {
    const res = await axios.get(KEY_API);
    return res.data;
  } catch (error) {
    return error;
  }
});

export const addTask = createAsyncThunk("task/addTask", async (data: Task) => {
  try {
    const res = await axios.post(KEY_API, data);
    return res.data;
  } catch (error) {
    return error;
  }
});

export const deleteTask = createAsyncThunk(
  "task/deleteTask",
  async (id: number) => {
    try {
      await axios.delete(`${KEY_API}/${id}`);
      return id;
    } catch (error) {
      return error;
    }
  }
);

export const updateTask = createAsyncThunk(
  "task/updateTask",
  async (data: Task) => {
    try {
      console.log("Updating task:", data);
      const res = await axios.put(`${KEY_API}/${data.id}`, data);
      console.log("Response from server:", res.data);
      return res.data;
    } catch (error) {
      console.error("Error updating task:", error);
      return error;
    }
  }
);

export const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.status = "pending";
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.tasks = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;
      })
      // chỗ thêm mới task
      .addCase(addTask.pending, (state) => {
        state.status = "pending";
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.tasks.push(action.payload);
      })
      .addCase(addTask.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;
      })
      // chỗ xóa task
      .addCase(deleteTask.pending, (state) => {
        state.status = "pending";
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;
      })
      // chỗ sửa task
      .addCase(updateTask.pending, (state) => {
        state.status = "pending";
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.tasks = state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        );
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;
      });
  },
});

export default taskSlice.reducer;
