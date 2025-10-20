const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const outputFile = process.argv[2] || 'output.txt';

const directoriesToSkip = [
    'properties',
    'node_modules',
    '.angular',
    '.git',
    '.idea',
    '.nx',
    '.vscode',
    'dist',
    'build',
    'out',
    'coverage',
    'user-stories',
    'workflow-testing',
    'test-data',
    'test-app',
    'src',
    'scripts',
    'reports',
    'e2e',
    'functional',
    'infra-ui-images',
    'reports',
    'bundle',
    'components',
    'directives',
    'environments',
    'harbor',
    'modals',
    'pipes',
    'services',
    'utils',
    'assets',
];
const filesToSkip = ['.DS_Store', 'thumbs.db', 'pnpm-lock.yaml', 'output.txt'];

function walk(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    files.forEach((file) => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (filesToSkip.includes(file)) {
            return;
        }
        if (stat.isDirectory()) {
            if (!directoriesToSkip.includes(file)) {
                walk(fullPath, fileList);
            }
        } else {
            fileList.push(fullPath);
        }
    });
    return fileList;
}

function main() {
    const allFiles = walk(rootDir);
    const output = allFiles
        .map((filePath) => {
            const relPath = path.relative(rootDir, filePath);
            const content = fs.readFileSync(filePath, 'utf8');
            return `${relPath}:\n${content}\n`;
        })
        .join('\n');
    fs.writeFileSync(outputFile, output, 'utf8');
    // eslint-disable-next-line no-console
    console.log(`Wrote ${allFiles.length} files to ${outputFile}`);
}

main();
