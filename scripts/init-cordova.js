import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const cordovaDir = path.join(root, 'cordova');

const appId = pkg.build.appId;
const version = pkg.version;
const displayName = pkg.cordova.displayName;

const configXml = `<?xml version='1.0' encoding='utf-8'?>
<widget id="${appId}" version="${version}" xmlns="http://www.w3.org/ns/widgets" xmlns:cdv="http://cordova.apache.org/ns/1.0">
    <name>${displayName}</name>
    <description>
        A React application built with Cordova.
    </description>

    <content src="index.html" />
    <allow-intent href="http://*/*" />
    <allow-intent href="https://*/*" />
</widget>
`;

const cordovaPackage = {
    name: appId,
    displayName: displayName,
    version: version,
    description: pkg.description,
    main: 'index.js',
    author: pkg.author.name,
    cordova: {
        platforms: pkg.cordova.platforms
    }
};

fs.writeFileSync(path.join(cordovaDir, 'config.xml'), configXml);
fs.writeFileSync(
    path.join(cordovaDir, 'package.json'),
    JSON.stringify(cordovaPackage, null, 2) + '\n'
);
