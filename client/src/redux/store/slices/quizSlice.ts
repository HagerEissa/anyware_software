import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../../../api/axiosClient";

export type Quiz = {
  _id?: string;
  title: string;
  course?: string;
  semester: string;
  dueDate?: string;
  totalMarks?: number;
  questions?: any[];
};

type State = {
  items: Quiz[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  pageSize: number;
};

const initialState: State = { items: [], loading: false, error: null, total:0, page:1, pageSize:10 };

export const fetchQuizzes = createAsyncThunk(
  "quizzes/fetch",
  async ({ page=1, pageSize=10, searchTerm="" ,semester = ""}: { page?: number; pageSize?: number; searchTerm?: string ;semester?: string;}) => {
    const res = await axiosClient.get(`/quiz/list`, { params: { page, pageSize, searchTerm,semester  } });
    return res.data;
  }
);

const quizSlice = createSlice({
  name: "quizzes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuizzes.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchQuizzes.fulfilled, (s, action) => {
        s.loading = false;
        s.items = action.payload.data;
        s.total = action.payload.total;
        s.page = action.payload.page;
        s.pageSize = action.payload.pageSize;
      })
      .addCase(fetchQuizzes.rejected, (s, action) => {
        s.loading = false;
        s.error = action.error.message ?? "Error";
      });
  }
});

export default quizSlice.reducer;
