const fs = require('fs');
const path = require('path');
const { Jimp } = require('jimp');

const srcDir = "C:\\Users\\joaov\\OneDrive\\Imagens\\Site\\Hamburgueria";
const destDir = path.join(__dirname, "public", "images", "burger");

// Criar pasta de destino se não existir
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const fileMap = {
  "Pao 1.png": "pao-cima.png",
  "Pao 2.png": "pao-baixo.png",
  "Hamburguer 1.png": "carne-1.png",
  "Hamburguer 2.png": "carne-2.png",
  "queijo 1.png": "queijo.png",
  "alface.png": "alface.png",
  "tomate.png": "tomate.png",
  "pickles.png": "picles.png"
};

async function processImage(srcFile, destFile) {
  const srcPath = path.join(srcDir, srcFile);
  const destPath = path.join(destDir, destFile);

  try {
    const image = await Jimp.read(srcPath);

    // 1. Remover fundo branco (transformar em transparente)
    // Varre a imagem. Se a cor for próxima de branco, torna transparente.
    image.scan((x, y, idx) => {
      const r = image.bitmap.data[idx + 0];
      const g = image.bitmap.data[idx + 1];
      const b = image.bitmap.data[idx + 2];
      const a = image.bitmap.data[idx + 3];

      // Se for muito próximo de branco (R > 240, G > 240, B > 240), zera o canal alpha
      if (r > 240 && g > 240 && b > 240) {
        image.bitmap.data[idx + 3] = 0; // alpha = 0
      }
    });

    // 2. Otimizar tamanho (limitar largura máxima em 800px)
    if (image.bitmap.width > 800) {
      image.resize({ width: 800 });
    }

    // 3. Salvar como PNG
    await image.write(destPath);
    console.log(`✓ Processado: ${srcFile} -> ${destFile} | ${image.bitmap.width}x${image.bitmap.height}px`);
  } catch (e) {
    console.error(`✗ Erro ao processar ${srcFile}: ${e.message}`);
  }
}

async function run() {
  console.log("Iniciando processamento das imagens...");
  
  for (const [src, dest] of Object.entries(fileMap)) {
    await processImage(src, dest);
  }

  // Criar os placeholders para os molhos
  try {
    const emptyImage1 = new Jimp({ width: 100, height: 100, color: 0x00000000 });
    await emptyImage1.write(path.join(destDir, "molho-1.png"));
    
    const emptyImage2 = new Jimp({ width: 100, height: 100, color: 0x00000000 });
    await emptyImage2.write(path.join(destDir, "molho-2.png"));
    
    console.log("✓ Gerados placeholders para molho-1.png e molho-2.png (arquivos transparentes)");
  } catch (e) {
    console.error("Erro ao criar placeholders de molho:", e.message);
  }

  console.log("Processamento concluído com sucesso!");
}

run();
