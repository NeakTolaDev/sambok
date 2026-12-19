const rootFolder = './'
const themeFolder = './theme'
const themeChildFolder = './theme-child'
const buildFolder = './build'
const themesBuildFolder = './build/themes'

export const paths = {
    base: {
        root: rootFolder,
        themes: themeFolder,
        themeChild: themeChildFolder,
        build: buildFolder,
        themesBuild: themesBuildFolder
    },
    name: 'Sambok',
    slug: 'sambok',
    files: [
        'theme/**',
        '!theme/assets/css/**',
        '!theme/assets/pro/css/**',
        '!theme/backend/assets/*.scss',
        '!theme/assets/js/jquery.ui.totop.js'
    ],
    lite_files: [
        '!theme/pro/**',
        '!theme/assets/pro/**',
        '!theme/backend/panels/pro-*.php'
    ],
    pro_files: ['!readme.txt']
}