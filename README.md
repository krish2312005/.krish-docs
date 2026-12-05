# Krish Documentation

The documentation website for the `.krish` structured-document format.

## Run locally

This is a dependency-free static website. It does not require Node.js, a bundler, or a package installation.

From the repository root:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

You can also open `index.html` directly, although a local server is recommended so downloads and browser behavior match a hosted site.

## Repository layout

```text
.
├── index.html
├── styles.css
├── app.js
├── favicon.svg
└── examples/
    ├── hello.krish
    └── system-design.krish
```

- `index.html` contains the documentation and semantic page structure.
- `styles.css` contains the responsive dark documentation theme.
- `app.js` adds search, active-section navigation, mobile navigation, and copy buttons.
- `examples/` contains downloadable source documents used by the guide.

## Hosting

The repository is a static site. To host it with a static-site provider, use the repository root as the project root and publish the root directory. There is no build command or dependency installation step.

For GitHub Pages, configure the repository's Pages publishing source to the branch and root directory you want to publish. For Vercel or another static host, select the repository root as the output directory.

## Documentation accuracy

The syntax reference is based on the implementation in [`.krish_file_extension`](https://github.com/krish2312005/.krish_file_extension): its lexer, parser, renderer, preview server, VS Code extension manifest, and tests. The website intentionally documents current behavior and known limitations rather than assuming Markdown compatibility or features that are not implemented.

Language package version documented: **0.1.0**.
