const chunks = [];
for await (const chunk of process.stdin) chunks.push(chunk);
const req = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
if (req.command !== 'ping') {
  process.stderr.write('demo-git: unknown command ' + String(req.command) + '\n');
  process.exit(2);
}
process.stdout.write(JSON.stringify({
  ok: true,
  version: "1.1.0-feat",
  source: "feat/unmerged-branch",
  project: process.env.FAB_PROJECT || '',
}) + '\n');
