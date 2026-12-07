/** Shared demo HTML for gallery / Figma parity (headings, lists, code, table, …). */
export const RICH_TEXT_DEMO_HTML = `
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<p>Paragraph with a <a href="https://tiptap.dev" target="_blank" rel="noopener noreferrer">green link</a> and <code>inline code</code>.</p>
<ul data-type="taskList">
  <li data-type="taskItem" data-checked="true"><label><input type="checkbox" checked disabled><span></span></label><div><p>Done task</p></div></li>
  <li data-type="taskItem" data-checked="false"><label><input type="checkbox" disabled><span></span></label><div><p>Open task</p></div></li>
</ul>
<ul>
  <li>Bullet one</li>
  <li>Bullet two</li>
</ul>
<ol>
  <li>First</li>
  <li>Second</li>
</ol>
<blockquote><p>A short blockquote for emphasis.</p></blockquote>
<pre><code class="language-typescript">export function greet(name: string) {
  return \`Hello, \${name}\`;
}
</code></pre>
<table>
  <thead>
    <tr><th>Name</th><th>Role</th></tr>
  </thead>
  <tbody>
    <tr><td>Ada</td><td>Engineer</td></tr>
    <tr><td>Grace</td><td>Architect</td></tr>
  </tbody>
</table>
<p><img src="https://placehold.co/640x240/e8eef5/1f2937?text=Article+image" alt="Sample article image" /></p>
<p>Closing paragraph with <s>struck</s> text.</p>
`.trim();

export const RICH_TEXT_DEMO_MARKDOWN = `# Heading 1

## Heading 2

Paragraph with a [green link](https://www.npmjs.com/package/react-markdown) and \`inline code\`.

- [x] Done task
- [ ] Open task

- Bullet one
- Bullet two

1. First
2. Second

> A short blockquote for emphasis.

\`\`\`typescript
export function greet(name: string) {
  return \`Hello, \${name}\`;
}
\`\`\`

| Name  | Role      |
| ----- | --------- |
| Ada   | Engineer  |
| Grace | Architect |

![Sample article image](https://placehold.co/640x240/e8eef5/1f2937?text=Article+image)

Closing paragraph with ~~struck~~ text.
`;
