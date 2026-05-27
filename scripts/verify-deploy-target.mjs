#!/usr/bin/env node
import fs from 'fs'
const expected = process.argv[2]
if (!expected) { console.error('Uso: node scripts/verify-deploy-target.mjs <projectName>'); process.exit(2) }
const path = '.vercel/project.json'
if (!fs.existsSync(path)) { console.error('No existe .vercel/project.json. Ejecuta: npx vercel link'); process.exit(1) }
const data = JSON.parse(fs.readFileSync(path,'utf8'))
if (data.projectName !== expected) { console.error(`ERROR: linkeado a "${data.projectName}"; esperado "${expected}"`); process.exit(1) }
console.log(`OK: target de deploy validado (${expected})`)
