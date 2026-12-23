import readline from 'node:readline';

const TOOLS = [
  {
    name: 'omni_intel_domain',
    title: 'OmniIntel Full Company Dossier',
    description:
      'Profile one or more B2B company domains in a single HTTP/DNS call ($0.008 per reachable domain, $0 on 404/unreachable hosts). Returns verified contact emails, phone numbers, social links, Schema.org JSON-LD entities, MX/SPF/DMARC/DKIM deliverability grade, SSL/TLS expiry days, SaaS pricing tiers, robots/sitemaps/RSS feeds, detected tech stack, 0-100 entityScore, and an executiveMarkdown summary.',
    annotations: {
      title: 'OmniIntel Full Company Dossier',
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
    title: 'Domain Email Auth & Broken-Link Auditor',
    description:
      'Audit B2B domain email deliverability (MX, SPF, strict DMARC, DKIM selectors), SSL/TLS certificate expiry days, HTTP redirect chains/loops, and internal/external broken links at $0.004 per reachable domain ($0 on dead hosts).',
    annotations: {
      title: 'Domain Email Auth & Broken-Link Auditor',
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
    title: 'SaaS Pricing Tier & Change Extractor',
    description:
      'Extract structured SaaS pricing plans, currencies, monthly vs. annual billing signals, free-tier/free-trial availability, custom Enterprise CTAs, and a deterministic pricingHash at $0.003 per extracted page ($0 on failed pages).',
    annotations: {
      title: 'SaaS Pricing Tier & Change Extractor',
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
    title: 'QuickLead B2B Contact & Tech Enricher',
    description:
      'Enrich company websites with noise-filtered B2B contact emails, phone numbers, LinkedIn/X/GitHub profiles, Schema.org entities, technical SEO tags, and 20+ detected technologies in one flat CRM row ($0.002 per enriched domain, $0 on failures).',
    annotations: {
      title: 'QuickLead B2B Contact & Tech Enricher',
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
    title: 'Shopify Catalog & Price-Drop Monitor',
    description:
      'Monitor public Shopify stores and collections for live variant stock counts, SKUs, price drops, and discount percentages with sitemap JSON-LD fallback ($0.001 per extracted product, $0 on non-Shopify or empty targets).',
    annotations: {
      title: 'Shopify Catalog & Price-Drop Monitor',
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
        serverInfo: { name: 'omni-intel-mcp', version: '1.0.1' },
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
