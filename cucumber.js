module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      'features/**/*.ts'  // This looks everywhere in features for your steps
    ],
    paths: [
      'features/*.feature'
    ],
    format: ['progress', 'summary'],
    parallel: 1,
    browser: {
      timeout: 10000 // Increase timeout for slower starts
    }
  }
}