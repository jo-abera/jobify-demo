/**
 * Background scheduler — daily scraper via node-cron.
 *
 * Loaded as a side effect from server.js. Runs scrapeJobs() at 09:00 local time.
 */

const cron = require('node-cron')
const { scrapeJobs } = require('../scraper')

cron.schedule('0 9 * * *', async () => {
  console.log('Running daily job scraper...')
  await scrapeJobs()
})
