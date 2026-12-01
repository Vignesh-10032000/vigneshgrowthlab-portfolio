import { successfulDeploy } from '../indexnow/manifest.mjs';
import { runIndexNow } from '../indexnow/runtime.mjs';

export default {
  deploySucceeded(event) {
    return runIndexNow(successfulDeploy(event));
  },
};
