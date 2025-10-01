import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

import candidateReducer from "../features/candidates/candidateSlice";
import interviewReducer from "../features/interview/interviewSlice";

const rootReducer = combineReducers({
  candidates: candidateReducer,
  interview: interviewReducer,
});

// ✅ Persist only candidates. Interview always resets to fresh state.
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["candidates"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);