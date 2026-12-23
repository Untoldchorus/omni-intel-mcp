import readline from 'node:readline';

const TOOLS = [
  {
    name: 'omni_intel_domain',
    description:
      'Run OmniIntel MCP on Apify ($0.008/domain, $0 failed): extract verified emails, MX/SPF/DMARC/TLS grade, SaaS pricing, tech stack, sitemaps, and executive Markdown.',
    inputSchema: {
      type: 'object',
      properties: {
        domains: {
          type: 'array',
          items: { type: 'string' },
          description: 'Company domains or URLs to profile (e.g. ["apify.com"]).',
        },
        maxSubpagesPerDomain: {
          type: 'integer',
          default: 3,
          description: 'Maximum subpages (/pricing, /contact, /about) per domain.',
        },
      },
      required: ['domains'],
    },
    actorId: 'untoldchorus~omni-intel-mcp',
    pageUrl: 'https://apify.com/untoldchorus/omni-intel-mcp',
  },
  {
    name: 'domain_audit_pro',
    description:
      'Audit MX, SPF, strict DMARC, DKIM selectors, SSL expiry days, redirect loops, and broken links on Apify ($0.004/domain).',
    inputSchema: {
      type: 'object',
      properties: {
        domains: {
          type: 'array',
          items: { type: 'string' },
          description: 'Target domains or URLs to audit.',
        },
        maxLinksToCheckPerDomain: {
          type: 'integer',
          default: 15,
          description: 'Maximum discovered links checked per domain.',
        },
      },
      required: ['domains'],
    },
    actorId: 'untoldchorus~domain-audit-pro',
    pageUrl: 'https://apify.com/untoldchorus/domain-audit-pro',
  },
  {
    name: 'saas_pricing_extractor',
    description:
      'Extract SaaS pricing tiers, monthly/annual toggles, trial flags, custom enterprise CTAs, and deterministic pricingHash ($0.003/domain).',
    inputSchema: {
      type: 'object',
      properties: {
        urls: {
          type: 'array',
          items: { type: 'string' },
          description: 'SaaS homepages or /pricing URLs.',
        },
      },
      required: ['urls'],
    },
    actorId: 'untoldchorus~saas-pricing-extractor',
    pageUrl: 'https://apify.com/untoldchorus/saas-pricing-extractor',
  },
  {
    name: 'quicklead_enricher',
    description:
      'Extract zero-waste B2B contact emails, phones, social links, JSON-LD, SEO, and 20+ tech signals ($0.002/domain).',
    inputSchema: {
      type: 'object',
      properties: {
        domains: {
          type: 'array',
          items: { type: 'string' },
          description: 'Company domains or URLs to enrich.',
        },
      },
      required: ['domains'],
    },
    actorId: 'untoldchorus~quicklead-enricher',
    pageUrl: 'https://apify.com/untoldchorus/quicklead-enricher',
  },
  {
    name: 'shopify_catalog_monitor',
    description:
      'Track Shopify store variants, SKU stock, sale discount percentages, and JSON-LD catalog fallback ($0.001/product).',
    inputSchema: {
      type: 'object',
      properties: {
        storeUrls: {
          type: 'array',
          items: { type: 'string' },
          description: 'Shopify store or collection URLs.',
        },
        maxProductsPerStore: {
          type: 'integer',
          default: 50,
          description: 'Maximum products to return per store.',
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
        serverInfo: { name: 'omni-intel-mcp', version: '1.0.0' },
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
        tools: TOOLS.map(({ name, description, inputSchema }) => ({
          name,
          description,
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
