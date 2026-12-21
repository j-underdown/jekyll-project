# Deployment

Every push to `main` in this repo builds the site with Jekyll and publishes the
result to [j-underdown/j-underdown.github.io](https://github.com/j-underdown/j-underdown.github.io),
which GitHub Pages serves at https://j-underdown.github.io.
The workflow is `.github/workflows/deploy.yml`.

- Push to `main`: build and publish.
- Pull request: build only, so a broken build shows up before merging.
- Manual: Actions tab, "Build and deploy site", "Run workflow".

You no longer need to build locally or copy `_site` into the other repo.

## One-time setup (deploy key)

The workflow pushes to a different repository, so it needs a key with write
access to that repository. A deploy key works for one repository only and does
not expire.

1. Make a key pair on your Mac (Terminal):

   ```sh
   ssh-keygen -t ed25519 -C "jekyll-project deploy" -N "" -f ~/Desktop/site_deploy_key
   ```

   This makes `site_deploy_key` (private) and `site_deploy_key.pub` (public) on your Desktop.

2. Add the **public** key to the site repo:
   https://github.com/j-underdown/j-underdown.github.io/settings/keys/new
   - Title: `jekyll-project deploy`
   - Key: contents of `site_deploy_key.pub` (`pbcopy < ~/Desktop/site_deploy_key.pub`)
   - Tick **Allow write access**, then **Add key**.

3. Add the **private** key as a secret in this repo:
   https://github.com/j-underdown/jekyll-project/settings/secrets/actions/new
   - Name: `ACTIONS_DEPLOY_KEY`
   - Secret: contents of `site_deploy_key` (`pbcopy < ~/Desktop/site_deploy_key`), including the BEGIN/END lines.

4. Delete both key files from your Desktop. GitHub now holds the only copies you need.

5. Check https://github.com/j-underdown/j-underdown.github.io/settings/pages
   says **Deploy from a branch**, branch `main`, folder `/ (root)`.

## Notes

- Builds use Ruby 3.2 because Jekyll 4.2.0 crashes on Ruby 3.3 and newer.
- Each deploy replaces the contents of the site repo's `main` branch with the
  fresh build (history is kept). Don't edit files in that repo by hand; change
  this repo instead.
- The workflow adds a `.nojekyll` file so GitHub Pages serves the built files
  as they are instead of running Jekyll a second time.
- No `CNAME` file is published, so the site stays at j-underdown.github.io.
  `url` in `_config.yml` still says www.julianunderdown.com (used in the sitemap).
