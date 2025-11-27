import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosClient from "../../../api/axiosClient";

export type Announcement = {
  _id?: string;
  title: string;
  body: string;
  author?: string;
  semester: string;
  pinned?: boolean;
  createdAt?: string;
};

type State = {
  items: Announcement[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  pageSize: number;
};

const initialState: State = {
  items: [],
  loading: false,
  error: null,
  total: 0,
  page: 1,
  pageSize: 10,
};

export const fetchAnnouncements = createAsyncThunk(
  "announcements/fetch",
  async ({
    page = 1,
    pageSize = 10,
    searchTerm = "",
    semester = "", 
    
  }: {
    page?: number;
    pageSize?: number;
    searchTerm?: string;
    semester?: string;
  }) => {
    const res = await axiosClient.get(`/announcement/list`, {
      params: { page, pageSize, searchTerm , semester },
    });
    return res.data; 
  }
);
export const addAnnouncement = createAsyncThunk(
  "announcements/add",
  async (data: Announcement) => {
    const res = await axiosClient.post(`/announcement`, data);
    return res.data;
  }
);

export const updateAnnouncement = createAsyncThunk(
  "announcements/update",
  async ({ id, data }: { id: string; data: Partial<Announcement> }) => {
    const res = await axiosClient.put(`/announcement/${id}`, data);
    return res.data;
  }
);

export const deleteAnnouncement = createAsyncThunk(
  "announcements/delete",
  async (id: string) => {
    await axiosClient.delete(`/announcement/${id}`);
    return id;
  }
);

export const getAnnouncementById = createAsyncThunk(
  "announcements/getOne",
  async (id: string) => {
    const res = await axiosClient.get(`/announcement/${id}`);
    return res.data;
  }
);

const AnnouncementSlice = createSlice({
  name: "announcements",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addAnnouncement.fulfilled, (s, action) => {
        s.items.unshift(action.payload); // بيظهر فـ UI فورًا بدون refresh
      })

      .addCase(updateAnnouncement.fulfilled, (s, action) => {
        s.items = s.items.map((a) =>
          a._id === action.payload._id ? action.payload : a
        );
      })

      .addCase(deleteAnnouncement.fulfilled, (s, action) => {
        s.items = s.items.filter((a) => a._id !== action.payload);
      })

      .addCase(getAnnouncementById.fulfilled, (s, action) => {
        s.items = [action.payload]; // لو الصفحة خاصة بواحد فقط
      })
      .addCase(fetchAnnouncements.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchAnnouncements.fulfilled, (s, action) => {
        s.loading = false;
        s.items = action.payload.data;
        s.total = action.payload.total;
        s.page = action.payload.page;
        s.pageSize = action.payload.pageSize;
      })
      .addCase(fetchAnnouncements.rejected, (s, action) => {
        s.loading = false;
        s.error = action.error.message ?? "Error";
      });
  },
});

export default AnnouncementSlice.reducer;
