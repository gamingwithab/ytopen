import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Expected the inline app script');
const id = 'abcdefghijk';
const web = 'https://www.youtube.com/watch?v=' + id;

function boot({ search = '', userAgent = '', clipboardFails = false } = {}) {
  const elements = new Map();
  const navigation = [];
  const copied = [];
  const timers = [];
  const element = (name) => {
    if (elements.has(name)) return elements.get(name);
    const hidden = new Set(['opener', 'generator', 'result'].includes(name) ? ['hidden'] : []);
    const el = {
      value: '', href: '', textContent: '', handlers: {},
      classList: {
        add: (c) => hidden.add(c),
        remove: (c) => hidden.delete(c),
        contains: (c) => hidden.has(c)
      },
      addEventListener(type, fn) { this.handlers[type] = fn; }
    };
    elements.set(name, el);
    return el;
  };
  const document = { getElementById: element, hidden: false };
  const location = {
    search, origin: 'https://example.test', pathname: '/ytopen/',
    set href(url) { navigation.push(url); }
  };
  const navigator = {
    userAgent,
    clipboard: { async writeText(value) {
      if (clipboardFails) throw new Error('Clipboard unavailable');
      copied.push(value);
    } }
  };
  vm.runInNewContext(script, {
    document, location, navigator, URL, URLSearchParams, encodeURIComponent,
    setTimeout: (fn) => { timers.push(fn); }
  });
  const submit = (url) => {
    element('url').value = url;
    element('form').handlers.submit({ preventDefault() {} });
  };
  return { element, navigation, copied, timers, document, submit };
}

for (const url of [
  'https://www.youtube.com/watch?v=' + id,
  'https://youtube.com/watch?feature=share&v=' + id,
  'https://m.youtube.com/watch?v=' + id,
  'https://youtu.be/' + id + '?si=abc',
  'https://www.youtube.com/live/' + id,
  'https://www.youtube.com/shorts/' + id,
  'https://www.youtube.com/embed/' + id,
  'https://www.youtube.com/v/' + id,
  'http://youtube.com/watch?v=' + id
]) {
  test('generates a share link: ' + url, () => {
    const app = boot();
    app.submit(url);
    assert.equal(app.element('generated').href, 'https://example.test/ytopen/?v=' + id);
    assert.equal(app.element('result').classList.contains('hidden'), false);
    assert.equal(app.element('error').textContent, '');
  });
}

for (const url of [
  '',
  'not a URL',
  'https://youtube.com.evil.test/watch?v=' + id,
  'https://evil.test/watch?v=' + id,
  'https://youtube.com/watch?v=too-short',
  'https://youtube.com/watch?v=abcdefghij!',
  'https://youtube.com/playlist?list=' + id,
  'https://youtube.com/watch?v=' + id + 'x',
  'ftp://youtube.com/watch?v=' + id,
  'https://someone@youtube.com/watch?v=' + id,
  'https://youtube.com:8080/watch?v=' + id
]) {
  test('rejects unsupported input: ' + (url || '(empty)'), () => {
    const app = boot();
    app.submit('https://youtu.be/' + id);
    app.submit(url);
    assert.equal(app.element('result').classList.contains('hidden'), true);
    assert.match(app.element('error').textContent, /valid YouTube/);
    assert.deepEqual(app.navigation, []);
  });
}

test('invalid opener ID does not navigate', () => {
  const app = boot({ search: '?v=javascript:alert(1)', userAgent: 'Android' });
  assert.deepEqual(app.navigation, []);
  assert.equal(app.element('generator').classList.contains('hidden'), false);
});

test('desktop opener uses fixed HTTPS destination', () => {
  const app = boot({ search: '?v=' + id, userAgent: 'Mozilla/5.0 Windows' });
  assert.deepEqual(app.navigation, [web]);
  assert.equal(app.element('fallback').href, web);
});

test('Android opener uses package-specific intent and encoded fallback', () => {
  const app = boot({ search: '?v=' + id, userAgent: 'Android' });
  const expected = 'intent://www.youtube.com/watch?v=' + id +
    '#Intent;scheme=https;package=com.google.android.youtube;S.browser_fallback_url=' +
    encodeURIComponent(web) + ';end';
  assert.deepEqual(app.navigation, [expected]);
  assert.equal(app.element('fallback').href, web);
  app.element('open').handlers.click();
  assert.deepEqual(app.navigation, [expected, expected]);
  app.timers[0]();
  assert.match(app.element('status').textContent, /tap the button/);
});

test('iOS opener uses YouTube scheme and offers HTTPS fallback', () => {
  const app = boot({ search: '?v=' + id, userAgent: 'iPhone' });
  assert.deepEqual(app.navigation, ['youtube://www.youtube.com/watch?v=' + id]);
  assert.equal(app.element('fallback').href, web);
});

test('copy success and failure have appropriate feedback', async () => {
  const app = boot();
  app.submit('https://youtu.be/' + id);
  await app.element('copy').handlers.click();
  assert.deepEqual(app.copied, ['https://example.test/ytopen/?v=' + id]);
  assert.equal(app.element('copy').textContent, 'Copied!');
  const failed = boot({ clipboardFails: true });
  failed.submit('https://youtu.be/' + id);
  await failed.element('copy').handlers.click();
  assert.match(failed.element('error').textContent, /Select and copy/);
});
