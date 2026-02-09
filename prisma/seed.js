import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.movie.deleteMany();

    await prisma.movie.createMany({
        data: [
            {
                id: 1,
                title: 'O Poderoso Chefão',
                description: 'Um épico sobre a família e o crime organizado nos EUA.',
                duration: 175,
                genre: 'Crime / Drama',
                rating: 9.2,
                available: true,
                createdAt: new Date('2025-01-10T10:00:00Z'),
            },
            {
                id: 2,
                title: 'A Viagem de Chihiro',
                description: 'Uma jovem entra em um mundo mágico cheio de espíritos.',
                duration: 125,
                genre: 'Animação / Fantasia',
                rating: 8.6,
                available: true,
                createdAt: new Date('2025-02-05T14:30:00Z'),
            },
            {
                id: 3,
                title: 'Parasita',
                description: 'Uma família luta para sobreviver em um sistema desigual.',
                duration: 132,
                genre: 'Thriller / Drama',
                rating: 8.6,
                available: false,
                createdAt: new Date('2025-03-20T09:15:00Z'),
            },
            {
                id: 4,
                title: 'Interestelar',
                description:
                    'Astronautas viajam pelo espaço em busca de um novo lar para a humanidade.',
                duration: 169,
                genre: 'Ficção Científica / Aventura',
                rating: 8.7,
                available: true,
                createdAt: new Date('2025-04-11T16:45:00Z'),
            },
            {
                id: 5,
                title: 'Clube da Luta',
                description: 'Um homem desiludido cria um clube de luta para escapar da rotina.',
                duration: 139,
                genre: 'Drama / Suspense',
                rating: 8.8,
                available: false,
                createdAt: new Date('2025-05-02T12:00:00Z'),
            },
            {
                id: 6,
                title: 'Matrix',
                description:
                    'Um hacker descobre a verdade sobre sua realidade e luta contra máquinas.',
                duration: 136,
                genre: 'Ação / Ficção Científica',
                rating: 8.7,
                available: true,
                createdAt: new Date('2025-06-15T13:30:00Z'),
            },
            {
                id: 7,
                title: 'Cidade de Deus',
                description: 'A ascensão do crime em uma favela do Rio de Janeiro.',
                duration: 130,
                genre: 'Crime / Drama',
                rating: 8.6,
                available: true,
                createdAt: new Date('2025-07-22T11:20:00Z'),
            },
            {
                id: 8,
                title: 'Forrest Gump',
                description: 'A história de um homem simples que vive momentos históricos.',
                duration: 142,
                genre: 'Drama / Romance',
                rating: 8.8,
                available: false,
                createdAt: new Date('2025-08-03T15:10:00Z'),
            },
            {
                id: 9,
                title: 'Blade Runner 2049',
                description: 'Um blade runner desenterra um segredo que pode destruir a sociedade.',
                duration: 164,
                genre: 'Ficção Científica / Mistério',
                rating: 8.0,
                available: true,
                createdAt: new Date('2025-09-14T17:50:00Z'),
            },
            {
                id: 10,
                title: 'Toy Story',
                description: 'Brinquedos ganham vida quando os humanos não estão por perto.',
                duration: 81,
                genre: 'Animação / Família',
                rating: 8.3,
                available: true,
                createdAt: new Date('2025-10-28T09:00:00Z'),
            },
        ],
        skipDuplicates: true,
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
