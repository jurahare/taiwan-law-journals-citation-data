// Checks the structure and the inline HTML of the data files. No dependencies.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (name) => JSON.parse(readFileSync(new URL(`../data/${name}`, import.meta.url), 'utf8'))
const style = read('citation-style.json')
const { format } = read('citation-format.json')
const journals = read('journals.json')

const RULE_KEYS = [
  'code',
  'name',
  'description',
  'example',
  'multipleTypeExample',
  'corrections',
  'webNote',
  'rule',
]
const CORRECTION_KEYS = ['field', 'original', 'corrected', 'reason']
const SPAN_CLASSES = ['smallcaps', 'italic', 'underline', 'ja-text']
const ALLOWED_ATTRS = { span: ['class', 'lang'], sup: [], a: ['href', 'target', 'rel'] }

const display = (code) => code.replace(/\.$/, '')
const list = (value) => (value === undefined ? [] : Array.isArray(value) ? value : [value])
const isText = (value) =>
  list(value).length > 0 && list(value).every((item) => typeof item === 'string' && item !== '')
/** Example lists of a rule; each list keeps its order. */
const exampleLists = (rule) => [
  list(rule.example),
  ...(rule.multipleTypeExample ?? []).map((group) => list(group.example)),
]
const listsOf = (rule, field) =>
  field === 'description' ? [list(rule.description)] : exampleLists(rule)

const rules = []
const collect = (rule, parent) => {
  rules.push({ rule, parent })
  rule.rule?.forEach((child) => collect(child, rule))
}
style.rule.forEach((rule) => collect(rule))

function assertSafeHtml(html, where) {
  const open = []
  const tag = /<(\/?)([a-zA-Z][\w-]*)((?:\s+[\w-]+="[^"<>]*")*)\s*>/g
  const rest = html.replace(tag, (_, closing, name, attrs) => {
    assert.ok(Object.hasOwn(ALLOWED_ATTRS, name), `${where}: tag <${name}> is not allowed`)
    assert.ok(!closing || !attrs, `${where}: closing tag with attributes`)
    for (const [, attr, value] of attrs.matchAll(/([\w-]+)="([^"]*)"/g)) {
      assert.ok(ALLOWED_ATTRS[name].includes(attr), `${where}: attribute ${attr} on <${name}>`)
      if (attr === 'class') assert.ok(SPAN_CLASSES.includes(value), `${where}: class ${value}`)
      if (attr === 'href') assert.match(value, /^https?:\/\//, where)
    }
    if (closing) assert.equal(open.pop(), name, `${where}: unexpected </${name}>`)
    else open.push(name)
    return ''
  })
  assert.deepEqual(open, [], `${where}: unclosed tag in ${html}`)
  assert.ok(!rest.includes('<'), `${where}: malformed markup in ${html}`)
}

test('rules have only known fields, with the expected types', () => {
  for (const { rule } of rules) {
    assert.match(rule.code, /^\d+\.$|^\d+(\.\d+)+$/)
    for (const key of Object.keys(rule)) {
      assert.ok(RULE_KEYS.includes(key), `${rule.code}: unknown field ${key}`)
    }
    for (const key of ['description', 'example']) {
      if (key in rule) assert.ok(isText(rule[key]), `${rule.code}: ${key}`)
    }
    for (const key of ['name', 'webNote']) {
      if (key in rule) assert.equal(typeof rule[key], 'string', `${rule.code}: ${key}`)
    }
    for (const group of rule.multipleTypeExample ?? []) {
      assert.deepEqual(Object.keys(group).sort(), ['example', 'type'], rule.code)
      assert.equal(typeof group.type, 'string', rule.code)
      assert.ok(isText(group.example), rule.code)
    }
  }
})

test('rule codes are unique and extend the code of their parent', () => {
  const codes = rules.map(({ rule }) => display(rule.code))
  assert.equal(new Set(codes).size, codes.length)
  for (const { rule, parent } of rules) {
    if (parent) assert.ok(rule.code.startsWith(`${display(parent.code)}.`), rule.code)
  }
})

test('inline HTML is balanced and allowed', () => {
  for (const { rule } of rules) {
    for (const html of [...list(rule.description), ...exampleLists(rule).flat()]) {
      assertSafeHtml(html, rule.code)
    }
  }
  for (const [code, value] of Object.entries(format)) {
    for (const html of list(value)) assertSafeHtml(html, `format ${code}`)
  }
})

test('each correction points to exactly one place in the text', () => {
  for (const { rule } of rules) {
    for (const correction of rule.corrections ?? []) {
      const where = `${rule.code}: ${JSON.stringify(correction.corrected)}`
      assert.deepEqual(Object.keys(correction), CORRECTION_KEYS, where)
      const { field, original, corrected, reason } = correction
      assert.ok(['description', 'example'].includes(field), where)
      assert.ok(original && reason, where)
      assert.notDeepEqual(corrected, original, where)
      const lists = listsOf(rule, field)
      const count = Array.isArray(corrected)
        ? // One item of the source split into consecutive items.
          lists.flatMap((items) =>
            items.filter((_, start) =>
              corrected.every((part, i) => {
                const item = items[start + i] ?? ''
                if (i === 0) return item.endsWith(part)
                if (i === corrected.length - 1) return item.startsWith(part)
                return item === part
              }),
            ),
          ).length
        : lists.flat().reduce((sum, item) => sum + item.split(corrected).length - 1, 0)
      assert.equal(count, 1, where)
    }
  }
})

test('format templates belong to existing rules', () => {
  const codes = new Set(rules.map(({ rule }) => rule.code))
  for (const [code, value] of Object.entries(format)) {
    assert.ok(codes.has(code), `unknown rule ${code}`)
    assert.ok(isText(value), code)
  }
})

/** Whether the last character of an ISSN matches its check digit. */
const isValidIssn = (issn) => {
  if (!/^\d{4}-\d{3}[\dX]$/.test(issn)) return false
  const digits = [...issn.replace('-', '')].map((c) => (c === 'X' ? 10 : Number(c)))
  return digits.reduce((sum, digit, i) => sum + digit * (8 - i), 0) % 11 === 0
}

test('journals have the expected fields and unique ids', () => {
  for (const journal of journals) {
    assert.deepEqual(Object.keys(journal), ['id', 'name', 'sourceURI', 'issn', 'doi'], journal.id)
    assert.match(journal.id, /^[A-Z]+$/)
    assert.ok(isText(journal.name), journal.id)
    assert.match(journal.sourceURI, /^https?:\/\//, journal.id)
    assert.ok(isValidIssn(journal.issn), `${journal.id}: ISSN ${journal.issn}`)
    if (journal.doi !== null) {
      assert.match(journal.doi, /^(https:\/\/doi\.org\/)?10\.\d{4,}(\/\S+)?$/, journal.id)
    }
  }
  for (const key of ['id', 'issn']) {
    assert.equal(new Set(journals.map((journal) => journal[key])).size, journals.length, key)
  }
})
