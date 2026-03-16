/**
 * Redux Store
 *
 * Built with @reduxjs/toolkit's configureStore so that:
 *  - Redux DevTools Extension works out of the box (visible in browser inspector)
 *  - The `patients` slice is inspectable at state.patients.*
 *
 * redux-saga middleware is injected manually via getDefaultMiddleware().concat()
 * so it coexists with RTK's built-in middleware (serializability checker, etc.).
 */

import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import reducer from './reducer';
import rootSaga from './saga';

// 1. Create saga middleware instance
const sagaMiddleware = createSagaMiddleware();

// 2. Configure store (RTK) – expose as `patients` slice in DevTools
const store = configureStore({
  reducer: {
    patients: reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // redux-saga internally uses non-serialisable task objects – suppress false warnings
      serializableCheck: false,
      thunk: false, // we use saga instead of thunk
    }).concat(sagaMiddleware),

  // Enable Redux DevTools in development
  devTools: process.env.NODE_ENV !== 'production',
});

// 3. Run root saga AFTER store is created
sagaMiddleware.run(rootSaga);

export default store;
