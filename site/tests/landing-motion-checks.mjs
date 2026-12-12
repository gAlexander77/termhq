/** Run against the local production preview with a Playwright Page. */
export default async function checkLandingMotion(page, baseURL = "http://127.0.0.1:4322") {
  if (!/^http:\/\/(localhost|127\.0\.0\.1|\[::1\]):\d+$/.test(baseURL)) {
    throw new Error("Use a local preview, not the live website.");
  }
  const checks = [];
  const assert = (ok, name) => { if (!ok) throw new Error(name); checks.push(name); };
  const visible = (el) => {
    const style = getComputedStyle(el);
    return style.opacity === "1" && (style.transform === "none" || new DOMMatrix(style.transform).isIdentity);
  };
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(baseURL);
  await page.waitForFunction(() => document.querySelector('[data-reveal-state="pending"]'));
  assert(await page.locator("h1").evaluate((el) => getComputedStyle(el).opacity === "1"), "Headline is opaque during its entrance");
  assert(await page.locator(".stack .pane").count() === 4, "The mark has four panes");
  assert(await page.locator(".stack .pane").first().evaluate(el => getComputedStyle(el).animationName === "assemble"), "Panes assemble in depth");
  const face = page.locator(".face");
  const transform = () => face.evaluate(el => getComputedStyle(el).transform);
  await face.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
  const initial = await transform();
  await page.mouse.move(1200, 450);
  await page.waitForFunction(before => getComputedStyle(document.querySelector(".face")).transform !== before, initial);
  assert(await page.locator(".pane").evaluateAll(els => new Set(els.map(el => el.getBoundingClientRect().left)).size === 4),
    "All four panes have distinct projections");
  await page.getByRole("button", { name: "Pause animations" }).click();
  const paused = await transform();
  await page.mouse.move(180, 200);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert(paused === await transform(), "Pausing stops pointer tracking");
  assert(await page.locator(".stage").evaluate(el => el.getAnimations({subtree:true}).every(a => a.playState !== "running")), "Pause covers all layers");
  await page.getByRole("button", { name: "Resume animations" }).click();
  await page.waitForFunction(() => document.querySelector('[data-reveal-state="pending"]'));
  await page.locator('#parallel-agents').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('#parallel-agents').dataset.revealState === 'revealed');
  await page.locator('#parallel-agents').evaluate(async (el) => {
    await Promise.all(el.getAnimations().map((animation) => animation.finished));
  });
  assert(await page.locator('#parallel-agents').evaluate(visible), "Scroll reveals finish fully visible");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.locator('#parallel-agents').scrollIntoViewIfNeeded();
  assert(await page.locator('#parallel-agents').evaluate((el) => el.getAnimations().every((animation) => animation.playState === "finished")), "Scrolling back does not replay revealed sections");

  await page.goto(baseURL);
  await page.waitForFunction(() => document.querySelector('.feature-grid .cell').dataset.revealState === 'pending');
  await page.locator('.feature-grid .cell').first().focus();
  assert(await page.locator('.feature-grid .cell').first().evaluate(visible), "Keyboard focus reveals a link immediately");
  assert(await page.locator('.feature-grid .cell').first().evaluate((el) => el === document.activeElement), "Reveal does not steal keyboard focus");

  await page.goto(baseURL + '/#screenshots');
  assert(await page.locator('.app-showcase').evaluate(visible), "Direct screenshot links bypass pending reveals");

  // Changing the OS preference also clears pending elements, without a reload.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(() => !document.querySelector('[data-reveal-state]'));
  assert(await page.locator('[data-reveal]').evaluateAll((els) => els.every((el) => getComputedStyle(el).opacity === '1')), "Reduced motion immediately exposes all content");
  assert(await page.locator('.assembly, .hero-copy h1').evaluateAll((els) =>
    els.every((el) => getComputedStyle(el).animationName === 'none' && getComputedStyle(el).transform === 'none')), "Reduced motion disables entrances");
  assert(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto'), "Reduced motion keeps anchor scrolling instant");

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(baseURL);
  await page.waitForFunction(() => document.querySelector('[data-reveal-state="pending"]'));
  await page.emulateMedia({ media: 'print' });
  assert(await page.locator('[data-reveal]').evaluateAll((els) => els.every((el) => getComputedStyle(el).opacity === '1')), "Printing never hides pending sections");
  await page.emulateMedia({ media: 'screen' });

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseURL);
    await page.waitForFunction(() => document.querySelector('[data-reveal-state="pending"]'));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Motion fits ${width}px`);
  }

  const browser = page.context().browser();
  for (const mode of ['no-script', 'no-observer', 'touch']) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: 'no-preference',
      javaScriptEnabled: mode !== 'no-script',
      hasTouch: mode === 'touch',
      isMobile: mode === 'touch',
    });
    try {
      if (mode === 'no-observer') await context.addInitScript(() => { delete window.IntersectionObserver; });
      const local = await context.newPage();
      await local.goto(baseURL);
      if (mode === 'touch') {
        await local.locator(".face").evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
        const beforeTouch = await local.locator(".face").evaluate(el => getComputedStyle(el).transform);
        await local.locator('.landing-hero').dispatchEvent('pointermove', { pointerType: 'touch', clientX: 300, clientY: 400 });
        assert(await local.locator(".face").evaluate(el => getComputedStyle(el).transform) === beforeTouch, "Touch movement does not tilt the mark");
      } else {
        assert(await local.locator('[data-reveal]').evaluateAll((els) => els.every((el) => getComputedStyle(el).opacity === '1')), `${mode}: all content remains visible`);
      }
      assert(await local.locator('#screenshots video').isVisible(), `${mode}: the product recording remains visible`);
    } finally {
      await context.close();
    }
  }

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(baseURL);
  // Removing a gradient during a color transition can expose the page behind
  // the button. Check both directions, including the first transition frame.
  const checkHover = async (button) => {
    await page.mouse.move(1, 1);
    const gradient = await button.evaluate(el => getComputedStyle(el).backgroundImage);
    const solid = (el, image) => {
      const style = getComputedStyle(el);
      return style.backgroundImage === image && style.backgroundColor.startsWith("rgb(");
    };
    const name = (await button.innerText()).trim();
    await button.hover();
    assert(await button.evaluate(solid, gradient), name + " keeps its opaque fill on hover");
    await page.mouse.move(1, 1);
    assert(await button.evaluate(solid, gradient), name + " keeps its opaque fill on exit");
  };
  for (const button of await page.locator(".nav .btn, .hero-actions .btn, .closing-actions .btn").all()) {
    await checkHover(button);
  }
  await page.goto(baseURL + "/download/");
  for (const button of await page.locator(".dl-grid .btn-primary").all()) await checkHover(button);
  await page.goto(baseURL);
  return { passed: checks.length, checks };
}
