# julianunderdown.com

Personal website built with Jekyll.

## Local development

Install dependencies:

```sh
bundle install
```

Run the site locally:

```sh
bundle exec jekyll serve
```

Build the production site:

```sh
bundle exec jekyll build
```

## Content structure

- `_posts/`: published blog posts
- `_pages/`: standalone pages such as contact and thank-you
- `_includes/`: reusable template fragments
- `_layouts/`: page layouts
- `_data/`: editable site content and settings
- `_sass/`: Sass partials
- `images/`: site images and social assets
- `js/`: frontend behavior and vendor bundles

## GitHub Pages deployment

This repository is configured to deploy with GitHub Actions using `.github/workflows/pages.yml`.

That matters because the site currently relies on:

- `jekyll-paginate-v2`
- a custom plugin in `_plugins/tags_generator.rb`

Those are not supported by GitHub Pages' default branch-based Jekyll build, so the repository should be published with the GitHub Actions Pages source instead.

To enable deployment:

1. Go to the repository settings on GitHub.
2. Open `Pages`.
3. Set the source to `GitHub Actions`.

Pushes to `main` or `master` will then build and deploy the site.
