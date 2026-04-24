const redis = require('redis');
const config = require('./env');

const client = redis.createClient({
  host: config.REDIS_HOST,
  port: config.REDIS_PORT,
  password: config.REDIS_PASSWORD,
});

client.on('error', (err) => console.error('Redis Client Error', err));

client.connect();

module.exports = client;