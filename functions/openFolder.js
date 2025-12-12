import { exec } from 'child_process';
import getOS from './getOS.js';

const openFolder = async () => {
    const getCommand = async (OS) => {
        switch(OS) {
            case 'Windows':
                return 'start';
            case 'Mac OS':
                return 'open';
            case 'Linux':
                return 'xdg-open'
            default:
                return false;
        }
    }

    const OS = await getOS()
    const command = await getCommand(OS);
    console.log(command);

}

openFolder();