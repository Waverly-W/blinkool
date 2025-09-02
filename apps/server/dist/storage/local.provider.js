"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalStorageProvider = void 0;
const path_1 = require("path");
const promises_1 = require("fs/promises");
class LocalStorageProvider {
    baseDir;
    publicBaseUrl;
    constructor(baseDir, publicBaseUrl) {
        this.baseDir = baseDir;
        this.publicBaseUrl = publicBaseUrl;
    }
    async upload({ buffer, filename, contentType }) {
        const now = new Date();
        const dir = (0, path_1.join)(this.baseDir, `${now.getFullYear()}`, `${now.getMonth() + 1}`, `${now.getDate()}`);
        await (0, promises_1.mkdir)(dir, { recursive: true });
        const filePath = (0, path_1.join)(dir, filename);
        await (0, promises_1.writeFile)(filePath, buffer);
        const baseAbs = (0, path_1.resolve)(this.baseDir);
        const fileAbs = (0, path_1.resolve)(filePath);
        let rel = '/' + (0, path_1.relative)(baseAbs, fileAbs).replace(/\\/g, '/');
        const url = `${this.publicBaseUrl}/files${rel}`;
        return { name: filename, path: rel, url, size: buffer.length, type: contentType };
    }
    getPublicUrl(pathOrKey) {
        const rel = pathOrKey.startsWith('/') ? pathOrKey : `/${pathOrKey}`;
        return `${this.publicBaseUrl}/files${rel}`;
    }
}
exports.LocalStorageProvider = LocalStorageProvider;
//# sourceMappingURL=local.provider.js.map