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
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotesController = void 0;
const common_1 = require("@nestjs/common");
const notes_service_1 = require("./notes.service");
const jwt_guard_1 = require("../auth/jwt.guard");
const note_list_dto_1 = require("./dto/note-list.dto");
const note_detail_dto_1 = require("./dto/note-detail.dto");
const swagger_1 = require("@nestjs/swagger");
const note_upsert_dto_1 = require("./dto/note-upsert.dto");
let NotesController = class NotesController {
    service;
    constructor(service) {
        this.service = service;
    }
    async list(body, req) {
        return this.service.list(req.user.id, body);
    }
    async detail(body, req) {
        return this.service.detail(req.user.id, body.id);
    }
    async upsert(body, req) {
        return this.service.upsert(req.user.id, body);
    }
    async batchTrash(body, req) {
        return this.service.batchTrash(req.user.id, body.ids);
    }
    async history(query, req) {
        return this.service.history(req.user.id, query);
    }
    async version(query, req) {
        return this.service.version(req.user.id, query);
    }
    async rollback(body, req) {
        return this.service.rollback(req.user.id, body);
    }
};
exports.NotesController = NotesController;
__decorate([
    (0, common_1.Post)('list'),
    (0, swagger_1.ApiOperation)({ summary: '笔记列表' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [note_list_dto_1.NoteListDto, Object]),
    __metadata("design:returntype", Promise)
], NotesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('detail'),
    (0, swagger_1.ApiOperation)({ summary: '笔记详情' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [note_detail_dto_1.NoteDetailDto, Object]),
    __metadata("design:returntype", Promise)
], NotesController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)('upsert'),
    (0, swagger_1.ApiOperation)({ summary: '创建/更新笔记（content 原样存储）' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [note_upsert_dto_1.NoteUpsertDto, Object]),
    __metadata("design:returntype", Promise)
], NotesController.prototype, "upsert", null);
__decorate([
    (0, common_1.Post)('batch-trash'),
    (0, swagger_1.ApiOperation)({ summary: '批量移入回收站' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], NotesController.prototype, "batchTrash", null);
__decorate([
    (0, common_1.Get)('history'),
    (0, swagger_1.ApiOperation)({ summary: '笔记历史版本列表' }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], NotesController.prototype, "history", null);
__decorate([
    (0, common_1.Get)('version'),
    (0, swagger_1.ApiOperation)({ summary: '读取笔记指定版本' }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], NotesController.prototype, "version", null);
__decorate([
    (0, common_1.Post)('rollback'),
    (0, swagger_1.ApiOperation)({ summary: '将指定版本内容回滚为当前内容' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], NotesController.prototype, "rollback", null);
exports.NotesController = NotesController = __decorate([
    (0, swagger_1.ApiTags)('Notes'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('v1/note'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [notes_service_1.NotesService])
], NotesController);
//# sourceMappingURL=notes.controller.js.map