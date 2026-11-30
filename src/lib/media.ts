import { pathFor } from './paths';
/** New CMS values are local paths; legacy sample names remain supported. */
export const mediaURL = (input: string) => pathFor(input.includes('.') ? input : `images/${input}.webp`);
