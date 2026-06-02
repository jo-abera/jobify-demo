/**
 * Database seed script.
 *
 * Populates sample Job rows for local development. Run via `npm run db:seed`
 * after `prisma db push`. Uses upsert on url so re-running is idempotent.
 */

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

const sampleJobs = [
  {
    title: 'Senior Frontend Engineer',
    company: 'Stripe',
    location: 'San Francisco, CA',
    salary: '$180k - $220k',
    url: 'https://stripe.com/jobs/senior-frontend-engineer',
    description: 'Build payment UIs with React and TypeScript. 5+ years experience required. Strong CSS and accessibility skills.',
    type: 'Full-time',
    source: 'stripe.com'
  },
  {
    title: 'Software Engineer Intern',
    company: 'Google',
    location: 'Mountain View, CA',
    salary: '$45/hr',
    url: 'https://careers.google.com/jobs/intern-swe',
    description: 'Summer internship for CS students. Work on scalable systems with Go and Python.',
    type: 'Internship',
    source: 'google.com'
  },
  {
    title: 'Full Stack Developer',
    company: 'Vercel',
    location: 'Remote',
    salary: '$140k - $170k',
    url: 'https://vercel.com/careers/fullstack',
    description: 'Remote role building Next.js platform features. Node.js, React, PostgreSQL experience required.',
    type: 'Full-time',
    source: 'vercel.com'
  },
  {
    title: 'Junior Backend Developer',
    company: 'Notion',
    location: 'New York, NY',
    salary: '$90k - $110k',
    url: 'https://notion.so/careers/junior-backend',
    description: 'Entry level backend role. Learn Node.js, PostgreSQL, and distributed systems on a collaborative team.',
    type: 'Entry Level',
    source: 'notion.so'
  },
  {
    title: 'DevOps Engineer',
    company: 'Datadog',
    location: 'Boston, MA',
    salary: '$150k - $190k',
    url: 'https://datadoghq.com/careers/devops',
    description: 'Manage Kubernetes clusters and CI/CD pipelines. AWS, Docker, Terraform experience required.',
    type: 'Full-time',
    source: 'datadoghq.com'
  },
  {
    title: 'Product Designer',
    company: 'Figma',
    location: 'Remote',
    salary: '$130k - $160k',
    url: 'https://figma.com/careers/product-designer',
    description: 'Design delightful product experiences. Portfolio required. Figma expert preferred.',
    type: 'Full-time',
    source: 'figma.com'
  },
  {
    title: 'Machine Learning Engineer',
    company: 'OpenAI',
    location: 'San Francisco, CA',
    salary: '$200k - $280k',
    url: 'https://openai.com/careers/ml-engineer',
    description: 'Train and deploy large language models. Python, PyTorch, distributed training experience.',
    type: 'Full-time',
    source: 'openai.com'
  },
  {
    title: 'QA Engineer Intern',
    company: 'Shopify',
    location: 'Remote',
    salary: '$35/hr',
    url: 'https://shopify.com/careers/qa-intern',
    description: 'Test e-commerce flows and write automation with Playwright. Great for students learning testing.',
    type: 'Internship',
    source: 'shopify.com'
  }
]

async function main() {
  for (const job of sampleJobs) {
    await prisma.job.upsert({
      where: { url: job.url },
      update: job,
      create: job
    })
  }
  console.log(`Seeded ${sampleJobs.length} jobs`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
