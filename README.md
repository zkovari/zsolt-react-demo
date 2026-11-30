# Environments

| Environment  | App | Build |
| ------------- | ------------- | ------------- | 
| Production  | [zsolt-react-demo.netlify.app](https://zsolt-react-demo.netlify.app/) |[![Netlify Status](https://api.netlify.com/api/v1/badges/6aed9661-5945-4d3c-aedd-004fd449e7e1/deploy-status?branch=main)](https://app.netlify.com/projects/zsolt-react-demo/deploys?filter=main)|
| Staging |  [staging--zsolt-react-demo.netlify.app](https://staging--zsolt-react-demo.netlify.app/) | [![Netlify Status](https://api.netlify.com/api/v1/badges/6aed9661-5945-4d3c-aedd-004fd449e7e1/deploy-status?branch=staging)](https://app.netlify.com/projects/zsolt-react-demo/deploys?filter=staging) |
| Development | [develop--zsolt-react-demo.netlify.app](https://develop--zsolt-react-demo.netlify.app/)  | [![Netlify Status](https://api.netlify.com/api/v1/badges/6aed9661-5945-4d3c-aedd-004fd449e7e1/deploy-status?branch=develop)](https://app.netlify.com/projects/zsolt-react-demo/deploys?filter=develop) |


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

## How to deploy

To deploy new firestore rules, database rules, indexes, functions, etc., first we have to switch to the right environment through `npx firebase use <ENV>`, then run `npx run deploy`.

#### Deploy to **dev**

```
npx firebase use dev
npx firebase deploy
```

#### Deploy to **staging**

```
npx firebase use staging
npx firebase deploy
```

#### Deploy to **production**

```
npx firebase use prod
npx firebase deploy
```