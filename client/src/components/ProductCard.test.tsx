/**
 * Add to cart, signed out.
 *
 * The reported bug: on the demo storefront a visitor who was not signed in
 * clicked "Add to cart" and nothing happened — no item added, no message, no
 * hint that an account was needed. The button was `disabled={!isAuthenticated}`,
 * so the click was swallowed before any handler ran.
 *
 * There is no guest cart to fall back on: `/cart` mounts authenticateJWT on the
 * whole router and the Cart model requires a customerId. So the only correct
 * client behaviour is "do not add, and say why".
 *
 * These tests pin both halves: the visitor is told, and no cart request is made.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';

import authReducer, { setCredentials } from '../store/authSlice';
import wishlistReducer from '../store/wishlistSlice';
import comparisonReducer from '../store/comparisonSlice';
import cartReducer from '../store/cartSlice';
import notificationReducer from '../store/notificationSlice';
import ProductCard from './ProductCard';
import { SIGN_IN_TO_ADD_TO_CART } from '../utils/signInPrompt';
import type { Product } from '../types';

// The mutation is the thing that must NOT run for a guest.
const cartMock = vi.hoisted(() => ({ mutateAsync: vi.fn(), isPending: false }));
vi.mock('../hooks/useCart', () => ({ useAddToCart: () => cartMock }));

// react-hot-toast is the app's feedback channel; assert on the call.
const toastMock = vi.hoisted(() => ({ error: vi.fn(), success: vi.fn() }));
vi.mock('react-hot-toast', () => ({ default: toastMock, toast: toastMock }));

const product = {
  _id: 'p1',
  name: 'Wool Coat',
  description: 'A coat',
  price: 200,
  discount: 0,
  stock: 5,
  images: [],
  sizes: [],
  averageRating: 4,
  reviewCount: 3,
  inStock: true,
} as unknown as Product;

function renderCard() {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      wishlist: wishlistReducer,
      comparison: comparisonReducer,
      cart: cartReducer,
      notifications: notificationReducer,
    },
  });
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter>
          <ProductCard product={product} />
        </MemoryRouter>
      </Provider>
    ),
  };
}

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
  cleanup();
});

describe('add to cart as a signed-out visitor', () => {
  it('tells the visitor to sign in instead of failing silently', () => {
    renderCard();
    fireEvent.click(screen.getByRole('button', { name: /add to cart/i }));
    expect(toastMock.error).toHaveBeenCalledWith(
      SIGN_IN_TO_ADD_TO_CART,
      expect.objectContaining({ id: 'sign-in-required' })
    );
  });

  it('leaves the button clickable so the click is not swallowed', () => {
    renderCard();
    // The old bug: this button was disabled for guests, so a click produced
    // literally nothing — no toast, no request, no explanation.
    expect(screen.getByRole('button', { name: /add to cart/i }).hasAttribute('disabled')).toBe(false);
  });

  it('sends no cart request', () => {
    renderCard();
    fireEvent.click(screen.getByRole('button', { name: /add to cart/i }));
    expect(cartMock.mutateAsync).not.toHaveBeenCalled();
  });
});

describe('add to cart as a signed-in customer', () => {
  it('still adds to the cart', async () => {
    cartMock.mutateAsync.mockResolvedValue({ items: [], subtotal: 0 });
    const { store } = renderCard();
    // Signing in re-renders the card; act() flushes that before the click so
    // the handler is not reading the guest state it mounted with.
    act(() => {
      store.dispatch(
        setCredentials({
          user: { _id: 'u1', email: 'shopper@example.com', role: 'customer' } as never,
          accessToken: 'token',
        })
      );
    });

    fireEvent.click(screen.getByRole('button', { name: /add to cart/i }));

    expect(cartMock.mutateAsync).toHaveBeenCalledWith(
      expect.objectContaining({ productId: 'p1', quantity: 1 })
    );
    expect(toastMock.error).not.toHaveBeenCalled();
  });
});
