# Next.js 16.5.1 blog with Pages CMS

Four Markdown stories and local cover images, ready to edit in [Pages CMS](https://app.pagescms.org/). The content and configuration live in your GitHub repository.

## Start a project

1. [Use this template](https://github.com/pagescms/nextjs-blog-template/generate) to create a GitHub repository.
2. Open [Pages CMS](https://app.pagescms.org/), sign in with GitHub and grant the GitHub App access to the new repository.
3. Choose the repository and open **Posts**. Edit **Swimming before sunrise** and save. Check the commit in `content/posts/`.

## Run locally

Use Node.js 24.22.2 or a newer 24.x release and npm. Clone your repository and run these commands from its root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Pull the latest commit after saving in Pages CMS.

## Edit content

- [`.pages.yml`](.pages.yml) defines the editor fields and upload locations.
- [`content/posts/`](content/posts/) contains the posts and their YAML front matter.
- [`public/uploads/`](public/uploads/) stores images. Select a cover in the editor.

The App Router discovers `.md` files with `generateStaticParams`. Each filename becomes a URL under `/posts/`. The server reads YAML and renders Markdown with `react-markdown`. See the guide for separate MDX projects.

## Build and deploy

Run `npm run build` and publish the contents of `out/` at your domain root. Configure your host to build from your publishing branch after each push. Pages CMS commits the files to GitHub. Your host runs the build and deploys the result.

[Next.js setup guide](https://pagescms.org/docs/integrations/nextjs/) · [Pages CMS configuration](https://pagescms.org/docs/configuration/) · [MIT license](LICENSE)
