const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { createClient } = require('@supabase/supabase-js');

const envPath = path.join(__dirname, '..', '.env.local');
const env = fs.readFileSync(envPath, 'utf8').split('\n').reduce((acc, line) => {
  const [k, ...v] = line.split('=');
  if (k && v.length) acc[k.trim()] = v.join('=').trim();
  return acc;
}, {});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);
const BUCKET = 'cv-product-images';
const SOURCE_DIR = 'C:\\Users\\User\\Desktop\\catologo harry';

const ORO_ITEMS = [
  {
    num: 1,
    imageFile: '1.jpg',
    name: 'Cadena Oro 🇮🇹 Tejido Escalera',
    price: '$3.330.000',
    price_numeric: 3330000,
    description: 'Cadena Oro 🇮🇹 Tejido Escalera\n💲7,4 Gramos 📏63 Centímetros',
    metadata: { karats: 'Oro 18k', weight: '7,4 Gr', length: '63 Cm', origin: 'Italia', category: 'oro', style: 'Tejido Escalera' }
  },
  {
    num: 2,
    imageFile: '2.jpeg',
    name: 'Cadena Oro 🇨🇴 Tejido Gucci',
    price: '$3.300.000',
    price_numeric: 3300000,
    description: 'Cadena Oro 🇨🇴 Tejido Gucci\n💲7,86 Gramos 📏60 Centímetros',
    metadata: { karats: 'Oro 18k', weight: '7,86 Gr', length: '60 Cm', origin: 'Colombia', category: 'oro', style: 'Tejido Gucci' }
  },
  {
    num: 3,
    imageFile: '3.jpeg',
    name: 'Cadena Oro 🇨🇴 Tejido Rolex Diam.',
    price: '$4.800.000',
    price_numeric: 4800000,
    description: 'Cadena Oro 🇨🇴 Tejido Rolex Diam.\n💲10,71 Gramos 📏60 Centímetros',
    metadata: { karats: 'Oro 18k', weight: '10,71 Gr', length: '60 Cm', origin: 'Colombia', category: 'oro', style: 'Tejido Rolex Diam.' }
  },
  {
    num: 4,
    imageFile: '4.jpeg',
    name: 'Cadena Oro 🇨🇴 Tejido Gucci Diam.',
    price: '$5.280.000',
    price_numeric: 5280000,
    description: 'Cadena Oro 🇨🇴 Tejido Gucci Diam.\n💲11,73 Gramos 📏62 Centímetros',
    metadata: { karats: 'Oro 18k', weight: '11,73 Gr', length: '62 Cm', origin: 'Colombia', category: 'oro', style: 'Tejido Gucci Diam.' }
  },
  {
    num: 5,
    imageFile: '5.jpeg',
    name: 'Pulsera Oro 🇮🇹 Tejido Chinesco',
    price: '$1.940.000',
    price_numeric: 1940000,
    description: 'Pulsera Oro 🇮🇹 Tejido Chinesco\n💲4,32 Gramos 📏21,5 Centímetros',
    metadata: { karats: 'Oro 18k', weight: '4,32 Gr', length: '21,5 Cm', origin: 'Italia', category: 'oro', style: 'Tejido Chinesco' }
  },
  {
    num: 6,
    imageFile: '6.jpeg',
    name: 'Tobillera Oro 🇨🇴 Tejido Rústico',
    price: '$1.960.000',
    price_numeric: 1960000,
    description: 'Tobillera Oro 🇨🇴 Tejido Rústico\n💲4,36 Gramos 📏29 Centímetros',
    metadata: { karats: 'Oro 18k', weight: '4,36 Gr', length: '29 Cm', origin: 'Colombia', category: 'oro', style: 'Tejido Rústico' }
  },
  {
    num: 7,
    imageFile: '7.jpeg',
    name: 'Pulsera Oro 🇨🇴 Tejido Gucci Diam.',
    price: '$2.500.000',
    price_numeric: 2500000,
    description: 'Pulsera Oro 🇨🇴 Tejido Gucci Diam.\n💲5,58 Gramos 📏21 Centímetros',
    metadata: { karats: 'Oro 18k', weight: '5,58 Gr', length: '21 Cm', origin: 'Colombia', category: 'oro', style: 'Tejido Gucci Diam.' }
  },
  {
    num: 8,
    imageFile: '8.jpeg',
    name: 'Pulsera Oro 🇨🇴 Tejido Gucci Diam.',
    price: '$2.460.000',
    price_numeric: 2460000,
    description: 'Pulsera Oro 🇨🇴 Tejido Gucci Diam.\n💲5,48 Gramos 📏21 Centímetros',
    metadata: { karats: 'Oro 18k', weight: '5,48 Gr', length: '21 Cm', origin: 'Colombia', category: 'oro', style: 'Tejido Gucci Diam.' }
  },
  {
    num: 9,
    imageFile: '9.jpeg',
    name: 'Pulsera Oro 🇨🇴 Tejido Gucci Diam.',
    price: '$2.430.000',
    price_numeric: 2430000,
    description: 'Pulsera Oro 🇨🇴 Tejido Gucci Diam.\n💲5,40 Gramos 📏21 Centímetros',
    metadata: { karats: 'Oro 18k', weight: '5,40 Gr', length: '21 Cm', origin: 'Colombia', category: 'oro', style: 'Tejido Gucci Diam.' }
  },
  {
    num: 10,
    imageFile: '10.jpeg',
    name: 'Dijes de Oro Surtidos',
    price: 'Desde: $260.000',
    price_numeric: 260000,
    description: 'Piolín 💲0,58 Gr 📏2 Cm 🤑260.000\nRostro 💲1,60 Gr 📏3 Cm 🤑720.000\nCrucifijo 💲1,60 Gr 📏4 Cm 🤑720.000\nVirgen 💲3,91 Gr 📏4 Cm 🤑1’760.000\nMilagroso 💲13,72 Gr 📏5 Cm 🤑5’350.000',
    metadata: {
      karats: 'Oro 18k',
      category: 'oro',
      sub_items: [
        { name: 'Piolín', weight: '0,58 Gr', length: '2 Cm', price: '$260.000' },
        { name: 'Rostro', weight: '1,60 Gr', length: '3 Cm', price: '$720.000' },
        { name: 'Crucifijo', weight: '1,60 Gr', length: '4 Cm', price: '$720.000' },
        { name: 'Virgen', weight: '3,91 Gr', length: '4 Cm', price: '$1.760.000' },
        { name: 'Milagroso', weight: '13,72 Gr', length: '5 Cm', price: '$5.350.000' }
      ]
    }
  }
];

