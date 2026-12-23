import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

test('stdio MCP server answers initialize, tools/list (5 tools), and tools/call cleanly', async () => {
  const child = spawn(process.execPath, ['src/index.js'], {
    cwd: process.cwd(),
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  const lines = [];
  let buf = '';
  child.stdout.on('data', (chunk) => {
    buf += chunk.toString();
    const parts = buf.split('\n');
    buf = parts.pop() || '';
    for (const p of parts) {
      if (p.trim()) lines.push(JSON.parse(p.trim()));
    }
  });

  const requests = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05' } },
    { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
    { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'omni_intel_domain', arguments: { domains: ['apify.com'] } } },
  ];

  for (const r of requests) {
    child.stdin.write(`${JSON.stringify(r)}\n`);
  }
  child.stdin.end();

  await new Promise((resolve) => child.on('close', resolve));
  assert.equal(lines.length, 3);
  assert.equal(lines[0].result.serverInfo.name, 'omni-intel-mcp');
  assert.equal(lines[1].result.tools.length, 5);
  assert.match(lines[2].result.content[0].text, /mcp\.apify\.com/);
});
