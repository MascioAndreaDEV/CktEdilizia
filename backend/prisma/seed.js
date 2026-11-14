// === SEZIONE 1: IMPORT PRISMA CLIENT ===
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// === SEZIONE 2: DATI INIZIALI PORTFOLIO (PARTENZA SNELLA CON 3 CANTIERI REALISTICI A ROMA) ===
const INITIAL_PORTFOLIO = [
  {
    title: 'Velette Cartongesso con LED & Rasatura Salone',
    category: 'Cartongesso',
    romeZone: 'Roma • Prati',
    description:
      'Realizzazione di ribassamento perimetrale in cartongesso con gola luminosa LED a luce calda e tinteggiatura completa pareti.',
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Tinteggiatura Rapida Camere B&B & Trattamento Antimuffa',
    category: 'Tinteggiatura',
    romeZone: 'Roma • San Giovanni',
    description:
      'Risanamento pareti, stuccatura e doppia mano di smalto murale lavabile ad alta resistenza per struttura ricettiva.',
    imageUrl:
      'https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Parete Divisoria Isolata Acusticamente per Studio',
    category: 'Cartongesso',
    romeZone: 'Roma • EUR',
    description:
      'Tramezzo in cartongesso a doppia lastra con materassino in lana di roccia interna per dividere due ambienti operativi.',
    imageUrl:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
  },
];

// === SEZIONE 3: FUNZIONE ASINCRONA DI SEEDING DEL DATABASE ===
async function main() {
  const existingCount = await prisma.portfolioItem.count();

  if (existingCount === 0) {
    await prisma.portfolioItem.createMany({
      data: INITIAL_PORTFOLIO,
    });
    console.log('✅ Seed completato: inseriti 3 lavori iniziali nel Portfolio.');
  } else {
    console.log(`ℹ️ Portfolio già popolato (${existingCount} elementi presenti).`);
  }
}

main()
  .catch((error) => {
    console.error('❌ Errore durante il seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

