const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.join(__dirname, '..');
const python = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');
const checks = [
    ['scripts/rule_fixtures.js'], ['scripts/validate_data.js'], ['scripts/balance_fixtures.py'],
    ['scripts/combat_sim.py', '--check'], ['scripts/storyteller_sim.js', '--check'],
    ['scripts/needs_sim.py', '--check'], ['scripts/consistency_check.js'], ['scripts/art_check.js'],
    ['scripts/sheet_fixtures.js'], ['scripts/sheet_browser_check.js'], ['glossary/build_glossary.js', '--validate']
];
for (const args of checks) {
    const command = args[0].endsWith('.py') ? python : process.execPath;
    const result = spawnSync(command, args, {
        cwd: root, stdio:'inherit', env:{...process.env,PYTHONDONTWRITEBYTECODE:'1',PYTHONIOENCODING:'utf-8'}
    });
    if (result.error) console.error(result.error.message);
    if (result.status !== 0) process.exit(result.status ?? 1);
}
console.log('All '+checks.length+' release checks passed.');
