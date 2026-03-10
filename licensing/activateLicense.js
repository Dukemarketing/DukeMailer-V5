const sysInfo = require('systeminformation');
const readline = require('readline');
const fs = require('node:fs/promises');
const path = require('path');
const {axiosClient} = require('../axios');
const pathHelper = require('../pathHelper');

exports.getSystemInfo = async function () {
    const cpuSpecs = await sysInfo.cpu();
    const {brand: cpuBrand, cores: cpuCoreCount, model: cpuModel} = cpuSpecs;
    const system = await sysInfo.system();
    const {manufacturer: pcManufacturer, model: pcModel, version: pcVersion} = system;
    const mobo = await sysInfo.baseboard();
    const {manufacturer: mbManufacturer, model: mbModel, version: mbVersion} = mobo;
    const sysIds = await sysInfo.uuid();
    const {hardware, ...ids} = sysIds;
    const osInfo = await sysInfo.osInfo();
    const {platform, distro, release, arch} = osInfo;

    const nonEmpties = {};

    const allFields = {
        cpuBrand,
        cpuCoreCount,
        cpuModel,
        pcManufacturer,
        pcModel,
        pcVersion,
        mbManufacturer,
        mbModel,
        mbVersion,
        uuids: ids,
        platform,
        distro,
        release,
        arch,
    };

    Object.keys(allFields).forEach((field) => {
        if(allFields[field]) {
            nonEmpties[field] = allFields[field];
        }
    });

    return nonEmpties;
}

exports.activateLicense = async function(hwConfig) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    return new Promise((resolve, reject) => {
        rl.question(' Please input your license key here: \n', async (licenseKey) => {
            rl.close();
            try {
                const response = await axiosClient.patch('/license', {licenseKey, hardwareInfo: hwConfig}, {
                    headers: {
                        Accept: 'application/json'
                    }
                });
                const licenseToken = response.data.token;
                // Use pathHelper to write license to external directory (next to exe)
                const licensePath = pathHelper.getExternalPath('licensing/license.txt');
                await fs.writeFile(licensePath, licenseToken, 'utf8');
                resolve(licenseToken);
            } catch(err) {
                if(err.response && err.response.data) {
                    console.error(err.response.data.message);
                } else {
                    console.error(err);
                }
                reject(err);
            }
        });
    });
}