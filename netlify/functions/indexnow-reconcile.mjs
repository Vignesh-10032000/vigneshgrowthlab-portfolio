import { scheduledDeploy } from '../indexnow/manifest.mjs';
import { runIndexNow } from '../indexnow/runtime.mjs';

export const config = { schedule: '7,22,37,52 * * * *' };

export default async function handler(_request, context) {
  await runIndexNow(scheduledDeploy(context));
}
