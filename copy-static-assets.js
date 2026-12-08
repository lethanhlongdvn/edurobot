import fs from 'fs';
import path from 'path';

function copyDir(src, dest) {
    fs.mkdirSync(dest, { recursive: true });
    let entries = fs.readdirSync(src, { withFileTypes: true });

    for (let entry of entries) {
        let srcPath = path.join(src, entry.name);
        let destPath = path.join(dest, entry.name);

        // Skip node_modules, .git, and dist
        if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist' || entry.name === 'edurobot-main') {
            continue;
        }

        if (entry.isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            // Skip sensitive/source spreadsheets and backup files from dist
            if (/\.(xlsx|xls)$/i.test(entry.name) || /_backup\.json$/i.test(entry.name) || entry.name === 'students_import.json') {
                continue;
            }
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

console.log('--- Post-Build Static Copy Script ---');

// Folders to copy to dist
const foldersToCopy = ['assets', 'games', 'js', 'pages', 'css', 'data'];

foldersToCopy.forEach(folder => {
    if (fs.existsSync(folder)) {
        console.log(`Copying "${folder}" folder to "dist/${folder}"...`);
        copyDir(folder, path.join('dist', folder));
    } else {
        console.warn(`Warning: Directory "${folder}" does not exist, skipping.`);
    }
});

// Copy js/data into dist/data to prevent runtime 404 errors for dynamic imports in compiled code
if (fs.existsSync('js/data')) {
    console.log('Copying "js/data" to "dist/data" for runtime path resolution...');
    copyDir('js/data', path.join('dist', 'data'));
}

// Also copy students_data.json and other root JSON if needed
const filesToCopy = [
    'ontaphocky1.html',
    'ontap-toan.html',
    'ontap-tiengviet.html',
    'ontap-khoahoc.html',
    'ontap-lichsu-diali.html',
    'ontap-congnghe.html',
    'ontap-tienganh.html',
    'ontaptoanhk1.html',
    'students_data.json',
    'manifest.json',
    'favicon.svg',
    'CNAME',
    'robots.txt',
    '.nojekyll'
];
filesToCopy.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`Copying "${file}" to "dist/${file}"...`);
        fs.copyFileSync(file, path.join('dist', file));
    }
});

console.log('Post-build static assets copy complete!');
