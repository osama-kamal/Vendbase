import toast from 'react-hot-toast';

/**
 * Feedback for a visitor who taps "Add to cart" without a session.
 *
 * ── Why this exists ──────────────────────────────────────────────────────────
 * `/cart` is authenticated on the server (cart.routes.ts mounts authenticateJWT
 * on the whole router), and there is no guest-cart mechanism anywhere in the
 * backend: no cookie basket, no anonymous cart document. The Cart model is
 * keyed `{storeId, customerId}` with a required customerId. So a signed-out
 * visitor genuinely cannot have a cart — the click has to be answered on the
 * client, and it has to say why.
 *
 * It used to be answered by disabling the button, which is silent: the visitor
 * clicked "Add to cart" on the demo store and nothing happened at all, with no
 * hint that an account was needed. A disabled control cannot explain itself.
 *
 * The message uses the app's existing feedback channel (react-hot-toast, the
 * same one that raises "Added to cart!" and "Please select a size first") and
 * its existing wording for this situation ("Sign in to leave a review",
 * ProductDetailPage). The visitor stays on the page they were shopping: the
 * storefront navbar already carries a "Login" link, so the next step is one
 * click away and does not yank them out of the catalogue mid-browse.
 *
 * A shared `id` collapses repeated clicks onto one toast — without it, five
 * impatient clicks stacked five identical toasts.
 */
export const SIGN_IN_TO_ADD_TO_CART = 'Sign in to add items to your cart';

export function promptSignInToAddToCart(message: string = SIGN_IN_TO_ADD_TO_CART): void {
  toast.error(message, { id: 'sign-in-required', duration: 5000 });
}