const MOTO_ITEMS = [
  { num: 11, imageFile: '11.jpeg', name: 'Nmax V1', category: 'yamaha-nmax', year: 2020, mileage: '25.000 Km', paper_until: 'Documentos Nuevos', transit: 'Envigado', price: '$12.000.000', price_numeric: 12000000 },
  { num: 12, imageFile: '12.jpeg', name: 'Nmax V2', category: 'yamaha-nmax', year: 2024, mileage: '14.000 Km', paper_until: 'Documentos Agosto', transit: 'Zarzal', price: '$16.000.000', price_numeric: 16000000 },
  { num: 13, imageFile: '13.jpeg', name: 'Nmax V2', category: 'yamaha-nmax', year: 2025, mileage: '17.800 Km', paper_until: 'Documentos Nuevos', transit: 'Zarzal', price: '$16.500.000', price_numeric: 16500000 },
  { num: 14, imageFile: '14.jpeg', name: 'Nmax V2', category: 'yamaha-nmax', year: 2025, mileage: '13.800 Km', paper_until: 'Documentos Nuevos', transit: 'La Unión', price: '$16.500.000', price_numeric: 16500000 },
  { num: 15, imageFile: '15.jpeg', name: 'Nmax V2', category: 'yamaha-nmax', year: 2025, mileage: '15.000 Km', paper_until: 'Documentos Nuevos', transit: 'Dosquebradas', price: '$16.500.000', price_numeric: 16500000 },
  { num: 16, imageFile: '16.jpeg', name: 'Nmax V2', category: 'yamaha-nmax', year: 2025, mileage: '7.700 Km', paper_until: 'Documentos Nuevos', transit: 'Zarzal', price: '$16.500.000', price_numeric: 16500000 },
  { num: 17, imageFile: '17.jpeg', name: 'Nmax V2', category: 'yamaha-nmax', year: 2025, mileage: '6.000 Km', paper_until: 'Soat Marzo • Tecno Nuevo', transit: 'Zarzal', price: '$16.500.000', price_numeric: 16500000 },
  { num: 18, imageFile: '18.jpeg', name: 'Nmax V3', category: 'yamaha-nmax', year: 2026, mileage: '9.900 Km', paper_until: 'Documentos Nuevos', transit: 'Zarzal', price: '$19.500.000', price_numeric: 19500000 },
  { num: 19, imageFile: '19.jpeg', name: 'Nmax V3', category: 'yamaha-nmax', year: 2026, mileage: '8.000 Km', paper_until: 'Documentos Nuevos', transit: 'Cartago', price: '$19.500.000', price_numeric: 19500000 },
  { num: 20, imageFile: '20.jpeg', name: 'Nmax V3', category: 'yamaha-nmax', year: 2026, mileage: '9.300 Km', paper_until: 'Documentos Nuevos', transit: 'Soacha', price: '$19.500.000', price_numeric: 19500000 },
  { num: 21, imageFile: '21.jpeg', name: 'Nmax V3', category: 'yamaha-nmax', year: 2026, mileage: '6.000 Km', paper_until: 'Documentos Nuevos', transit: 'Roldanillo', price: '$20.000.000', price_numeric: 20000000 },
  { num: 22, imageFile: '22.jpeg', name: 'Nmax V3', category: 'yamaha-nmax', year: 2026, mileage: '3.100 Km', paper_until: 'Documentos Octubre', transit: 'Circasia', price: '$20.000.000', price_numeric: 20000000 },
  { num: 23, imageFile: '23.jpeg', name: 'Nmax V3', category: 'yamaha-nmax', year: 2027, mileage: '2.000 Km', paper_until: 'Documentos Nuevos', transit: 'La Estrella', price: '$20.500.000', price_numeric: 20500000 },
  { num: 24, imageFile: '24.jpeg', name: 'Nmax V3', category: 'yamaha-nmax', year: 2027, mileage: '2.600 Km', paper_until: 'Documentos Septiembre', transit: 'Zarzal', price: '$21.000.000', price_numeric: 21000000 },
  { num: 25, imageFile: '25.jpeg', name: 'Nmax V3', category: 'yamaha-nmax', year: 2027, mileage: '1.200 Km', paper_until: 'Documentos Octubre', transit: 'Zarzal', price: '$21.300.000', price_numeric: 21300000 },
  { num: 26, imageFile: '26.jpeg', name: 'Nmax Versión 3 (0 Km)', category: 'yamaha-nmax', year: 2027, mileage: '0 Km', paper_until: 'Doc. Nuevos • Entrega Inmediata', transit: '', price: '$22.500.000', price_numeric: 22500000 },
  { num: 27, imageFile: '27.jpeg', name: 'Crypton Fi', category: 'crypton-fi', year: 2025, mileage: '23.000 Km', paper_until: 'Documentos Abril', transit: 'Roldanillo', price: '$9.200.000', price_numeric: 9200000 },
  { num: 28, imageFile: '28.jpeg', name: 'Crypton Fi', category: 'crypton-fi', year: 2025, mileage: '9.600 Km', paper_until: 'Documentos Octubre', transit: 'Roldanillo', price: '$9.200.000', price_numeric: 9200000 },
  { num: 29, imageFile: '29.jpeg', name: 'Crypton Fi', category: 'crypton-fi', year: 2025, mileage: '10.000 Km', paper_until: 'Documentos Nuevos', transit: 'Roldanillo', price: '$9.200.000', price_numeric: 9200000 },
  { num: 30, imageFile: '30.jpeg', name: 'Crypton Fi', category: 'crypton-fi', year: 2026, mileage: '10.900 Km', paper_until: 'Documentos Mayo', transit: 'Tuluá', price: '$9.700.000', price_numeric: 9700000 },
  { num: 31, imageFile: '31.jpeg', name: 'Crypton Finn (0 Km)', category: 'crypton-fi', year: 2027, mileage: '0 Km', paper_until: 'Doc. Nuevos • Entrega Inmediata', transit: '', price: '$10.500.000', price_numeric: 10500000 }
];

