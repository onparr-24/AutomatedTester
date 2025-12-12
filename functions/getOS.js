import os from 'os'

const getOS = async () => {
    const platform = os.platform();

    switch(platform) {
        case 'win32':
            return 'Windows';
        case 'darwin':
            return 'Mac OS';
        case 'linux':
            return 'Linux'
        default:
            return platform;
    }
}

export default getOS