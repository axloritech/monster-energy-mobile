import React, { createContext, useContext, useEffect, useReducer, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Action, initialState, orderReference, parseStoredState, reducer, State } from './cart';
const STORAGE_KEY = '@monster-demo/cart-v1';
type Context = State & {
  ready: boolean;
  storageError: boolean;
  dispatch: React.Dispatch<Action>;
  placeOrder: () => string | null;
};
const CartContext = createContext<Context | null>(null);
export function CartProvider({ children }: React.PropsWithChildren) {
  const [state, reactDispatch] = useReducer(reducer, initialState);
  const stateRef = useRef(state);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const errorRef = useRef(false);
  const mounted = useRef(true);
  function reportStorageError(value: boolean) {
    if (mounted.current && errorRef.current !== value) {
      errorRef.current = value;
      setStorageError(value);
    }
  }
  const queue = useRef(Promise.resolve());
  const readyRef = useRef(false);
  const dispatch: React.Dispatch<Action> = (action) => {
    if (!readyRef.current && action.type !== 'hydrate') return;
    stateRef.current = reducer(stateRef.current, action);
    reactDispatch(action);
  };
  useEffect(() => {
    let alive = true;
    mounted.current = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (alive) dispatch({ type: 'hydrate', state: parseStoredState(raw) });
      })
      .catch(() => {
        if (alive) reportStorageError(true);
      })
      .finally(() => {
        if (alive) {
          readyRef.current = true;
          setReady(true);
        }
      });
    return () => {
      alive = false;
      mounted.current = false;
    };
  }, []);
  useEffect(() => {
    if (!ready) return;
    // Serialize writes so rapid taps cannot persist an older bag over a newer bag.
    queue.current = queue.current
      .then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)))
      .then(() => reportStorageError(false))
      .catch(() => reportStorageError(true));
  }, [ready, state]);
  function placeOrder() {
    if (!readyRef.current || !stateRef.current.lines.length) return null;
    const reference = orderReference();
    dispatch({ type: 'order', reference, createdAt: new Date().toISOString() });
    return reference;
  }
  return (
    <CartContext.Provider value={{ ...state, ready, storageError, dispatch, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside CartProvider');
  return value;
}