async function clearStorageBucket() {
  console.log('\n--- Limpiando bucket cv-product-images ---');
  const pathsToDelete = [];
  const { data: rootItems, error } = await supabase.storage.from(BUCKET).list('', { limit: 1000 });
  if (error) {
    console.error('Error listando bucket:', error);
    return;
  }

  for (const item of rootItems || []) {
    if (!item.id) {
      // Es una carpeta; listar subniveles
      const { data: subItems } = await supabase.storage.from(BUCKET).list(item.name, { limit: 1000 });
      for (const sub of subItems || []) {
        if (!sub.id) {
          const { data: nested } = await supabase.storage.from(BUCKET).list(`${item.name}/${sub.name}`, { limit: 1000 });
          for (const n of nested || []) {
            if (n.id) pathsToDelete.push(`${item.name}/${sub.name}/${n.name}`);
          }
        } else {
          pathsToDelete.push(`${item.name}/${sub.name}`);
        }
      }
    } else {
      pathsToDelete.push(item.name);
    }
  }

  console.log(`Encontrados ${pathsToDelete.length} archivos antiguos para eliminar.`);
  for (let i = 0; i < pathsToDelete.length; i += 50) {
    const chunk = pathsToDelete.slice(i, i + 50);
    const { error: delErr } = await supabase.storage.from(BUCKET).remove(chunk);
    if (delErr) {
      console.error('Error eliminando chunk de Storage:', delErr);
    }
  }
  console.log('[OK] Limpieza de Storage completada.');
}

