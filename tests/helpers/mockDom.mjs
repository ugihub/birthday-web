export class MockElement {
  constructor(tagName, ownerDocument) {
    this.tagName = String(tagName).toUpperCase();
    this.ownerDocument = ownerDocument;
    this.children = [];
    this.parentNode = null;
    this.attributes = new Map();
    this.listeners = new Map();
    this.style = {};
    this.dataset = {};
    this.id = '';
    this.className = '';
    this._innerHTML = '';
    this.textContent = '';
    this.disabled = false;
    this._rect = { left: 0, top: 0, width: 320, height: 140, right: 320, bottom: 140 };
    this.classList = {
      _set: new Set(),
      add: (...names) => {
        for (const n of names) if (n) this.classList._set.add(n);
        this.className = Array.from(this.classList._set).join(' ');
      },
      remove: (...names) => {
        for (const n of names) this.classList._set.delete(n);
        this.className = Array.from(this.classList._set).join(' ');
      },
      toggle: (name, force) => {
        if (force === undefined) {
          if (this.classList._set.has(name)) this.classList._set.delete(name);
          else this.classList._set.add(name);
        } else if (force) {
          this.classList._set.add(name);
        } else {
          this.classList._set.delete(name);
        }
        this.className = Array.from(this.classList._set).join(' ');
      },
      contains: (name) => this.classList._set.has(name),
    };
  }

  set className(val) {
    this._className = String(val || '');
    if (this.classList) {
      this.classList._set = new Set(this._className.split(/\s+/).filter(Boolean));
    }
  }

  get className() {
    return this._className || '';
  }

  set innerHTML(val) {
    this._innerHTML = String(val || '');
    this.children.length = 0;
    if (!this._innerHTML) return;
    parseHtmlInto(this._innerHTML, this, this.ownerDocument);
  }

  get innerHTML() {
    return this._innerHTML;
  }

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
    if (name === 'id') this.id = String(value);
    if (name === 'class') this.className = String(value);
  }

  getAttribute(name) {
    if (name === 'id') return this.id || null;
    if (name === 'class') return this.className || null;
    return this.attributes.has(name) ? this.attributes.get(name) : null;
  }

  appendChild(child) {
    child.parentNode = this;
    this.children.push(child);
    return child;
  }

  replaceWith(replacement) {
    if (!this.parentNode) return;
    const idx = this.parentNode.children.indexOf(this);
    if (idx !== -1) {
      replacement.parentNode = this.parentNode;
      this.parentNode.children.splice(idx, 1, replacement);
      this.parentNode = null;
    }
  }

  addEventListener(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(fn);
  }

  removeEventListener(type, fn) {
    const list = this.listeners.get(type) || [];
    this.listeners.set(type, list.filter((f) => f !== fn));
  }

  dispatchEvent(event) {
    const ev = typeof event === 'string' ? { type: event, preventDefault() {}, stopPropagation() {} } : event;
    const list = this.listeners.get(ev.type) || [];
    for (const fn of list) fn(ev);
    const handler = this[`on${ev.type}`];
    if (typeof handler === 'function') handler(ev);
  }

  click() {
    this.dispatchEvent({ type: 'click', target: this, currentTarget: this, preventDefault() {}, stopPropagation() {} });
  }

  focus() {}

  getBoundingClientRect() {
    return { ...this._rect };
  }

  querySelectorAll(selector) {
    const parts = selector.trim().split(/\s+/);
    if (parts.length > 1) {
      let current = [this];
      for (const part of parts) {
        const next = [];
        for (const node of current) next.push(...node.querySelectorAll(part));
        current = next;
      }
      return current;
    }
    const matches = [];
    const visit = (node) => {
      for (const child of node.children) {
        if (matchesSelector(child, selector)) matches.push(child);
        visit(child);
      }
    };
    visit(this);
    return matches;
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }
}

function matchesSelector(el, selector) {
  if (selector.startsWith('.')) {
    return el.classList.contains(selector.slice(1));
  }
  if (selector.startsWith('#')) {
    return el.id === selector.slice(1);
  }
  const attrMatch = selector.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);
  if (attrMatch) {
    if (attrMatch[2] === undefined) return el.getAttribute(attrMatch[1]) !== null;
    return el.getAttribute(attrMatch[1]) === attrMatch[2];
  }
  return el.tagName === selector.toUpperCase();
}

function parseHtmlInto(html, root, doc) {
  const voidTags = new Set(['img', 'br', 'hr', 'input', 'meta', 'link']);
  const stack = [root];
  const stripped = html.replace(/<svg[\s\S]*?<\/svg>/gi, '<svg></svg>');
  const tokenRe = /<(\/?)([a-zA-Z0-9-]+)([^>]*)>|([^<]+)/g;
  let match;
  while ((match = tokenRe.exec(stripped)) !== null) {
    if (match[4]) {
      if (stack[stack.length - 1]) {
        stack[stack.length - 1].textContent += match[4];
      }
      continue;
    }
    const isClose = match[1] === '/';
    const tag = match[2].toLowerCase();
    const rawAttrs = match[3] || '';
    if (isClose) {
      if (stack.length > 1) stack.pop();
      continue;
    }
    const el = doc.createElement(tag);
    const attrRe = /([a-zA-Z0-9:-]+)(?:="([^"]*)")?/g;
    let am;
    while ((am = attrRe.exec(rawAttrs)) !== null) {
      if (am[1] === '/') continue;
      el.setAttribute(am[1], am[2] ?? '');
    }
    stack[stack.length - 1].appendChild(el);
    if (!voidTags.has(tag) && !rawAttrs.trim().endsWith('/')) {
      stack.push(el);
    }
  }
}

export function createMockDocument() {
  const doc = {
    listeners: new Map(),
    body: null,
    createElement(tag) {
      return new MockElement(tag, doc);
    },
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
      const list = this.listeners.get(type) || [];
      this.listeners.set(type, list.filter((f) => f !== fn));
    },
    dispatchEvent(event) {
      const list = this.listeners.get(event.type) || [];
      for (const fn of list) fn(event);
    },
  };
  doc.body = new MockElement('body', doc);
  return doc;
}
