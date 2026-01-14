
const { PrismaClient } = require('@prisma/client');
const dotenv = require('dotenv');

dotenv.config();

const prisma = new PrismaClient();

async function main() {
    // Create Companies
    const company1 = await prisma.company.create({
        data: { name: 'LTI' },
    });

    // Create Interview Flows
    const interviewFlow1 = await prisma.interviewFlow.create({
        data: { description: 'Standard development interview process' },
    });

    // Create Interview Types
    const interviewType1 = await prisma.interviewType.create({
        data: { name: 'Initial Screening', description: 'Assess overall fit' },
    });
    const interviewType2 = await prisma.interviewType.create({
        data: { name: 'Technical Interview', description: 'Assess technical skills' },
    });
    const interviewType3 = await prisma.interviewType.create({
        data: { name: 'Manager Interview', description: 'Assess cultural fit' },
    });

    // Create Interview Steps
    const step1 = await prisma.interviewStep.create({
        data: { interviewFlowId: interviewFlow1.id, interviewTypeId: interviewType1.id, name: 'Initial Screening', orderIndex: 1 },
    });
    const step2 = await prisma.interviewStep.create({
        data: { interviewFlowId: interviewFlow1.id, interviewTypeId: interviewType2.id, name: 'Technical Interview', orderIndex: 2 },
    });
    const step3 = await prisma.interviewStep.create({
        data: { interviewFlowId: interviewFlow1.id, interviewTypeId: interviewType3.id, name: 'Manager Interview', orderIndex: 3 },
    });

    // Create Position
    const position1 = await prisma.position.create({
        data: {
            title: 'Senior Backend Engineer',
            description: 'Develop backend',
            status: 'Open',
            isVisible: true,
            location: 'Remote',
            jobDescription: 'Backend dev',
            companyId: company1.id,
            interviewFlowId: interviewFlow1.id,
        },
    });

    console.log('Created Position ID:', position1.id);

    // Create Candidates
    const candidate1 = await prisma.candidate.create({
        data: { firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com' },
    });

    const candidate2 = await prisma.candidate.create({
        data: { firstName: 'John', lastName: 'Doe', email: 'john@example.com' },
    });

    // Create Application
    await prisma.application.create({
        data: {
            positionId: position1.id,
            candidateId: candidate1.id,
            applicationDate: new Date(),
            currentInterviewStep: step2.id, // Technical Interview
        },
    });

    await prisma.application.create({
        data: {
            positionId: position1.id,
            candidateId: candidate2.id,
            applicationDate: new Date(),
            currentInterviewStep: step1.id, // Initial Screening
        },
    });

    // Add some interviews for scoring
    await prisma.interview.create({
        data: {
            applicationId: 1, // assuming 1
            interviewStepId: step1.id,
            employeeId: 1, // need employee
            interviewDate: new Date(),
            score: 4
        }
    }).catch(e => console.log('Skipping interview creation (employee missing)'));

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