async function backupAndCleanDb() {
  console.log('--- Respaldando catálogo actual ---');
  const { data: oldProducts, error: pErr } = await supabase
    .from('cv_products')
    .select('*, product_images:cv_product_images(*)');

  if (pErr) throw pErr;

  const backupPath = path.join(__dirname, 'backup_products_dic17.json');
  fs.writeFileSync(backupPath, JSON.stringify(oldProducts || [], null, 2), 'utf8');
  console.log(`[OK] Respaldo guardado (${(oldProducts || []).length} productos) en ${backupPath}`);

  console.log('--- Eliminando registros anteriores de BD ---');
  const { error: delImgErr } = await supabase.from('cv_product_images').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (delImgErr) throw delImgErr;

  const { error: delProdErr } = await supabase.from('cv_products').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (delProdErr) throw delProdErr;

  console.log('[OK] Tablas cv_product_images y cv_products limpiadas.');
}

async function uploadItem(item, type, timestampIso) {
  const imgPath = path.join(SOURCE_DIR, item.imageFile);
  if (!fs.existsSync(imgPath)) {
    throw new Error(`No existe la imagen: ${imgPath}`);
  }

  const rawBuf = fs.readFileSync(imgPath);
  const webpBuf = await sharp(rawBuf)
    .resize(1000, 1000, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toBuffer();

  const row =
    type === 'oro'
      ? {
          name: item.name,
          type: 'oro',
          status: 'publicado',
          price: item.price,
          price_numeric: item.price_numeric,
          description: item.description,
          metadata: item.metadata,
          created_at: timestampIso,
          updated_at: timestampIso
        }
      : {
          name: item.name,
          type: 'vehiculo',
          status: 'publicado',
          price: item.price,
          price_numeric: item.price_numeric,
          description: `${item.name}\nModelo ${item.year}\n${item.mileage}\n${item.paper_until}${item.transit ? `\nTránsito ${item.transit}` : ''}`,
          metadata: {
            vehicle_type: 'moto',
            category: item.category,
            purpose: 'venta',
            brand: 'Yamaha',
            model_year: item.year,
            year: item.year,
            mileage: item.mileage,
            kilometers: item.mileage,
            paper_until: item.paper_until,
            ...(item.transit ? { transit: item.transit } : {})
          },
          created_at: timestampIso,
          updated_at: timestampIso
        };

  const { data: product, error: pErr } = await supabase
    .from('cv_products')
    .insert(row)
    .select()
    .single();

  if (pErr) throw pErr;

  const storagePath = `${product.id}/${Date.now()}-${item.num}.webp`;
  const { error: sErr } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, webpBuf, { contentType: 'image/webp', upsert: true });

  if (sErr) throw sErr;

  const { data: urlData } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);
  const publicUrl = urlData.publicUrl;

  const { error: iErr } = await supabase.from('cv_product_images').insert({
    product_id: product.id,
    url: publicUrl,
    storage_path: storagePath,
    sort_order: 0,
    created_at: timestampIso
  });

  if (iErr) throw iErr;

  console.log(
    `[${item.num}/31] ${type.toUpperCase()} "${item.name}" (${item.price}) | ${(rawBuf.length / 1024).toFixed(0)}KB -> ${(webpBuf.length / 1024).toFixed(0)}KB`
  );
}

async function main() {
  await backupAndCleanDb();
  await clearStorageBucket();

  const allItems = [
    ...ORO_ITEMS.map(item => ({ item, type: 'oro' })),
    ...MOTO_ITEMS.map(item => ({ item, type: 'vehiculo' }))
  ];

  // Ordenar por precio ascendente para asignar timestamps descendentes (menor precio = más reciente)
  const sortedByPrice = [...allItems].sort((a, b) => a.item.price_numeric - b.item.price_numeric);
  const baseTime = Date.now();

  console.log('\n--- Subiendo 31 productos nuevos ---');
  for (let idx = 0; idx < sortedByPrice.length; idx++) {
    const { item, type } = sortedByPrice[idx];
    const ts = new Date(baseTime - idx * 1000).toISOString();
    await uploadItem(item, type, ts);
  }

  console.log('\n=== CARGA COMPLETADA: 31 PRODUCTOS PUBLICADOS ===');
}

main().catch(err => {
  console.error('Error fatal:', err);
  process.exit(1);
});
