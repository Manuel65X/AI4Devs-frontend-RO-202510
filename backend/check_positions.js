
const { PrismaClient } = require('@prisma/client');
const dotenv = require('dotenv');

dotenv.config();

// Force port 5432 just to try
const url = `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@localhost:5432/${process.env.DB_NAME}`;
console.log('Connecting to:', url);

process.env.DATABASE_URL = url;

const prisma = new PrismaClient();

async function main() {
    const positions = await prisma.position.findMany({
        select: { id: true, title: true, interviewFlowId: true },
    });
    console.log('Positions:', JSON.stringify(positions, null, 2));
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
