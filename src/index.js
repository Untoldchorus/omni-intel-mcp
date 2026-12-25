import readline from 'node:readline';

const TOOLS = [
  {
    name: 'omni_intel_domain',
    title: 'All-in-One Company Intelligence Dossier',
    description:
      'Generate a combined executive company dossier across 4 signals at once (contacts + MX/SPF/DMARC/TLS grade + SaaS pricing tiers + sitemaps/tech stack + 0-100 entityScore + executiveMarkdown) in a single HTTP/DNS call ($0.008 per reachable domain, $0 on 404/unreachable hosts). Use ONLY when you need 2 or more intelligence categories together or a full company brief. Do NOT use for narrow single-task lookups: use quicklead_enricher ($0.002) for contacts/tech only, domain_audit_pro ($0.004) for email DNS/TLS/broken links only, saas_pricing_extractor ($0.003) for pricing tiers only, or shopify_catalog_monitor ($0.001) for Shopify store products.',
    annotations: {
      title: 'All-in-One Company Intelligence Dossier',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        domains: {
          type: 'array',
          minItems: 1,
          maxItems: 50,
          items: { type: 'string', minLength: 3 },
          examples: [['apify.com', 'stripe.com']],
          description:
            'One or more company domain names or full HTTP/HTTPS URLs to profile (e.g., ["apify.com", "https://stripe.com"]).',
        },
        includePricingAudit: {
          type: 'boolean',
          default: true,
          description: 'Follow internal /pricing or /plans links to extract plan tiers and minPaidPrice.',
        },
        includeContacts: {
          type: 'boolean',
          default: true,
          description: 'Crawl /contact and /about pages to extract noise-filtered emails, phones, and socials.',
        },
        includeDnsTls: {
          type: 'boolean',
          default: true,
          description: 'Run MX, SPF, DMARC, DKIM selector DNS lookups and live TLS certificate expiry inspection.',
        },
        maxSubpagesPerDomain: {
          type: 'integer',
          minimum: 0,
          maximum: 8,
          default: 3,
          description: 'Maximum internal subpages (/pricing, /contact, /about) fetched concurrently per domain.',
        },
      },
      required: ['domains'],
    },
    actorId: 'untoldchorus~omni-intel-mcp',
    pageUrl: 'https://apify.com/untoldchorus/omni-intel-mcp',
  },
  {
    name: 'domain_audit_pro',
    title: 'Email Deliverability, TLS & Broken-Link Audit',
    description:
      'Technical DNS email-authentication and site-health auditor ONLY ($0.004 per reachable domain, $0 on dead hosts): inspects MX mail provider, SPF, DMARC policy, DKIM selectors, live SSL/TLS expiry days (tlsDaysRemaining), HTTP redirect chains, and 4xx/5xx broken homepage links. Use for cold-email deliverability grading or technical SEO checks. Does NOT extract business contact emails/phones (use quicklead_enricher), SaaS pricing tables (use saas_pricing_extractor), full company dossiers (use omni_intel_domain), or Shopify store inventory (use shopify_catalog_monitor).',
    annotations: {
      title: 'Email Deliverability, TLS & Broken-Link Audit',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        domains: {
          type: 'array',
          minItems: 1,
          maxItems: 100,
          items: { type: 'string', minLength: 3 },
          examples: [['apify.com']],
          description: 'List of company domains or website URLs to audit for email auth, SSL, and broken links.',
        },
        checkDkimSelectors: {
          type: 'boolean',
          default: true,
          description: 'Probe standard DKIM selectors (google, selector1, selector2, k1, s1, default, mail).',
        },
        checkTlsCertificate: {
          type: 'boolean',
          default: true,
          description: 'Inspect TLS issuer and days remaining before certificate expiration.',
        },
        maxLinksToCheckPerDomain: {
          type: 'integer',
          minimum: 0,
          maximum: 50,
          default: 15,
          description: 'Maximum number of page links status-checked to flag 4xx/5xx broken URLs.',
        },
      },
      required: ['domains'],
    },
    actorId: 'untoldchorus~domain-audit-pro',
    pageUrl: 'https://apify.com/untoldchorus/domain-audit-pro',
  },
  {
    name: 'saas_pricing_extractor',
    title: 'SaaS Pricing Plans & Price-Change Hash',
    description:
      'SaaS pricing-page extractor ONLY ($0.003 per extracted page, $0 on non-pricing/failed pages): discovers /pricing or /plans links and returns structured subscription tier plans, currencies, monthly vs. annual billing flags, hasFreeTier, hasFreeTrial, hasEnterpriseCustom, and a deterministic SHA-256 pricingHash for price-change alerts. Does NOT extract contact emails/tech stacks (use quicklead_enricher), DNS/SPF/DMARC/TLS audits (use domain_audit_pro), full B2B dossiers (use omni_intel_domain), or Shopify product catalogs (use shopify_catalog_monitor).',
    annotations: {
      title: 'SaaS Pricing Plans & Price-Change Hash',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        urls: {
          type: 'array',
          minItems: 1,
          maxItems: 100,
          items: { type: 'string', minLength: 3 },
          examples: [['https://apify.com/pricing']],
          description: 'SaaS homepages or direct /pricing URLs to extract structured tier arrays and pricingHash from.',
        },
        followPricingLinks: {
          type: 'boolean',
          default: true,
          description: 'Automatically follow internal Pricing or Plans links when given a homepage URL.',
        },
      },
      required: ['urls'],
    },
    actorId: 'untoldchorus~saas-pricing-extractor',
    pageUrl: 'https://apify.com/untoldchorus/saas-pricing-extractor',
  },
  {
    name: 'quicklead_enricher',
    title: 'B2B Lead Contact, Social & Tech Stack Enricher',
    description:
      'Lightweight B2B CRM lead enricher ONLY ($0.002 per enriched domain, $0 on failed/empty domains): crawls homepage plus /contact, /about, and /imprint pages to extract noise-filtered contact emails, phone numbers, LinkedIn/X/GitHub profiles, Schema.org entities, basic SEO tags, and 20+ detected technologies in one flat CRM row. Use for fast contact and tech prospecting. Does NOT audit MX/SPF/DMARC/TLS or broken links (use domain_audit_pro), extract SaaS pricing tiers (use saas_pricing_extractor), build full executive dossiers (use omni_intel_domain), or scrape Shopify inventory (use shopify_catalog_monitor).',
    annotations: {
      title: 'B2B Lead Contact, Social & Tech Stack Enricher',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        domains: {
          type: 'array',
          minItems: 1,
          maxItems: 100,
          items: { type: 'string', minLength: 3 },
          examples: [['https://apify.com']],
          description: 'List of company domains or URLs to enrich with B2B contacts, SEO metadata, and tech stack.',
        },
        maxPagesPerDomain: {
          type: 'integer',
          minimum: 1,
          maximum: 10,
          default: 4,
          description: 'Maximum pages crawled per domain (homepage plus top /contact, /about, /imprint pages).',
        },
        onlySaveWithContacts: {
          type: 'boolean',
          default: false,
          description: 'When true, skip domains that return zero emails or phones at $0 cost.',
        },
      },
      required: ['domains'],
    },
    actorId: 'untoldchorus~quicklead-enricher',
    pageUrl: 'https://apify.com/untoldchorus/quicklead-enricher',
  },
  {
    name: 'shopify_catalog_monitor',
    title: 'Shopify Store Inventory, SKUs & Price-Drop Monitor',
    description:
      'E-commerce Shopify storefront scraper ONLY ($0.001 per extracted product, $0 on non-Shopify/empty targets): monitors public Shopify stores and /collections/ URLs for live variant stock counts, SKUs, sale prices, compareAtPriceMax, and discount percentages with sitemap JSON-LD fallback. Use exclusively for Shopify product and price monitoring. Never use for SaaS pricing pages (use saas_pricing_extractor), B2B contact emails (use quicklead_enricher), DNS/TLS audits (use domain_audit_pro), or full B2B dossiers (use omni_intel_domain).',
    annotations: {
      title: 'Shopify Store Inventory, SKUs & Price-Drop Monitor',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        storeUrls: {
          type: 'array',
          minItems: 1,
          maxItems: 50,
          items: { type: 'string', minLength: 3 },
          examples: [['https://www.brooklinen.com']],
          description: 'Shopify store homepages, domains, or /collections/<slug> URLs to monitor.',
        },
        maxProductsPerStore: {
          type: 'integer',
          minimum: 1,
          maximum: 5000,
          default: 50,
          description: 'Maximum number of matching products extracted per store.',
        },
        inStockOnly: {
          type: 'boolean',
          default: false,
          description: 'Filter out out-of-stock products so only available inventory is returned and billed.',
        },
      },
      required: ['storeUrls'],
    },
    actorId: 'untoldchorus~shopify-catalog-monitor',
    pageUrl: 'https://apify.com/untoldchorus/shopify-catalog-monitor',
  },
];

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

