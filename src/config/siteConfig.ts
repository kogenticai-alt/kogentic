/**
 * Global site configuration flags.
 *
 * When `IS_TEASER_MODE` is `true`, `/` renders the pre-launch Teaser homepage
 * and all other routes redirect cleanly back to `/`, keeping existing pages
 * preserved in the codebase without exposing them publicly.
 *
 * To launch the full website later, either set `VITE_TEASER_MODE=false` in
 * your environment or change the fallback below to `false`.
 */
export const IS_TEASER_MODE: boolean =
  import.meta.env.VITE_TEASER_MODE !== "false";

/**
 * Optional external endpoint (e.g. Formspree, webhook, or backend API) for
 * waitlist email submissions. Leave empty to store submissions locally and
 * display the confirmation state without network calls.
 */
export const WAITLIST_ENDPOINT: string =
  import.meta.env.VITE_WAITLIST_ENDPOINT ?? "";
