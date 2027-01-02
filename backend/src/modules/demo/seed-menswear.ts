/**
 * ONE-OFF maintenance route: load the menswear range into the demo store's
 * database. Added so the range can be written by the server that already holds
 * the database connection, without the connection string ever leaving it.
 *
 * Guard: the caller must present a token whose SHA-256 matches the constant
 * below. The token itself is not in the repository; only its digest is, and a
 * digest cannot be used to call the route. Without a match the route answers
 * 404 like any other unknown path.
 *
 * Safe to call twice: it deletes the store's products and categories before
 * writing them, so the store always ends up with exactly the catalogue.
 *
 * Remove this file and its one line in demo.routes.ts once the range is loaded.
 */
import crypto from 'crypto';
import { Request, Response } from 'express';
import { Store } from '../stores/store.model';
import { Product } from '../products/product.model';
import { Category } from '../categories/category.model';
import { CATALOGUE, CATEGORY_TREE } from '../../scripts/menswear-catalogue';

const SLUG = 'demo-store';
const TOKEN_SHA256 = '5bc43d54369a1ad5221d7d1f5d9b302f6dc1974d09fcd68724e55446af815234';

export async function seedMenswearHandler(req: Request, res: Response): Promise<void> {
  const provided = String((req.query.token as string) ?? '');
  const digest = crypto.createHash('sha256').update(provided).digest('hex');
  const ok =
    digest.length === TOKEN_SHA256.length &&
    crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(TOKEN_SHA256));
  if (!ok) {
    res.status(404).json({ message: 'Not found' });
    return;
  }

  const store = await Store.findOne({ slug: SLUG }).lean();
  if (!store) {
    res.status(404).json({ message: 'No store with that slug in this database.' });
    return;
  }
  const storeId = (store as { _id: unknown })._id;

  const removedProducts = await Product.deleteMany({ storeId } as never);
  const removedCategories = await Category.deleteMany({ storeId } as never);

  const ids: Record<string, unknown> = {};
  for (const c of CATEGORY_TREE) {
    const doc = await Category.create({
      storeId,
      name: c.name,
      slug: c.slug,
      parentId: c.parent ? ids[c.parent] : null,
      level: c.parent ? 1 : 0,
    } as never);
    ids[c.slug] = (doc as unknown as { _id: unknown })._id;
  }

  for (const item of CATALOGUE) {
    await Product.create({
      storeId,
      name: item.name,
      description: item.description,
      price: item.price,
      discount: item.discount,
      stock: item.stock,
      categoryId: ids[item.category],
      images: item.images,
      cardImage: item.cardImage,
      sizes: item.sizes,
      averageRating: item.averageRating,
      reviewCount: item.reviewCount,
    } as never);
  }

  res.json({
    ok: true,
    store: SLUG,
    replacedProducts: removedProducts.deletedCount,
    replacedCategories: removedCategories.deletedCount,
    products: CATALOGUE.length,
    categories: CATEGORY_TREE.length,
  });
}
