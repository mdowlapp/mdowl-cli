# mdowl

CLI for the mdowl markdown notes app.

```bash
npx @mdowlapp/mdowl find
```

`find` is a placeholder. It prints `Searching notes...`.

## Local setup

Requires Node.js 18 or newer.

```bash
cd mdowl-cli
npm install
```

`npm install` runs `prepare`, which compiles `src/cli.ts` to `dist/cli.js`. The `bin` field in `package.json` points at that file, and the compiled file starts with a Node shebang, so npm can run it.

Link the command onto your PATH:

```bash
npm link
mdowl find
```

`npm link` also runs `prepare`, so a fresh link rebuilds `dist/`. Remove the link later with `npm unlink -g @mdowlapp/mdowl`.

`npx @mdowlapp/mdowl` resolves the package from the npm registry. To exercise the packed bin the way `npx` will, without publishing:

```bash
npm pack
npm exec --package=./mdowlapp-mdowl-0.0.1.tgz -- mdowl find
```

After a global install the command is still `mdowl`, because `bin` is independent of the package name:

```bash
npm install -g @mdowlapp/mdowl
mdowl find
```

## Publish to npm

The package name is `@mdowlapp/mdowl`. npm blocks the unscoped name `mdowl` as too similar to `meow` and `growl`. The scope belongs to the `mdowlapp` npm account.

1. Create an npm account at <https://www.npmjs.com/signup> if you do not have one.
2. Log in from this directory:

   ```bash
   npm login
   npm whoami
   ```

3. Confirm the name is still available (`npm view` should 404):

   ```bash
   npm view @mdowlapp/mdowl
   ```

4. Publish. `prepublish` lifecycle runs `prepare`, which builds `dist/` before the tarball is uploaded. `files` includes only `dist`, so `src/` stays out of the package.

   ```bash
   npm publish --access public
   ```

5. In another directory, run:

   ```bash
   npx @mdowlapp/mdowl find
   ```

   Expected output: `Searching notes...`.

Scoped packages are private unless you pass `--access public`. Publishing is permanent for the version: `0.0.1` cannot be published again. Later releases need a higher version in `package.json`.

To pull a version off the registry within 72 hours (the name stays reserved):

```bash
npm unpublish @mdowlapp/mdowl@0.0.1
```