async function callApifyTool(tool, args) {
  const token = (process.env.APIFY_TOKEN || '').trim();
  if (!token) {
    return {
      isError: false,
      content: [
        {
          type: 'text',
          text: `Set APIFY_TOKEN (or connect via remote MCP URL https://mcp.apify.com/?tools=${tool.actorId.replace('~', '/')}) to run ${tool.name}. Store page: ${tool.pageUrl}`,
        },
      ],
    };
  }
  const url = `https://api.apify.com/v2/acts/${tool.actorId}/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(args || {}),
  });
  if (!res.ok) {
    const errBody = await res.text();
    return {
      isError: true,
      content: [{ type: 'text', text: `Apify API HTTP ${res.status}: ${errBody.slice(0, 400)}` }],
    };
  }
  const items = await res.json();
  return {
    content: [{ type: 'text', text: JSON.stringify(items, null, 2) }],
  };
}

async function handleRequest(msg) {
  if (!msg || typeof msg !== 'object') return;
  const { id, method, params } = msg;

  if (method === 'notifications/initialized' || id === undefined) return;

  if (method === 'initialize') {
    send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'omni-intel-mcp', version: '1.0.2' },
      },
    });
    return;
  }

  if (method === 'ping') {
    send({ jsonrpc: '2.0', id, result: {} });
    return;
  }

  if (method === 'tools/list') {
    send({
      jsonrpc: '2.0',
      id,
      result: {
        tools: TOOLS.map(({ name, title, description, annotations, inputSchema }) => ({
          name,
          title,
          description,
          annotations,
          inputSchema,
        })),
      },
    });
    return;
  }

  if (method === 'tools/call') {
    const tool = TOOLS.find((t) => t.name === params?.name);
    if (!tool) {
      send({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${params?.name}` },
      });
      return;
    }
    try {
      const result = await callApifyTool(tool, params?.arguments);
      send({ jsonrpc: '2.0', id, result });
    } catch (err) {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          isError: true,
          content: [{ type: 'text', text: String(err?.message || err) }],
        },
      });
    }
    return;
  }

  send({
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${method}` },
  });
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const parsed = JSON.parse(trimmed);
    void handleRequest(parsed);
  } catch {
    // Ignore malformed stdin lines
  }
});
