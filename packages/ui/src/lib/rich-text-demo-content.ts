/** Shared demo HTML for gallery / Figma parity (Minimal markdown-view style). */
export const RICH_TEXT_DEMO_HTML = `
<h1>h1</h1>
<h2>h2</h2>
<p><strong>Paragraph</strong> Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups</p>
<p>
  <a href="https://www.google.com/">Link (https://www.google.com/)</a>
</p>
<h6>List</h6>
<ul class="ui-prose-task-list contains-task-list">
  <li class="ui-prose-task-item task-list-item">
    <input class="ui-prose-checkbox" type="checkbox" disabled checked> Write the press release
  </li>
  <li class="ui-prose-task-item task-list-item">
    <input class="ui-prose-checkbox" type="checkbox" disabled> Update the website
  </li>
  <li class="ui-prose-task-item task-list-item">
    <input class="ui-prose-checkbox" type="checkbox" disabled> Contact the media
  </li>
</ul>
<hr/>
<h6>A table:</h6>
<table>
  <thead>
    <tr>
      <th style="text-align: left;">Syntax</th>
      <th style="text-align: center;">Description</th>
      <th style="text-align: right;">Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: left;">Header</td>
      <td style="text-align: center;">Title</td>
      <td style="text-align: right;">Here's this</td>
    </tr>
    <tr>
      <td style="text-align: left;">Paragraph</td>
      <td style="text-align: center;">Text</td>
      <td style="text-align: right;">And more</td>
    </tr>
  </tbody>
</table>
<pre><code class="language-javascript">for (var i=1; i &lt;= 20; i++) {
  if (i % 15 == 0)
    return "FizzBuzz"
  else if (i % 3 == 0)
    return "Fizz"
  else if (i % 5 == 0)
    return "Buzz"
  else
    return i
}</code></pre>
<p><code>Code inline</code></p>
<figure class="ui-prose-embed">
  <img class="ui-prose-embed__media" alt="Product preview" src="https://placehold.co/640x360/0f172a/c4b5fd?text=Brand+embed" />
  <figcaption>Brand embed · framed media with accent tab</figcaption>
</figure>
<blockquote><p>A block quote with <s>strikethrough</s> and a URL: <a href="https://reactjs.org">https://reactjs.org</a>.</p></blockquote>
`.trim();

/** Markdown sample — includes a deliberate `&#x3C;=` entity that must decode in preview. */
export const RICH_TEXT_DEMO_MARKDOWN = `# h1

## h2

**Paragraph** Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.

[Link (https://www.google.com/)](https://www.google.com/)

###### List
- [x] Write the press release
- [ ] Update the website
- [ ] Contact the media

---

###### A table:

| Syntax        | Description     | Notes         |
| :---          | :----:          | ---:          |
| Header        | Title           | Here's this   |
| Paragraph     | Text            | And more      |

\`\`\`javascript
for (var i=1; i &#x3C;= 20; i++) {
  if (i % 15 == 0)
    return "FizzBuzz"
  else if (i % 3 == 0)
    return "Fizz"
  else if (i % 5 == 0)
    return "Buzz"
  else
    return i
}
\`\`\`

\`Code inline\`

<figure class="ui-prose-embed">
  <img class="ui-prose-embed__media" alt="Product preview" src="https://placehold.co/640x360/0f172a/c4b5fd?text=Brand+embed" />
  <figcaption>Brand embed · framed media with accent tab</figcaption>
</figure>

> A block quote with ~~strikethrough~~ and a URL: [https://reactjs.org](https://reactjs.org).
`;

/** Compact TipTap workspace seed (Heading 4 + teal link + code + task list + table). */
export const RICH_TEXT_EDITOR_DEMO_HTML = `
<h4>This is Heading 4</h4>
<p>
  Lorem Ipsum is simply <em>dummy text</em> of the
  <a href="https://en.wikipedia.org/wiki/Printing">printing</a> and
  <a href="https://en.wikipedia.org/wiki/Typesetting">industry's</a> <s>typesetting</s> industry. Lorem Ipsum has been the
  <strong>UNKNOWN</strong> industry's standard dummy text ever since the 1500s.
</p>
<p><code>This is code</code></p>
<pre><code class="language-javascript">for (var i=1; i &lt;= 20; i++) {
  if (i % 15 == 0) {
    alert("FizzBuzz");
  } else if (i % 3 == 0) {
    alert("Fizz");
  } else if (i % 5 == 0) {
    alert("Buzz");
  } else {
    alert(i);
  }
}</code></pre>
<h6>List</h6>
<ul data-type="taskList">
  <li data-checked="true" data-type="taskItem">
    <label><input type="checkbox" checked="checked"><span></span></label>
    <div><p>Write the press release</p></div>
  </li>
  <li data-checked="false" data-type="taskItem">
    <label><input type="checkbox"><span></span></label>
    <div><p>Update the website</p></div>
  </li>
  <li data-checked="false" data-type="taskItem">
    <label><input type="checkbox"><span></span></label>
    <div><p>Contact the media</p></div>
  </li>
</ul>
<h6>A table:</h6>
<table>
  <tbody>
    <tr>
      <th><p>Syntax</p></th>
      <th><p>Description</p></th>
      <th><p>Notes</p></th>
    </tr>
    <tr>
      <td><p>Header</p></td>
      <td><p>Title</p></td>
      <td><p>Here's this</p></td>
    </tr>
    <tr>
      <td><p>Paragraph</p></td>
      <td><p>Text</p></td>
      <td><p>And more</p></td>
    </tr>
  </tbody>
</table>
`.trim();
