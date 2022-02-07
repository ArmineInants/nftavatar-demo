// @ts-ignore
const os = require('os');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const unzip = require('unzipper');

const api_token = 'f08200bba572666c029d9d797543eb958c7c7dc8'
const id = '6622875061f9281321e912.43895918'
const type = 'json'

const translationsFolderPath = 'src/constants/translationSource';
const translationsInterfaceFolderPath = 'src/interfaces/translation';


function getTab(count) {
    let output = '';
    for (let i = 0; i < count; i++) {
        output += '\t';
    }
    return output;
}


function removeSingleQuotes(str) {
    return str.replace(/'/g, '\\\'');
}

function formatKeyParams(key) {
    let output = `(`;
    const regex = /\{\d+\}/gm;
    const result = key.match(regex);
    if (result !== null) {
        const length = result.length;
        for (let i = 0; i < length; i ++) {
            output += `param${i + 1}: React.ReactNode, `;
        }
        output = output.substr(0, output.length - 2);
    }
    output += `) => React.ReactNode`;
    return output;
}

const deleteFolderRecursive = function(path) {
    if( fs.existsSync(path) ) {
        fs.readdirSync(path).forEach(function(file){
            const curPath = path + "/" + file;
            if(fs.lstatSync(curPath).isDirectory()) {
                deleteFolderRecursive(curPath);
            } else {
                fs.unlinkSync(curPath);
            }
        });
        fs.rmdirSync(path);
    }
};

axios({
    method: 'POST',
    url: `https://api.lokalise.com/api2/projects/${id}/files/download`,
    headers:{
        'X-Api-Token': api_token,
    },
    responseType: 'json',
    data: {
        "format": "json",
        "original_filenames": false,
        "json_unescaped_slashes": true,
        "bundle_structure": "%LANG_ISO%.%FORMAT%",
        "export_empty_as": "base",
        "replace_breaks": false,
    }
}).then(function (response) {
    //console.log(error, response, body)
    if (!response) {
        return console.log('ERROR: No response');
    }
    const resp = response.data;
    if(response.status === 'error') {
        console.log('ERROR: ', resp.message);
    } else {
        deleteFolderRecursive(path.resolve(__dirname, translationsFolderPath));

        const filePath = `WEB-locale.zip`;
        const file = fs.createWriteStream(path.resolve(__dirname, filePath));
        const responseFile = resp.bundle_url;
        const lib = responseFile.startsWith('https') ? require('https') : require('http');
        lib.get(responseFile, function (response) {
            response.pipe(file).on('finish', () => {
                fs.createReadStream(path.resolve(__dirname, filePath))
                    .pipe(unzip.Extract({path: path.resolve(__dirname, translationsFolderPath)}))
                    .on('close', function () {
                        console.info('Translations downloaded');
                        fs.unlink(path.resolve(__dirname, filePath), () => {
                            fs.readFile(path.resolve(__dirname, translationsFolderPath + '/en.json'), "utf8", function(error, data) {
                                if (error) {
                                    console.log(error)
                                    console.error('Create translation interface error!');
                                } else {
                                    const formattedData = JSON.parse(data);
                                    let interfaceData = `import React from \'react\';${os.EOL}${os.EOL}export type ITranslationData = `;
                                    const rec = (param, level) => {
                                        if (Array.isArray(param)) {
                                            let outputString = `[${os.EOL}`;
                                            param.forEach((item) => {
                                                outputString += `${getTab(level + 1)}${rec(item, level + 1)},${os.EOL}`;
                                            });
                                            outputString += `${getTab(level)}];${os.EOL}`;
                                            return outputString;
                                        }
                                        else if (typeof param === 'object') {
                                            let outputString = `{${os.EOL}`;
                                            Object.keys(param).forEach((key) => {
                                                const value = rec(param[key], level + 1);
                                                outputString += `${getTab(level + 1)}['${removeSingleQuotes(key)}']: ${value}${typeof param[key] === 'string' ? `;${os.EOL}` : ''}`;
                                            });
                                            outputString += `${getTab(level)}};${os.EOL}`;
                                            return outputString;
                                        } else if (typeof param === 'string') {
                                            return formatKeyParams(param);
                                        } else {
                                            return '';
                                        }
                                    };
                                    interfaceData += rec(formattedData, 0);

                                    fs.writeFile(path.resolve(translationsInterfaceFolderPath+'/interfaceTranslationData.ts'), interfaceData, function(error) {
                                        if (error) {
                                            console.error(error)
                                            console.info('Create translation interface error!');
                                        }
                                    })
                                }
                            });
                        });
                    });
            });
        });
    }
})
.catch(err => {
    console.log(err.response)
    //console.error(err);
});
