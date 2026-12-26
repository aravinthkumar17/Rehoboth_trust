// Cache-busting for the handful of brand image files under public/brand/.
// Unlike favicon.ico and apple-icon.png (Next's own file-convention icons,
// which already get a content-hash query string automatically), these are
// referenced by a fixed path, so a browser or intermediary cache can keep
// serving old bytes after the file changes underneath the same URL. Bump
// this whenever one of those files is replaced.
const BRAND_ASSET_VERSION = "20261226";

export function brandAsset(path: string): string {
  return `${path}?v=${BRAND_ASSET_VERSION}`;
}
