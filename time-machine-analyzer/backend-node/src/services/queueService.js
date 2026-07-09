const { Queue } = require('bullmq');
const Redis = require('ioredis');
require('dotenv').config();

const redisConnection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', 
    { maxRetriesPerRequest: null, 

    });

const scrapeQueue = new Queue ('time-machine-scrape-jobs' , {
    connection: redisConnection
});

/**
 * @param {string} jobId
 * @param {string} domain
 * @returns {Promise<Object>}
 */

async function addScrapeJob(jobId, domain) {
    try{
        console.log(`Adding job ${jobId} for domain ${domain}`);
        
        const job = await scrapeQueue.add('analyze-website' , {
            jobId: jobId,
            domain: domain
        }, {
            removeOnComplete: true,
            removeOnFail: false
        });

        console.log(`Job ${jobId} is added to queue`);
        return job;
    }
    catch(error){
        console.error('failed to add job to queue', error);
        throw error;
    }
}

redisConnection.on('error',  (err) => {
    console.error('Reddis connection error:', err);
});

module.exports = {
    addScrapeJob,
    scrapeQueue
};
        