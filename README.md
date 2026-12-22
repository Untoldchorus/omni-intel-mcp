# OmniIntel MCP Suite — B2B Company, Pricing, Contact & Domain Hygiene Tools

Remote **Model Context Protocol (MCP)** tool suite powered by zero-browser HTTP/DNS pipelines on [Apify](https://apify.com/untoldchorus). Connect Claude Desktop, Cursor, Windsurf, or custom AI agents in **one config line** with **zero charges on failed or unreachable domains**.

## Included MCP Tools

| Tool Slug | Purpose | Direct Apify Page | Price (Success Only) |
| :--- | :--- | :--- | :--- |
| `untoldchorus/omni-intel-mcp` | Multi-stage company dossier: verified emails, MX/SPF/DMARC/TLS grade, SaaS pricing, tech stack, sitemaps & executive Markdown | [Open Actor](https://apify.com/untoldchorus/omni-intel-mcp) | `$0.008` / domain |
| `untoldchorus/domain-audit-pro` | Email deliverability (`MX/SPF/DMARC/DKIM`), live TLS expiry, redirect loop tracer & broken-link auditor | [Open Actor](https://apify.com/untoldchorus/domain-audit-pro) | `$0.004` / domain |
| `untoldchorus/saas-pricing-extractor` | SaaS pricing tiers, monthly/annual toggles, trial signals, custom CTA detection & deterministic `pricingHash` | [Open Actor](https://apify.com/untoldchorus/saas-pricing-extractor) | `$0.003` / domain |
| `untoldchorus/quicklead-enricher` | Zero-waste B2B contact, phone, social, JSON-LD & 20+ tech stack signals | [Open Actor](https://apify.com/untoldchorus/quicklead-enricher) | `$0.002` / domain |
| `untoldchorus/shopify-catalog-monitor` | Variant inventory stock, SKUs, sale discount percentages & JSON-LD fallback | [Open Actor](https://apify.com/untoldchorus/shopify-catalog-monitor) | `$0.001` / product |

## Quick Setup (`Claude Desktop` / `Cursor`)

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

On first invocation, complete interactive OAuth sign-in in your browser (or pass an `Authorization: Bearer <APIFY_TOKEN>` header if running headless).

## Example Prompts Inside Claude or Cursor

- *"Use `omni-intel-mcp` to profile `apify.com` and `stripe.com`, then compare their DMARC policy, TLS days remaining, starting pricing tier, and tech stack."*
- *"Run `domain-audit-pro` on our prospect domains and flag any domain missing SPF/DMARC or returning broken links."*
- *"Use `saas-pricing-extractor` on these 5 SaaS competitors and return a table of minimum paid plan price and free-trial availability."*

## Companion E-Commerce & Productivity Tools (`LAUNCH50` 50% Off)

- **Product Feed Sync Pro for WooCommerce** (Unlimited SKUs, Google Shopping XML & Meta CSV): [Get Pro](https://sokohp.gumroad.com/l/product-feed-sync-pro)
- **QuickConsent GDPR Pro** (Google Consent Mode v2 & Script Blocker): [Get Pro](https://sokohp.gumroad.com/l/quickconsent-gdpr)
- **QuickCart WA Order Pro** (Structured WooCommerce-to-WhatsApp Orders): [Get Pro](https://sokohp.gumroad.com/l/quickcart-wa-order)
- **QuickTable Clipper Pro** (Browser Table & Card Extractor): [Get Pro](https://sokohp.gumroad.com/l/quicktable-clipper)

## License

MIT — See [LICENSE](./LICENSE).
