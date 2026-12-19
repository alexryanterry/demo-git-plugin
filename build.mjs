import { mkdirSync, writeFileSync } from 'node:fs';

const VERSION = '1.1.0-feat';
const SOURCE = 'feat/unmerged-branch';

const spec = {
  plugin: 'demo-git',
  version: VERSION,
  summary: `Minimal git-pinned demo plugin (${SOURCE})`,
  secrets: [],
  commands: {
    ping: {
      act: 'read',
      summary: 'Return git demo version and source branch',
      input: { type: 'object', properties: {} },
      answer: {
        type: 'object',
        properties: {
          ok: { type: 'boolean' },
          version: { type: 'string' },
          source: { type: 'string' },
          project: { type: 'string' },
        },
        required: ['ok', 'version', 'source', 'project'],
        additionalProperties: false,
      },
    },
  },
  views: {},
  paths: {
    '/projects/{project}/plugins/demo-git/commands/ping': {
      post: {
        operationId: 'demo-git.ping',
        summary: 'Return git demo version and source branch',
        parameters: [
          { name: 'project', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'thread', in: 'query', required: false, schema: { type: 'string' } },
        ],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object', properties: {} } } },
        },
        responses: {
          '200': {
            description: 'Return git demo version and source branch',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    ok: { type: 'boolean' },
                    version: { type: 'string' },
                    source: { type: 'string' },
                    project: { type: 'string' },
                  },
                  required: ['ok', 'version', 'source', 'project'],
                  additionalProperties: false,
                },
              },
            },
          },
        },
      },
    },
  },
};

const mainJs = `const chunks = [];
for await (const chunk of process.stdin) chunks.push(chunk);
const req = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
if (req.command !== 'ping') {
  process.stderr.write('demo-git: unknown command ' + String(req.command) + '\\n');
  process.exit(2);
}
process.stdout.write(JSON.stringify({
  ok: true,
  version: ${JSON.stringify(VERSION)},
  source: ${JSON.stringify(SOURCE)},
  project: process.env.FAB_PROJECT || '',
}) + '\\n');
`;

mkdirSync('dist', { recursive: true });
writeFileSync('dist/spec.json', JSON.stringify(spec, null, 1) + '\n');
writeFileSync('dist/main.js', mainJs);
