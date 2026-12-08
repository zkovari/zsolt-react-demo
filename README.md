# Overview

This is a React demo application, using tools such as Vite, Electron (electron-builder), vite-plugin-electron, Cordova, MUI, Netlify, Bitrise, GitHub Actions, and Firebase (Authentication, Firestore, firebase-tools).

Core principles:
* The same React project is packaged for desktop using Electron and for iOS using Cordova.
  * Netlify handles web deployment for production, staging, and development environments, including automatic deploy previews for pull requests
  * Bitrise builds the iOS installer (`.ipa`), while GitHub Actions builds the Electron distributions for macOS (`.dmg` for Apple Silicon and Intel), Windows (`.msi`), and Ubuntu (`.deb`).
* All distributions (macOS, Windows, Ubuntu, iOS) are built in CI and stored as release assets in the same staging draft GitHub Release. When deployed, the draft Release is published.
* macOS distributions (`.dmg`) are signed and notarized on GitHub Actions. iOS installers (`.ipa`) are built and signed with a distribution certificate on Bitrise.
* All CI configurations are stored in the repository (Netlify, Bitrise, and, of course, GitHub)
* Firebase backend configuration is stored in the repository and deployed to 3 different environments: `dev`, `staging`, and `prod`.
* Staging deployments and releases are triggered manually through GitHub Actions (using `workflow_dispatch`; see below)
* For git commits, [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) are used
* The repository follows a simplified gitflow with `develop` as the default branch (instead of `main`), `staging` used to prepare release candidates, and `main` representing production.
* The react project follows a [feature-based folder structure](https://dev.to/pramod_boda/recommended-folder-structure-for-react-2025-48mc).
* The application provides a basic editor with CRUD operations, uses Firebase Authentication for user authentication, and stores data in Firestore, authorized by Firestore access rules.
* Application and Node.js versions are always extracted from `package.json` or `.nvmrc` to guarantee consistency across the different build environments. The app version is then used for GitHub Releases and tags, following the `v{version}` format.
* Although the CI configuration and pipelines do not reflect a fully operational project, as unit tests, linting, and integration tests are missing, I added an iOS emulator workflow using one E2E Maestro test on Bitrise.

# Environments

| Environment  | Web App | Build |
| ------------- | ------------- | ------------- | 
| Production  | [zsoltify.com](https://zsoltify.com/) |[![Netlify Status](https://api.netlify.com/api/v1/badges/6aed9661-5945-4d3c-aedd-004fd449e7e1/deploy-status?branch=main)](https://app.netlify.com/projects/zsolt-react-demo/deploys?filter=main)|
| Staging |  [staging--zsolt-react-demo.netlify.app](https://staging--zsolt-react-demo.netlify.app/) | [![Netlify Status](https://api.netlify.com/api/v1/badges/6aed9661-5945-4d3c-aedd-004fd449e7e1/deploy-status?branch=staging)](https://app.netlify.com/projects/zsolt-react-demo/deploys?filter=staging) |
| Development | [develop--zsolt-react-demo.netlify.app](https://develop--zsolt-react-demo.netlify.app/)  | [![Netlify Status](https://api.netlify.com/api/v1/badges/6aed9661-5945-4d3c-aedd-004fd449e7e1/deploy-status?branch=develop)](https://app.netlify.com/projects/zsolt-react-demo/deploys?filter=develop) |

# How to release the app

First, deploy to the staging environment. Under Actions, select **Deploy to staging env**, and click `Run workflow`. This will:
* Fast-forward merge `develop` into `staging`
* Create a draft GitHub Release
* Build the distributions and upload them as release assets (including the iOS `.ipa` built by Bitrise)

To deploy to production, select the **Deploy to production env** workflow under Actions, and click `Run workflow`. This will:
* Fast-forward merge `staging` into `main`
* Trigger a web deployment on Netlify
* Publish the draft release
* (In production, this would be the step to upload the assets to their corresponding stores and to your AWS/Firebase storage)

# Firebase backend

There are three different projects available on Firebase, representing separate environments: `dev`, `staging`, and `prod`.

All environments are configured in the [.firebaserc](.firebaserc) and [firebase.json](firebase.json) files.

To list all the available environments, run `npx firebase use`:

```
* default (zsoltdemodev)
* dev (zsoltdemodev)
  staging (zsoltdemostaging)
  prod (zsoltdemoprod)
```

The command shows which environment is active at the moment (in this case, `dev` which is also the `default`). An active environment means that the firebase cli will deploy to that corresponding project.

To list all available projects in Firebase, and see which one is active at the moment, run `npx firebase projects:list`.

## How to deploy Firebase

To deploy new firestore rules, database rules, indexes, functions, etc., first we have to switch to the right environment through `npx firebase use <ENV>`, then run `npx run deploy`, as the table suggests:

| Environment | Commands |
|---|---|
| **Dev** | `npx firebase use dev`<br>`npx firebase deploy` |
| **Staging** | `npx firebase use staging`<br>`npx firebase deploy` |
| **Production** | `npx firebase use prod`<br>`npx firebase deploy` |
