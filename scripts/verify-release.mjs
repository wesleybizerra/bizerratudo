/* eslint-disable no-console */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));

const etapas = [
    "typecheck",
    "lint",
    "test",
    "build",
    "test:e2e",
    "audit:tools",
    "verify:dist"
];

const resultados = [];

for (const etapa of etapas) {
    console.log(`\n===== ${etapa.toUpperCase()} =====`);

    if (!pkg.scripts?.[etapa]) {
        console.error(`Script obrigatorio ausente: ${etapa}`);
        resultados.push({ etapa, aprovado: false });
        continue;
    }

    const resultado = spawnSync("npm", ["run", etapa], {
        stdio: "inherit",
        shell: process.platform === "win32"
    });

    resultados.push({
        etapa,
        aprovado: resultado.status === 0
    });
}

const arquivos = [
    "dist/index.html",
    "scripts/audit-tools.mjs",
    "scripts/verify-dist.mjs"
];

for (const arquivo of arquivos) {
    resultados.push({
        etapa: arquivo,
        aprovado: existsSync(arquivo)
    });
}

console.log("\n===== RELATORIO FINAL =====");
console.table(resultados);

const falhas = resultados.filter(r => !r.aprovado);

if (falhas.length > 0) {
    console.error(`\nRELEASE REPROVADA: ${falhas.length} verificacoes falharam.`);
    process.exit(1);
}

console.log("\nVERIFICACOES CONFIGURADAS APROVADAS.");
console.log("A cobertura funcional das 200 ferramentas deve ser comprovada pelos testes e pela auditoria.");
process.exit(0);