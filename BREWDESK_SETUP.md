# Brewdesk website setup

- `vercel.json` enables the clean `/brewdesk` URL for `brewdesk.html` on Vercel. For a simple local file preview, open `brewdesk.html` directly; a local static server must support clean URLs for `/brewdesk` links.
- `release.js` fetches the public manifest with caching disabled, validates its version, size and SHA-256 format, and constructs installer URLs only in the approved release bucket. It falls back to version 0.3.8. The repository does not include a release public key, signature algorithm or signed-payload specification, so the site labels manifest data as unverified. Provide those details to implement signature verification before treating it as authenticated.
- The contact forms have empty `data-endpoint` attributes. Connect them to a secure backend that accepts JSON, delivers messages to Vamora, validates input and handles consent. No enquiry is sent until configured. Do not place private credentials in the website.
- Privacy, terms, refund/cancellation, software licence, and data storage/backup policies need owner review and publication. The current links request them by email and do not imply completed policies.
- The application image is an illustrative mockup; no actual screenshots were present in this workspace.
