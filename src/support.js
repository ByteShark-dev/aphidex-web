import { mountPage } from './app.js';
import { renderSupportPage } from './components/SupportPage.js';

mountPage({
  pageKey: document.body.dataset.pageKey,
  render: renderSupportPage,
});
