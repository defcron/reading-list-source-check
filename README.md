# Reading List Source Check

Paste a tab-separated list of article titles and source URLs into a local tool to flag missing or invalid sources and export a shareable Markdown reading list. The module makes no network requests. It checks URL format, not whether a link resolves or supports a claim.

Requires Node.js 22 or later. From this directory, run:

```sh
node --test
node cli.mjs < examples/links.tsv
```

Each nonblank line takes `title<TAB>url`. An optional URL may be omitted. Only HTTP and HTTPS URLs without embedded credentials are accepted. Tracking parameters are preserved so links keep their original meaning.

For a browser app, import `parseReadingList` and `formatReadingList` from `reading-list.mjs`. Pass text from a textarea, render entry titles with `textContent`, and provide the Markdown as a downloadable text file. Use `examples/links.tsv` as the initial demo data.
