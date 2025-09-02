"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilesController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const jwt_guard_1 = require("../auth/jwt.guard");
const storage_factory_1 = require("../../storage/storage.factory");
const multer_1 = __importDefault(require("multer"));
const swagger_1 = require("@nestjs/swagger");
const swagger_2 = require("@nestjs/swagger");
const storage = (0, storage_factory_1.createStorage)();
const maxSize = Number(process.env.MAX_UPLOAD_SIZE || 10 * 1024 * 1024);
let FilesController = class FilesController {
    async upload(file) {
        const res = await storage.upload({ buffer: file.buffer, filename: file.originalname, contentType: file.mimetype });
        // 兼容前端 upload.ts 期望的字段：{ url, filename, size, type }
        // 若使用 S3/R2，则 url 为你提供的公开域名直链（例如 https://pic.waverlywang.top/<key>）
        return { filename: res.name, url: res.url, size: res.size, type: res.type, name: res.name, path: res.path };
    }
};
exports.FilesController = FilesController;
__decorate([
    (0, common_1.Post)('v1/file/upload'),
    (0, swagger_1.ApiOperation)({ summary: '上传文件（本地/对象存储）' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_2.ApiBody)({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: multer_1.default.memoryStorage(),
        limits: { fileSize: maxSize },
    })),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FilesController.prototype, "upload", null);
exports.FilesController = FilesController = __decorate([
    (0, swagger_1.ApiTags)('Files'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)(),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard)
], FilesController);
//# sourceMappingURL=files.controller.js.map