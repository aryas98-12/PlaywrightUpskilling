module.exports = {
  default: {
    features: ['features/*.feature'],
    require: ['features/support/**/*.ts', 'features/step_definitions/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: ['progress', 'html:allure-results/report.html'],
    publishQuiet: true
  }
}