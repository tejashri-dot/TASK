
import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./store/productSlice";

export default configureStore({
  reducer: {
    products: productReducer
  }
});
