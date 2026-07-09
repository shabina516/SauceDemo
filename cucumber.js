module.exports = {
  default: {
    require: ['support/**/*.js', 'step-definitions/**/*.js'],
    paths: ['features/**/*.feature'],
    format: ['html:reports/cucumber-report.html'],
    dryRun: false,
    strict:false,
    colorsEnabled: true,
    formatOptions: {
      snippetInterface : 'async-await'
    },
    timeout: 60000
  }
};

