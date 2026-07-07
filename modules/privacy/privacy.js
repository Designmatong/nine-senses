/**
 * 九感 - 隐私保护模块
 * 确保用户数据在本地处理，不上传到云端
 */

const Privacy = {
    /**
     * 检查是否支持本地存储
     * @returns {boolean} 是否支持本地存储
     */
    isLocalStorageSupported() {
        try {
            const testKey = 'test_localStorage';
            localStorage.setItem(testKey, testKey);
            localStorage.removeItem(testKey);
            return true;
        } catch (error) {
            console.warn('localStorage not supported:', error);
            return false;
        }
    },

    /**
     * 检查是否支持IndexedDB
     * @returns {boolean} 是否支持IndexedDB
     */
    isIndexedDBSupported() {
        return 'indexedDB' in window;
    },

    /**
     * 检查是否支持Web Crypto API
     * @returns {boolean} 是否支持Web Crypto API
     */
    isWebCryptoSupported() {
        return 'crypto' in window && 'subtle' in window.crypto;
    },

    /**
     * 获取浏览器隐私支持状态
     * @returns {Object} 隐私支持状态
     */
    getPrivacySupportStatus() {
        return {
            localStorage: this.isLocalStorageSupported(),
            indexedDB: this.isIndexedDBSupported(),
            webCrypto: this.isWebCryptoSupported(),
            serviceWorker: 'serviceWorker' in navigator
        };
    },

    /**
     * 加密敏感数据
     * @param {string} data - 要加密的数据
     * @param {string} key - 加密密钥
     * @returns {Promise<string>} 加密后的数据
     */
    async encryptData(data, key) {
        if (!this.isWebCryptoSupported()) {
            console.warn('Web Crypto API not supported, using base64 encoding');
            return btoa(unescape(encodeURIComponent(data)));
        }

        try {
            // 生成密钥
            const encoder = new TextEncoder();
            const keyData = encoder.encode(key);
            const cryptoKey = await crypto.subtle.importKey(
                'raw',
                keyData,
                { name: 'PBKDF2' },
                false,
                ['deriveBits', 'deriveKey']
            );

            // 生成盐值
            const salt = crypto.getRandomValues(new Uint8Array(16));

            // 派生加密密钥
            const derivedKey = await crypto.subtle.deriveKey(
                {
                    name: 'PBKDF2',
                    salt: salt,
                    iterations: 100000,
                    hash: 'SHA-256'
                },
                cryptoKey,
                { name: 'AES-GCM', length: 256 },
                false,
                ['encrypt']
            );

            // 加密数据
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const dataBuffer = encoder.encode(data);

            const encryptedBuffer = await crypto.subtle.encrypt(
                { name: 'AES-GCM', iv: iv },
                derivedKey,
                dataBuffer
            );

            // 组合盐值、IV和加密数据
            const result = new Uint8Array(salt.length + iv.length + encryptedBuffer.byteLength);
            result.set(salt, 0);
            result.set(iv, salt.length);
            result.set(new Uint8Array(encryptedBuffer), salt.length + iv.length);

            // 转换为Base64
            return btoa(String.fromCharCode(...result));
        } catch (error) {
            console.error('Encryption error:', error);
            return btoa(unescape(encodeURIComponent(data)));
        }
    },

    /**
     * 解密数据
     * @param {string} encryptedData - 加密的数据
     * @param {string} key - 解密密钥
     * @returns {Promise<string>} 解密后的数据
     */
    async decryptData(encryptedData, key) {
        if (!this.isWebCryptoSupported()) {
            console.warn('Web Crypto API not supported, using base64 decoding');
            return decodeURIComponent(escape(atob(encryptedData)));
        }

        try {
            // 解码Base64
            const data = Uint8Array.from(atob(encryptedData), c => c.charCodeAt(0));

            // 提取盐值、IV和加密数据
            const salt = data.slice(0, 16);
            const iv = data.slice(16, 28);
            const encryptedBuffer = data.slice(28);

            // 生成密钥
            const encoder = new TextEncoder();
            const keyData = encoder.encode(key);
            const cryptoKey = await crypto.subtle.importKey(
                'raw',
                keyData,
                { name: 'PBKDF2' },
                false,
                ['deriveBits', 'deriveKey']
            );

            // 派生解密密钥
            const derivedKey = await crypto.subtle.deriveKey(
                {
                    name: 'PBKDF2',
                    salt: salt,
                    iterations: 100000,
                    hash: 'SHA-256'
                },
                cryptoKey,
                { name: 'AES-GCM', length: 256 },
                false,
                ['decrypt']
            );

            // 解密数据
            const decryptedBuffer = await crypto.subtle.decrypt(
                { name: 'AES-GCM', iv: iv },
                derivedKey,
                encryptedBuffer
            );

            // 转换为字符串
            const decoder = new TextDecoder();
            return decoder.decode(decryptedBuffer);
        } catch (error) {
            console.error('Decryption error:', error);
            return decodeURIComponent(escape(atob(encryptedData)));
        }
    },

    /**
     * 生成随机密钥
     * @returns {string} 随机密钥
     */
    generateRandomKey() {
        const array = new Uint8Array(32);
        crypto.getRandomValues(array);
        return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
    },

    /**
     * 清理浏览器数据
     */
    async clearBrowserData() {
        try {
            // 清理localStorage
            if (this.isLocalStorageSupported()) {
                Object.keys(localStorage)
                    .filter(key => key.startsWith('nine_senses_'))
                    .forEach(key => localStorage.removeItem(key));
            }

            // 清理IndexedDB
            if (this.isIndexedDBSupported()) {
                const databases = await indexedDB.databases();
                for (const db of databases) {
                    if (db.name && db.name.startsWith('nine_senses_')) {
                        indexedDB.deleteDatabase(db.name);
                    }
                }
            }

            console.log('Browser data cleared successfully');
            return true;
        } catch (error) {
            console.error('Clear browser data error:', error);
            return false;
        }
    },

    /**
     * 检查数据是否已加密
     * @param {string} data - 要检查的数据
     * @returns {boolean} 是否已加密
     */
    isDataEncrypted(data) {
        try {
            // 尝试解码Base64
            const decoded = atob(data);
            // 检查是否包含非ASCII字符（加密数据的特征）
            return /[^\x00-\x7F]/.test(decoded);
        } catch (error) {
            return false;
        }
    },

    /**
     * 获取隐私设置
     * @returns {Object} 隐私设置
     */
    getPrivacySettings() {
        return {
            encryptData: true,
            clearOnExit: false,
            anonymousMode: false,
            dataRetentionDays: 30
        };
    },

    /**
     * 保存隐私设置
     * @param {Object} settings - 隐私设置
     */
    savePrivacySettings(settings) {
        Storage.set('privacySettings', settings);
    },

    /**
     * 检查是否应该清除旧数据
     */
    checkAndClearOldData() {
        const settings = this.getPrivacySettings();
        if (!settings.clearOnExit) {
            return;
        }

        const history = Storage.getHistory();
        const retentionDays = settings.dataRetentionDays;
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - retentionDays);

        const filteredHistory = history.filter(record => {
            const recordDate = new Date(record.timestamp);
            return recordDate > cutoffDate;
        });

        if (filteredHistory.length !== history.length) {
            Storage.set('history', filteredHistory);
            console.log(`Cleared ${history.length - filteredHistory.length} old records`);
        }
    },

    /**
     * 导出用户数据
     * @returns {Object} 用户数据
     */
    exportUserData() {
        return {
            history: Storage.getHistory(),
            settings: Storage.getSettings(),
            privacySettings: this.getPrivacySettings(),
            exportDate: new Date().toISOString()
        };
    },

    /**
     * 导入用户数据
     * @param {Object} data - 要导入的数据
     * @returns {boolean} 是否成功导入
     */
    importUserData(data) {
        try {
            if (data.history) {
                Storage.set('history', data.history);
            }
            if (data.settings) {
                Storage.set('settings', data.settings);
            }
            if (data.privacySettings) {
                this.savePrivacySettings(data.privacySettings);
            }
            return true;
        } catch (error) {
            console.error('Import user data error:', error);
            return false;
        }
    }
};

// 导出隐私模块
window.Privacy = Privacy;
