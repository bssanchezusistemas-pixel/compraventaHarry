const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

async function main() {
  const [sourceDirectory, outputDirectory] = process.argv.slice(2);
  if (!sourceDirectory || !outputDirectory) {
    throw new Error("Uso: node scripts/prepare-catalog-images.cjs <origen> <destino>");
  }

  const files = (await fs.readdir(sourceDirectory, { withFileTypes: true }))
    .filter((file) => file.isFile() && /^\d+\.jpe?g$/i.test(file.name))
    .map((file) => file.name)
    .sort((left, right) => left.localeCompare(right, undefined, { numeric: true }));

  if (!files.length) throw new Error("No se encontraron fotos JPEG numeradas.");
  const outputNames = files.map((file) => `${path.parse(file).name}.webp`);
  if (new Set(outputNames).size !== files.length) {
    throw new Error("Hay fotos JPEG con el mismo número.");
  }

  await fs.mkdir(outputDirectory, { recursive: true });
  let sourceBytes = 0;
  let outputBytes = 0;
  for (const [index, file] of files.entries()) {
    const source = path.join(sourceDirectory, file);
    const result = await sharp(source)
      .rotate()
      .resize(1000, 1000, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 78, effort: 6 })
      .toFile(path.join(outputDirectory, outputNames[index]));
    sourceBytes += (await fs.stat(source)).size;
    outputBytes += result.size;
  }

  console.log(`${files.length} fotos WebP. ${sourceBytes} → ${outputBytes} bytes.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
