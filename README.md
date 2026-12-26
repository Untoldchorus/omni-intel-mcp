# OmniIntel MCP — Company Dossiers, B2B Contacts, SaaS Pricing, DMARC/SSL & Shopify Data

Zero-browser B2B company intelligence, SaaS pricing monitoring, email deliverability auditing (`MX/SPF/DMARC/DKIM/TLS`), lead enrichment, and Shopify inventory tracking for **Claude Desktop, Cursor, Windsurf, and MCP agents** — pay only for verified results (`$0` on failed or unreachable targets).

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) [![MCP 2024-11-05](https://img.shields.io/badge/MCP-2024--11--05-brightgreen.svg)](https://modelcontextprotocol.io) [![Apify Store](https://img.shields.io/badge/Apify-Store%20Discounts%20Up%20To%2030%25%20Off-orange.svg)](https://apify.com/untoldchorus) [![OmniIntel MCP Suite MCP server – quality and maintenance score on Glama](https://glama.ai/mcp/servers/Untoldchorus/omni-intel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Untoldchorus/omni-intel-mcp)

[![OmniIntel MCP Suite MCP server – quality and maintenance score on Glama](https://glama.ai/mcp/servers/Untoldchorus/omni-intel-mcp/badges/card.svg)](https://glama.ai/mcp/servers/Untoldchorus/omni-intel-mcp)

## Pick the Right Tool (Disambiguation Guide)

| MCP Tool Name | Use ONLY When You Need… | Direct Apify Store Page | Cost (Success Only) |
| :--- | :--- | :--- | :--- |
| `omni_intel_domain` | **All-in-one executive brief:** Contacts + DNS/TLS + SaaS pricing + tech stack + `executiveMarkdown` together | [`untoldchorus/omni-intel-mcp`](https://apify.com/untoldchorus/omni-intel-mcp) | `$0.008` / domain |
| `domain_audit_pro` | **Technical deliverability & SEO health only:** `MX`, `SPF`, `DMARC`, `DKIM`, TLS expiry, redirects & broken links | [`untoldchorus/domain-audit-pro`](https://apify.com/untoldchorus/domain-audit-pro) | `$0.004` / domain |
| `saas_pricing_extractor` | **SaaS pricing pages only:** Plan tiers, monthly/annual billing, free-trial/Enterprise flags & `pricingHash` | [`untoldchorus/saas-pricing-extractor`](https://apify.com/untoldchorus/saas-pricing-extractor) | `$0.003` / domain |
| `quicklead_enricher` | **Fast CRM contacts & tech stack only:** Clean emails, phones, socials, JSON-LD & 20+ technologies | [`untoldchorus/quicklead-enricher`](https://apify.com/untoldchorus/quicklead-enricher) | `$0.002` / domain |
| `shopify_catalog_monitor` | **E-commerce Shopify stores only:** Live variants, SKUs, stock availability & price-drop percentages | [`untoldchorus/shopify-catalog-monitor`](https://apify.com/untoldchorus/shopify-catalog-monitor) | `$0.001` / product |

> **Store Discounts Enabled:** Paid Apify tiers automatically save **10% (Starter)**, **20% (Scale)**, and **30% (Business)**. **1-click public Store Tasks** are also available on every Actor's `/examples/...` page.

## 1-Line Setup (`Claude Desktop` / `Cursor`)

Add this entry to `claude_desktop_config.json` or `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "omni-intel-suite": {
      "url": "https://mcp.apify.com/?tools=untoldchorus/omni-intel-mcp,untoldchorus/domain-audit-pro,untoldchorus/saas-pricing-extractor,untoldchorus/shopify-catalog-monitor,untoldchorus/quicklead-enricher"
    }
  }
}
```

Complete interactive OAuth sign-in in your browser on first run (or pass `Authorization: Bearer <APIFY_TOKEN>` for headless pipelines).

## Local `stdio` Bridge (`Docker` / `Node.js`)

Run locally with `APIFY_TOKEN` set (tested against Node 22 and Glama MCP Inspector):

```bash
APIFY_TOKEN=apify_api_xxx node src/index.js
```

## Example Prompts Inside Claude or Cursor

- *"Use `omni_intel_domain` to profile `apify.com` and `stripe.com`, then compare their DMARC policy, TLS days remaining, starting paid tier, and tech stack."*
- *"Run `domain_audit_pro` on our prospect domains and flag any domain missing SPF/DMARC or expiring SSL."*
- *"Use `saas_pricing_extractor` on these 5 SaaS competitors and return a table of `minPaidPrice` and `pricingHash`."*
- *"Call `quicklead_enricher` to get verified contact emails and tech stacks in 1 flat row per domain."*
- *"Run `shopify_catalog_monitor` on `https://www.brooklinen.com` for in-stock discounts."*

## Companion E-Commerce & Productivity Tools (Free `$0+` Core & `LAUNCH50` 50% Off Pro)

- **Product Feed Sync for WooCommerce** (Unlimited SKUs, Google Shopping XML & Meta CSV): [Free Download (`$0+`)](https://sokohp.gumroad.com/l/product-feed-sync-free) · [Pro 50% Off (`$12`)](https://sokohp.gumroad.com/l/product-feed-sync-pro/LAUNCH50)
- **QuickConsent GDPR** (Unlimited Pageviews, Google Consent Mode v2 & Script Blocker): [Free Download (`$0+`)](https://sokohp.gumroad.com/l/quickconsent-gdpr-free) · [Pro 50% Off (`$14.50`)](https://sokohp.gumroad.com/l/quickconsent-gdpr/LAUNCH50)
- **Order Links / QuickCart WA** (Structured WooCommerce-to-WhatsApp Orders): [Free Download (`$0+`)](https://sokohp.gumroad.com/l/untoldchorus-order-links-free) · [Pro 50% Off (`$12.50`)](https://sokohp.gumroad.com/l/quickcart-wa-order/LAUNCH50)
- **QuickTable Clipper** (Browser Table & Card Extractor): [Free on Firefox](https://addons.mozilla.org/addon/quicktable-clipper/) · [Pro 50% Off (`$7.50`)](https://sokohp.gumroad.com/l/quicktable-clipper/LAUNCH50)

## License

MIT — See [LICENSE](./LICENSE).
