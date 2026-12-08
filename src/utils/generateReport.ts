import * as report from 'multiple-cucumber-html-reporter';
import * as fs from 'fs';
import * as os from 'os';
import { config } from '../config/env';

const jsonFile = 'reports/cucumber-report.json';

if (!fs.existsSync(jsonFile)) {
  console.error(`No ${jsonFile} found. Run the tests first (npm test).`);
  process.exit(1);
}

report.generate({
  jsonDir: 'reports',
  reportPath: 'reports/html-report',
  reportName: 'Sauce Demo - Automation Execution Report',
  pageTitle: 'Sauce Demo E2E Report',
  displayDuration: true,
  displayReportTime: true,
  openReportInBrowser: false,
  metadata: {
    browser: { name: config.browser, version: 'latest' },
    device: os.hostname(),
    platform: { name: os.platform(), version: os.release() }
  },
  customData: {
    title: 'Run info',
    data: [
      { label: 'Project', value: 'Sauce Demo' },
      { label: 'Application URL', value: config.baseUrl },
      { label: 'Headless', value: String(config.headless) },
      { label: 'Executed', value: new Date().toLocaleString() }
    ]
  }
});

console.log('HTML report generated: reports/html-report/index.html');
