import { deleteAsync } from 'del'

export const cleanDev = () => {
    return deleteAsync(app.paths.cleanDev)
}

export const cleanBuild = () => {
    return deleteAsync(app.paths.cleanBuild)
}