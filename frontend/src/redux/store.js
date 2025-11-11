import { configureStore } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage"; // Defaults to localStorage for web
import { persistReducer, persistStore } from "redux-persist";
import { combineReducers } from "redux";

// Import your reducers
import quizReducer from "./quizslice";
import studentReducer from "./studentSlice";
import transactionReducer from "./transactionslice";
import notificationReducer from "./notificationslice";
import onlineMaterialReducer from "./onlineMaterialSlice";
import calendarReducer from "./calendarSlice";
import userReducer from "./userSlice";
import  assignmentReducer from "./assignmentSlice";

// Create a persist configuration
const persistConfig = {
  key: "root", // The key for localStorage
  storage, // Storage to use (localStorage)
  whitelist: ["userData"], // Specify reducers you want to persist
};

// Combine all reducers
const rootReducer = combineReducers({
  quiz: quizReducer,
  student: studentReducer,
  transaction: transactionReducer,
  notificationLength: notificationReducer,
  onlineMaterial: onlineMaterialReducer,
  calendar: calendarReducer,
  userData: userReducer, // Only this reducer will persist based on the whitelist
  assignment:assignmentReducer
});

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure the store with the persisted reducer
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Disable serializable check for redux-persist
    }),
});

// Create a persistor
export const persistor = persistStore(store);

export default store;
