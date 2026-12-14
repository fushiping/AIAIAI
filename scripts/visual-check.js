import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'test-output');
const BASE_URL = (process.env.TEST_BASE_URL || process.argv[2] || 'http://127.0.0.1:18931').replace(/\/$/, '');
const ADMIN_USERNAME = process.env.TEST_ADMIN_USERNAME || process.argv[3] || 'admin';
const ADMIN_PASSWORD = process.env.TEST_ADMIN_PASSWORD || process.argv[4] || 'FushiVIP@2026';
const EDGE_PATH = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

await fs.mkdir(OUTPUT_DIR, { recursive: true });

const browser = await chromium.launch({
  executablePath: EDGE_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu']
});
const errors = [];

async function createPage(viewport) {
  const context = await browser.newContext({ viewport, locale: 'zh-CN' });
  const page = await context.newPage();
  page.setDefaultNavigationTimeout(60_000);
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().includes('401')) {
      errors.push(`console: ${message.text()}`);
    }
  });
  page.on('requestfailed', (request) => {
    errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText || ''}`);
  });
  return { context, page };
}

try {
  const desktop = await createPage({ width: 1440, height: 1050 });
  await desktop.page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
  await desktop.page.locator('.project-card:not(.skeleton-card)').first().waitFor();
  await desktop.page.waitForFunction(() => document.documentElement.dataset.liveStatus === 'connected');
  await desktop.page.screenshot({ path: path.join(OUTPUT_DIR, 'public-desktop.png') });
  await desktop.page.locator('#floatingContactButton').waitFor({ state: 'visible' });
  const floatingPosition = await desktop.page.locator('#floatingContactButton').evaluate(
    (element) => getComputedStyle(element).position
  );
  if (floatingPosition !== 'fixed') throw new Error('联系浮标未固定定位');
  await desktop.page.locator('#floatingContactButton').click();
  await desktop.page.locator('#contactQrDialog[open]').waitFor();
  await desktop.page.waitForFunction(() => {
    const image = document.querySelector('#floatingContactQr');
    return image?.naturalWidth > 0 && image.naturalHeight > 0;
  }, null, { timeout: 15000 });
  const qrLoaded = await desktop.page.locator('#floatingContactQr').evaluate(
    (image) => image.naturalWidth > 0 && image.naturalHeight > 0
  );
  if (!qrLoaded) throw new Error('联系二维码弹窗图片未加载');
  await desktop.page.screenshot({ path: path.join(OUTPUT_DIR, 'public-contact-qr.png') });
  await desktop.page.locator('[data-close-contact-qr]').click();
  await desktop.page.locator('#projects').scrollIntoViewIfNeeded();
  await desktop.page.waitForTimeout(250);
  await desktop.page.screenshot({ path: path.join(OUTPUT_DIR, 'public-projects.png') });
  await desktop.page.locator('#contact').scrollIntoViewIfNeeded();
  await desktop.page.waitForTimeout(250);
  await desktop.page.screenshot({ path: path.join(OUTPUT_DIR, 'public-contact.png') });
  await desktop.page.locator('#contactForm button[type="submit"]').click();
  const validationMessage = await desktop.page.locator('#contactForm [name="name"]').evaluate(
    (element) => element.validationMessage
  );
  if (!validationMessage.includes('至少 2 个字符')) {
    throw new Error(`前台表单校验提示未应用配置：${validationMessage}`);
  }
  await desktop.page.evaluate(() => {
    document.querySelector('#contactForm').reset();
    document.querySelectorAll('#contactForm [name]').forEach((element) => element.setCustomValidity?.(''));
  });

  const adminLogin = await desktop.context.request.post(`${BASE_URL}/api/admin/auth/login`, {
    data: {
      username: ADMIN_USERNAME,
      password: ADMIN_PASSWORD
    }
  });
  if (!adminLogin.ok()) throw new Error(`实时推送测试登录失败：${adminLogin.status()}`);
  const settingsResponse = await desktop.context.request.get(`${BASE_URL}/api/admin/settings`);
  const settingsPayload = await settingsResponse.json();
  const projectOptionsResponse = await desktop.context.request.get(`${BASE_URL}/api/admin/project-options`);
  const projectOptions = (await projectOptionsResponse.json()).data;
  const originalFeatured = projectOptions.find(
    (project) => project.id === settingsPayload.data.featuredProjectId
  ) || projectOptions[0];
  if (!originalFeatured) throw new Error('没有已上架项目，无法验证首屏项目选择');
  const featuredTarget = projectOptions.find((project) => project.id !== originalFeatured.id) || originalFeatured;
  await desktop.context.request.patch(`${BASE_URL}/api/admin/settings`, {
    data: { featuredProjectId: featuredTarget.id }
  });
  await desktop.page.waitForFunction(
    (name) => document.querySelector('#heroFeatured h2')?.textContent === name,
    featuredTarget.name
  );
  await desktop.context.request.patch(`${BASE_URL}/api/admin/settings`, {
    data: { featuredProjectId: settingsPayload.data.featuredProjectId || null }
  });
  await desktop.page.waitForFunction(
    (name) => document.querySelector('#heroFeatured h2')?.textContent === name,
    originalFeatured.name
  );
  const originalCta = settingsPayload.data.uiText['nav.cta'];
  const liveCta = `实时入口 ${Date.now()}`;
  await desktop.context.request.patch(`${BASE_URL}/api/admin/settings`, {
    data: { uiText: { 'nav.cta': liveCta } }
  });
  await desktop.page.waitForFunction(
    (label) => document.querySelector('.nav-cta span')?.textContent === label,
    liveCta
  );
  await desktop.context.request.patch(`${BASE_URL}/api/admin/settings`, {
    data: { uiText: { 'nav.cta': originalCta } }
  });
  await desktop.page.waitForFunction(
    (label) => document.querySelector('.nav-cta span')?.textContent === label,
    originalCta
  );
  const originalQrUrl = settingsPayload.data.floatingContactQrUrl;
  await desktop.context.request.patch(`${BASE_URL}/api/admin/settings`, {
    data: { floatingContactQrUrl: '/assets/admin-emblem.svg' }
  });
  await desktop.page.waitForFunction(
    () => new URL(document.querySelector('#floatingContactQr')?.src).pathname.endsWith('/assets/admin-emblem.svg')
  );
  await desktop.context.request.patch(`${BASE_URL}/api/admin/settings`, {
    data: { floatingContactQrUrl: originalQrUrl }
  });
  await desktop.page.waitForFunction(
    (url) => new URL(document.querySelector('#floatingContactQr')?.src).pathname.endsWith(url),
    originalQrUrl
  );
  const originalClaimAccount = settingsPayload.data.claimAccountName;
  const liveClaimAccount = `傅景珩${Date.now() % 1000}`;
  await desktop.context.request.patch(`${BASE_URL}/api/admin/settings`, {
    data: { claimAccountName: liveClaimAccount }
  });
  await desktop.page.waitForFunction(
    (name) => document.querySelector('#claimAccountName')?.textContent === name
      && document.querySelector('[data-claim-field="claimNote"]')?.textContent.includes(name),
    liveClaimAccount
  );
  await desktop.context.request.patch(`${BASE_URL}/api/admin/settings`, {
    data: { claimAccountName: originalClaimAccount }
  });
  await desktop.page.waitForFunction(
    (name) => document.querySelector('#claimAccountName')?.textContent === name
      && document.querySelector('[data-claim-field="claimNote"]')?.textContent.includes(name),
    originalClaimAccount
  );

  const cardCount = await desktop.page.locator('.project-card:not(.skeleton-card)').count();
  if (cardCount < 1) throw new Error(`访客端项目卡片数量异常：${cardCount}`);

  const downloadableProjectId = await desktop.page.locator('.project-card:not(.skeleton-card)').evaluateAll((cards) => {
    for (const card of cards) {
      const documentStat = card.querySelector('[data-stat="documents"]')?.textContent || '';
      if (Number.parseInt(documentStat, 10) > 0) {
        return Number(card.querySelector('[data-open-project]')?.dataset.openProject || 0);
      }
    }
    return 0;
  });
  const linkedProjectId = await desktop.page.locator('.project-card:not(.skeleton-card)').evaluateAll((cards) => {
    for (const card of cards) {
      const linkStat = card.querySelector('[data-stat="links"]');
      if (Number.parseInt(linkStat?.textContent || '0', 10) > 0) {
        return Number(card.querySelector('[data-open-project]')?.dataset.openProject || 0);
      }
    }
    return 0;
  });
  const detailProjectId = downloadableProjectId || linkedProjectId
    || await desktop.page.locator('[data-open-project]').first().getAttribute('data-open-project');
  let currentDetailProjectId = Number(detailProjectId);
  await desktop.page.locator(`[data-open-project="${detailProjectId}"]`).click();
  await desktop.page.locator('#projectDialog[open]').waitFor();
  const dialogScroll = await desktop.page.locator('#projectDialog .dialog-scroll').evaluate((element) => ({
    scrollbarWidth: getComputedStyle(element).scrollbarWidth,
    scrollable: element.scrollHeight > element.clientHeight
  }));
  if (dialogScroll.scrollbarWidth !== 'none' || !dialogScroll.scrollable) {
    throw new Error(`项目详情滚动区域检查失败：${JSON.stringify(dialogScroll)}`);
  }
  await desktop.page.waitForFunction(
    () => document.querySelector('#detailCover')?.naturalWidth > 0
  );
  const coverLayout = await desktop.page.locator('#detailCover').evaluate((image) => {
    const container = image.closest('.detail-cover').getBoundingClientRect();
    const scale = Math.min(container.width / image.naturalWidth, container.height / image.naturalHeight);
    return {
      objectFit: getComputedStyle(image).objectFit,
      containerWidth: container.width,
      containerHeight: container.height,
      paintedWidth: image.naturalWidth * scale,
      paintedHeight: image.naturalHeight * scale
    };
  });
  if (
    coverLayout.objectFit !== 'contain'
    || coverLayout.paintedWidth > coverLayout.containerWidth + 1
    || coverLayout.paintedHeight > coverLayout.containerHeight + 1
  ) {
    throw new Error(`项目详情封面未完整展示：${JSON.stringify(coverLayout)}`);
  }
  await desktop.page.screenshot({ path: path.join(OUTPUT_DIR, 'public-project-detail.png') });
  if (linkedProjectId) {
    if (currentDetailProjectId !== linkedProjectId) {
      await desktop.page.locator('[data-close-project]').click();
      await desktop.page.locator(`[data-open-project="${linkedProjectId}"]`).click();
      await desktop.page.locator('#projectDialog[open]').waitFor();
      currentDetailProjectId = linkedProjectId;
    }
    const externalLinks = await desktop.page.locator('#detailFileList .file-download[target="_blank"]').count();
    if (externalLinks < 1) throw new Error('前台项目详情未显示后台配置的外部链接');
    if (await desktop.page.locator('#detailLinkButton').isDisabled()) {
      throw new Error('前台项目详情的外部链接操作按钮未启用');
    }
  }
  if (downloadableProjectId) {
    if (currentDetailProjectId !== downloadableProjectId) {
      if (await desktop.page.locator('#projectDialog').getAttribute('open') !== null) {
        await desktop.page.locator('[data-close-project]').click();
      }
      await desktop.page.locator(`[data-open-project="${downloadableProjectId}"]`).click();
      await desktop.page.locator('#projectDialog[open]').waitFor();
      currentDetailProjectId = downloadableProjectId;
    }
    const downloadPromise = desktop.page.waitForEvent('download', { timeout: 12_000 }).catch(() => null);
    await desktop.page.locator('#detailDocumentButton').click();
    if (await desktop.page.locator('#fileDialog').getAttribute('open') !== null) {
      await desktop.page.locator('#filePickerList [data-download-file]').first().click();
    }
    const downloadOutcome = await Promise.race([
      downloadPromise.then((download) => ({ download })),
      desktop.page.locator('#leadDialog[open]').waitFor({ timeout: 12_000 })
        .then(() => ({ requiresLead: true }))
        .catch(() => null)
    ]);
    if (downloadOutcome.download) {
      const filename = downloadOutcome.download.suggestedFilename();
      if (!filename.trim() || /[\\/]/.test(filename)) {
        throw new Error(`浏览器下载文件名异常：${filename}`);
      }
    } else if (downloadOutcome.requiresLead) {
      await desktop.page.locator('[data-close-lead]').click();
    } else {
      throw new Error('资料下载既未触发文件下载，也未打开留资弹窗');
    }
  }
  if (await desktop.page.locator('#projectDialog').getAttribute('open') !== null) {
    await desktop.page.locator('[data-close-project]').click();
  }

  await desktop.page.locator('.desktop-nav a[href="#claim"]').click();
  await desktop.page.locator('#claim').scrollIntoViewIfNeeded();
  await desktop.page.waitForFunction(() => {
    const image = document.querySelector('#claimQrImage');
    return image?.naturalWidth > 0 && image?.naturalHeight > 0;
  }, null, { timeout: 15000 });
  const claimState = await desktop.page.locator('#claim').evaluate((section) => ({
    hidden: section.hidden,
    resources: section.querySelectorAll('#claimResourceList li').length,
    audience: section.querySelectorAll('#claimAudienceList li').length,
    posterPreload: section.querySelector('#claimPosterImage')?.getAttribute('src'),
    title: section.querySelector('#claimTitle')?.textContent.replace(/\s+/g, '')
  }));
  if (claimState.hidden || claimState.resources !== 4 || claimState.audience !== 6) {
    throw new Error(`资料领取专区内容异常：${JSON.stringify(claimState)}`);
  }
  if (claimState.posterPreload) {
    throw new Error(`资料领取长海报不应在打开前加载：${claimState.posterPreload}`);
  }
  if (claimState.title !== '视频同款资料领取') {
    throw new Error(`资料领取标题渲染异常：${claimState.title}`);
  }
  await desktop.page.locator('#claim').screenshot({ path: path.join(OUTPUT_DIR, 'public-claim.png') });
  await desktop.page.locator('#claimCopyAccountButton').click();
  const copyToastLocator = desktop.page.locator('#toastRegion .toast').filter({ hasText: /已复制|复制失败/ }).last();
  await copyToastLocator.waitFor({ timeout: 5000 });
  const copyToast = await copyToastLocator.textContent();
  if (!/已复制|复制失败/.test(copyToast || '')) {
    throw new Error(`资料领取复制反馈异常：${copyToast}`);
  }
  await desktop.page.locator('#claimPosterOpenButton').click();
  await desktop.page.locator('#claimPosterDialog[open]').waitFor();
  await desktop.page.waitForFunction(() => {
    const image = document.querySelector('#claimPosterImage');
    return image?.naturalWidth > 0 && image?.naturalHeight > 0;
  }, null, { timeout: 20000 });
  const posterViewer = await desktop.page.locator('#claimPosterScroll').evaluate((element) => ({
    scrollbarWidth: getComputedStyle(element).scrollbarWidth,
    scrollable: element.scrollHeight > element.clientHeight,
    imageWidth: element.querySelector('img')?.naturalWidth
  }));
  if (!posterViewer.scrollable || posterViewer.scrollbarWidth !== 'none' || posterViewer.imageWidth !== 720) {
    throw new Error(`资料领取海报查看器异常：${JSON.stringify(posterViewer)}`);
  }
  await desktop.page.waitForTimeout(350);
  await desktop.page.screenshot({ path: path.join(OUTPUT_DIR, 'public-claim-poster.png') });
  await desktop.page.locator('#claimPosterDialog [data-close-claim-poster]').first().click();
  await desktop.page.locator('#claimPosterDialog').waitFor({ state: 'hidden' });
  await desktop.context.close();

  const mobile = await createPage({ width: 390, height: 844 });
  await mobile.page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
  await mobile.page.locator('.project-card:not(.skeleton-card)').first().waitFor();
  const mobileOverflow = await mobile.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (mobileOverflow > 1) throw new Error(`访客端移动布局出现横向溢出：${mobileOverflow}px`);
  await mobile.page.screenshot({ path: path.join(OUTPUT_DIR, 'public-mobile.png') });
  await mobile.page.locator('#mobileMenuButton').click();
  await mobile.page.screenshot({ path: path.join(OUTPUT_DIR, 'public-mobile-menu.png') });
  const mobileClaimLink = mobile.page.locator('#mobileNav a[data-claim-nav]');
  if (!await mobileClaimLink.isVisible()) {
    throw new Error('移动端导航未显示资料领取入口');
  }
  await mobileClaimLink.click();
  await mobile.page.waitForFunction(() => {
    const image = document.querySelector('#claimQrImage');
    const top = document.querySelector('#claim')?.getBoundingClientRect().top ?? -1;
    return image?.naturalWidth > 0 && image?.naturalHeight > 0 && top >= 60 && top <= 140;
  }, null, { timeout: 15000 });
  const mobileClaimTop = await mobile.page.locator('#claim').evaluate((element) => Math.round(element.getBoundingClientRect().top));
  if (mobileClaimTop < 60 || mobileClaimTop > 140) {
    throw new Error(`移动端资料领取锚点定位异常：${mobileClaimTop}px`);
  }
  const mobileClaimOverflow = await mobile.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (mobileClaimOverflow > 1) throw new Error(`资料领取移动布局出现横向溢出：${mobileClaimOverflow}px`);
  await mobile.page.locator('#claim').screenshot({ path: path.join(OUTPUT_DIR, 'public-mobile-claim.png') });
  await mobile.context.close();

  const admin = await createPage({ width: 1440, height: 1000 });
  await admin.page.goto(`${BASE_URL}/admin/`, { waitUntil: 'domcontentloaded' });
  await admin.page.locator('#loginScreen:not([hidden])').waitFor();
  await admin.page.screenshot({ path: path.join(OUTPUT_DIR, 'admin-login.png') });
  await admin.page.locator('#loginForm input[name="username"]').fill(ADMIN_USERNAME);
  await admin.page.locator('#loginForm input[name="password"]').fill(ADMIN_PASSWORD);
  await admin.page.locator('#loginForm button[type="submit"]').click();
  await admin.page.locator('#adminApp:not([hidden])').waitFor();
  await admin.page.locator('.welcome-strip').waitFor();
  await admin.page.screenshot({ path: path.join(OUTPUT_DIR, 'admin-dashboard.png') });

  await admin.page.locator('[data-view="projects"]').click();
  await admin.page.locator('.projects-table').waitFor();
  await admin.page.screenshot({ path: path.join(OUTPUT_DIR, 'admin-projects.png') });
  await admin.page.locator('#newProjectButton').click();
  await admin.page.locator('#projectEditorDialog[open]').waitFor();
  const uniqueProjectName = `界面保存验收-${Date.now()}`;
  await admin.page.locator('#projectForm [name="name"]').fill(uniqueProjectName);
  await admin.page.locator('#projectForm [name="slogan"]').fill('验证后台项目表单可以正常保存');
  await admin.page.locator('#projectForm [name="description"]').fill('这是浏览器自动化验收创建的临时项目。\n用于确认保存按钮和校验提示正常。');
  await admin.page.locator('#projectForm [name="highlights"]').fill('完整表单保存\n错误提示可见');
  await admin.page.locator('#projectForm [name="tags"]').fill('验收测试');
  await admin.page.locator('#projectForm button[type="submit"]').click();
  const tagValidation = await admin.page.locator('#projectForm [name="tags"]').evaluate(
    (element) => element.validationMessage
  );
  if (!tagValidation.includes('两个项目标签')) {
    throw new Error(`项目标签校验未生效：${tagValidation}`);
  }
  await admin.page.locator('#projectForm [name="tags"]').fill('验收测试，界面保存');
  const saveResponsePromise = admin.page.waitForResponse(
    (response) => response.url().endsWith('/api/admin/projects') && response.request().method() === 'POST'
  );
  await admin.page.locator('#projectForm button[type="submit"]').click();
  const saveResponse = await saveResponsePromise;
  if (!saveResponse.ok()) throw new Error(`项目界面保存失败：${saveResponse.status()}`);
  const savedProject = await saveResponse.json();
  await admin.page.locator('#projectEditorDialog').waitFor({ state: 'hidden' });
  await admin.page.locator(`text=${uniqueProjectName}`).first().waitFor();
  await admin.page.locator(`[data-project-action="files"][data-project-id="${savedProject.data.id}"]`).click();
  await admin.page.locator('#fileManagerDialog[open]').waitFor();
  await admin.page.locator('#projectLinkForm [name="displayName"]').fill('项目官网演示');
  await admin.page.locator('#projectLinkForm [name="url"]').fill('https://example.com/project-demo');
  const linkSavePromise = admin.page.waitForResponse(
    (response) => response.url().endsWith(`/api/admin/projects/${savedProject.data.id}/links`)
      && response.request().method() === 'POST'
  );
  await admin.page.locator('#projectLinkForm button[type="submit"]').click();
  const linkSaveResponse = await linkSavePromise;
  if (!linkSaveResponse.ok()) throw new Error(`项目链接保存失败：${linkSaveResponse.status()}`);
  await admin.page.locator('[data-link-row]').filter({ hasText: '项目官网演示' }).waitFor();
  await admin.page.screenshot({ path: path.join(OUTPUT_DIR, 'admin-project-links.png') });
  await admin.page.locator('[data-close-dialog="fileManagerDialog"]').first().click();
  const linkPage = await admin.context.newPage();
  await linkPage.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
  await linkPage.locator(`[data-open-project="${savedProject.data.id}"]`).click();
  await linkPage.locator('#projectDialog[open]').waitFor();
  const publicLink = linkPage.locator('.file-download[href="https://example.com/project-demo"]');
  await publicLink.waitFor();
  if (await publicLink.getAttribute('target') !== '_blank') {
    throw new Error('前台外部链接未设置为新页面打开');
  }
  await linkPage.close();
  await admin.context.request.delete(`${BASE_URL}/api/admin/projects/${savedProject.data.id}`);

  await admin.page.locator('[data-view="categories"]').click();
  await admin.page.locator('#newCategoryButton').waitFor();
  await admin.page.locator('#newCategoryButton').click();
  await admin.page.locator('#categoryDialog[open]').waitFor();
  await admin.page.locator('[data-close-dialog="categoryDialog"]').first().click();

  await admin.page.locator('[data-view="settings"]').click();
  await admin.page.locator('#settingsForm').waitFor();
  await admin.page.screenshot({ path: path.join(OUTPUT_DIR, 'admin-settings.png') });
  await admin.page.locator('[data-settings-tab="text"]').click();
  await admin.page.locator('.site-text-group').first().waitFor();
  const textFieldCount = await admin.page.locator('[data-ui-key]').count();
  if (textFieldCount < 100) throw new Error(`全站文字字段数量异常：${textFieldCount}`);
  await admin.page.screenshot({ path: path.join(OUTPUT_DIR, 'admin-site-text.png') });
  await admin.page.locator('[data-settings-tab="claim"]').click();
  await admin.page.locator('.claim-image-grid').waitFor();
  const claimAdminCards = await admin.page.locator('.claim-image-grid .widget-image-card').count();
  const claimAdminFields = await admin.page.locator('#settingsForm [name^="claim"]').count();
  if (claimAdminCards !== 3 || claimAdminFields < 25) {
    throw new Error(`资料领取后台表单不完整：cards=${claimAdminCards}, fields=${claimAdminFields}`);
  }
  await admin.page.screenshot({ path: path.join(OUTPUT_DIR, 'admin-claim-settings.png') });
  const claimSaveResponsePromise = admin.page.waitForResponse(
    (response) => response.url().endsWith('/api/admin/settings')
      && response.request().method() === 'PATCH'
  );
  await admin.page.locator('#settingsForm button[type="submit"]').click();
  const claimSaveResponse = await claimSaveResponsePromise;
  if (!claimSaveResponse.ok()) throw new Error(`资料领取后台保存失败：${claimSaveResponse.status()}`);
  const originalClaimPoster = settingsPayload.data.claimPosterUrl;
  const originalClaimPosterDownload = settingsPayload.data.claimPosterDownloadUrl;
  const originalClaimPosterPreview = settingsPayload.data.claimPosterPreviewUrl;
  let uploadedClaimPosterUrl = '';
  try {
    const claimPosterPatchPromise = admin.page.waitForResponse(
      (response) => response.url().endsWith('/api/admin/settings')
        && response.request().method() === 'PATCH'
    );
    await admin.page.locator('#claimPosterInput').setInputFiles({
      name: 'claim-poster-test.png',
      mimeType: 'image/png',
      buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64')
    });
    const claimPosterPatch = await claimPosterPatchPromise;
    if (!claimPosterPatch.ok()) throw new Error(`资料领取长海报上传后保存失败：${claimPosterPatch.status()}`);
    const uploadedSettings = (await claimPosterPatch.json()).data;
    uploadedClaimPosterUrl = uploadedSettings.claimPosterUrl;
    if (!uploadedClaimPosterUrl.startsWith('/media/covers/')
      || uploadedSettings.claimPosterPreviewUrl !== uploadedClaimPosterUrl
      || uploadedSettings.claimPosterDownloadUrl !== uploadedClaimPosterUrl) {
      throw new Error(`资料领取长海报未同步写入缩略图地址：${uploadedClaimPosterUrl}`);
    }
  } finally {
    await admin.context.request.patch(`${BASE_URL}/api/admin/settings`, {
      data: {
        claimPosterUrl: originalClaimPoster,
        claimPosterDownloadUrl: originalClaimPosterDownload,
        claimPosterPreviewUrl: originalClaimPosterPreview
      }
    });
    if (uploadedClaimPosterUrl) {
      await fs.unlink(path.join(ROOT_DIR, 'storage', 'covers', path.basename(uploadedClaimPosterUrl))).catch(() => {});
    }
  }
  await admin.page.locator('[data-settings-tab="widget"]').click();
  await admin.page.locator('.widget-image-card').first().waitFor();
  await admin.page.screenshot({ path: path.join(OUTPUT_DIR, 'admin-contact-widget.png') });
  await admin.page.locator('[data-settings-tab="site"]').click();
  await admin.page.locator('#settingsForm').waitFor();
  await admin.page.locator('[data-settings-tab="download"]').click();
  await admin.page.locator('input[name="downloadDailyLimit"]').waitFor();

  await admin.page.locator('[data-view="admins"]').click();
  await admin.page.locator('#newAdminButton').waitFor();
  await admin.page.locator('#newAdminButton').click();
  await admin.page.locator('#adminDialog[open]').waitFor();
  await admin.page.locator('[data-close-dialog="adminDialog"]').first().click();

  await admin.page.setViewportSize({ width: 390, height: 844 });
  await admin.page.waitForTimeout(350);
  const adminOverflow = await admin.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (adminOverflow > 1) throw new Error(`管理后台移动布局出现横向溢出：${adminOverflow}px`);
  await admin.page.screenshot({ path: path.join(OUTPUT_DIR, 'admin-mobile.png') });
  await admin.context.close();

  if (errors.length) {
    console.error('浏览器运行错误：');
    errors.forEach((error) => console.error(`- ${error}`));
    process.exitCode = 1;
  } else {
    console.log(`视觉验收完成：${OUTPUT_DIR}`);
    console.log('已生成桌面端与移动端截图，浏览器控制台无错误。');
  }
} finally {
  await browser.close();
}
