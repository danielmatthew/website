// Shared by the RSS and JSON feeds.

// A post's full HTML for feed readers. Posts are .md, so the glob loader has
// already rendered them; render() does not return html, so read it from the
// entry. Root-relative URLs are made absolute because feed readers don't
// resolve them reliably.
export function feedContentHtml(
  siteUrl: string,
  post: { rendered?: { html: string } },
): string {
  const base = siteUrl.replace(/\/$/, "");
  return (post.rendered?.html ?? "").replace(
    /(\s(?:src|href)=["'])\/(?!\/)/g,
    `$1${base}/`,
  );
}
