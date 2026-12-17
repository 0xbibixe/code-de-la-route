import { z } from 'zod';

/**
 * The CSP forbids eval: run zod without its JIT, which would otherwise probe `new Function` and
 * log a script-src violation. Imported first by every module that defines zod schemas.
 */
z.config({ jitless: true });
