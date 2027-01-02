import crypto from 'crypto';
import { Router, Request, Response } from 'express';
import { sandboxLimiter } from '../../middleware/rateLimiter';
import { createSandboxHandler, cronCleanupHandler } from './demo.controller';
import { Store } from '../stores/store.model';
import { ShippingZone, ShippingRate } from '../shipping/shipping.model';

const router = Router();

// Unauthenticated by design (it mints throwaway demo stores), so it is rate
// limited; the live-sandbox cap in the service is the real backstop.
router.post('/sandbox', sandboxLimiter, createSandboxHandler);

// Daily Vercel cron: delete expired sandboxes. Auth is the CRON_SECRET bearer
// checked in the handler.
router.get('/cron-cleanup', cronCleanupHandler);

// ONE-OFF maintenance route: give the demo store an Egypt delivery zone.
// Guarded by a token digest; delete this block once the zone is written.
const SETUP_TOKEN_SHA256 = '5bc43d54369a1ad5221d7d1f5d9b302f6dc1974d09fcd68724e55446af815234';

router.post('/setup-shipping', async (req: Request, res: Response) => {
  const provided = String((req.query.token as string) ?? '');
  const digest = crypto.createHash('sha256').update(provided).digest('hex');
  const ok =
    digest.length === SETUP_TOKEN_SHA256.length &&
    crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(SETUP_TOKEN_SHA256));
  if (!ok) {
    res.status(404).json({ message: 'Not found' });
    return;
  }

  const store = await Store.findOne({ slug: 'demo-store' }).lean();
  if (!store) {
    res.status(404).json({ message: 'No store with that slug in this database.' });
    return;
  }
  const storeId = (store as { _id: unknown })._id;

  const removedRates = await ShippingRate.deleteMany({ storeId } as never);
  const removedZones = await ShippingZone.deleteMany({ storeId } as never);

  const zone = await ShippingZone.create({
    storeId,
    name: 'Egypt',
    countries: ['EG'],
    isActive: true,
    sortOrder: 0,
  } as never);
  const zoneId = (zone as unknown as { _id: unknown })._id;

  const rate = await ShippingRate.create({
    storeId,
    zoneId,
    name: 'Standard delivery',
    description: 'Flat EGP 50, free over EGP 2,000',
    type: 'free_over',
    flatAmount: 50,
    freeOverThreshold: 2000,
    isActive: true,
    sortOrder: 0,
  } as never);

  res.json({
    ok: true,
    store: 'demo-store',
    removedZones: removedZones.deletedCount,
    removedRates: removedRates.deletedCount,
    zoneName: 'Egypt',
    countries: ['EG'],
    rateName: 'Standard delivery',
    rateType: 'free_over',
    flatAmount: 50,
    freeOverThreshold: 2000,
    rateId: String((rate as unknown as { _id: unknown })._id),
  });
});

export default router;
