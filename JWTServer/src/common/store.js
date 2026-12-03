const fs = require('fs');
const path = require('path');

// A tiny JSON-file "database" so nobody needs to install MongoDB.
// data/<name>.json is created on first use (from data/<name>.seed.json when there is one).
const dataFile = (name) => path.join(__dirname, '..', '..', 'data', `${name}.json`);

const load = (name) => {
    const file = dataFile(name);
    if (!fs.existsSync(file)) {
        const seed = dataFile(`${name}.seed`);
        if (fs.existsSync(seed)) fs.copyFileSync(seed, file);
        else fs.writeFileSync(file, '[]');
    }
    return JSON.parse(fs.readFileSync(file, 'utf8'));
};

const save = (name, rows) => fs.writeFileSync(dataFile(name), JSON.stringify(rows, null, 2));

const nextId = (rows) => String(Math.max(0, ...rows.map(r => Number(r.id) || 0)) + 1);

module.exports = { load, save, nextId };
