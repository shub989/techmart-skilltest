import { createSlice } from '@reduxjs/toolkit';

interface OrderState {
  orders: any[];
  currentOrder: any;
  loading: boolean;
  error: string | null;
}

const initialState: OrderState = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    // Order reducers will be implemented
  },
});

export default orderSlice.reducer;