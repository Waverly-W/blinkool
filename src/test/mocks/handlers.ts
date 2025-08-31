import { http, HttpResponse } from 'msw'

export const handlers = [
  // 登录接口
  http.post('*/v1/user/login', async ({ request }) => {
    const body = await request.json() as { name: string; password: string }
    
    if (body.name === 'test' && body.password === 'password') {
      return HttpResponse.json({
        id: 1,
        name: 'test',
        nickname: 'test',
        role: 'user',
        token: 'mock-token-123',
        image: '',
        loginType: ''
      })
    }
    
    return HttpResponse.json(
      { message: '用户名或密码错误' },
      { status: 401 }
    )
  }),

  // 笔记列表接口
  http.post('*/v1/note/list', async ({ request }) => {
    const body = await request.json() as { searchText?: string; type?: number; page?: number; size?: number }

    const mockNotes = [
      {
        id: 1,
        content: '这是一个测试笔记，包含搜索关键词',
        type: 1,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      },
      {
        id: 2,
        content: '另一个笔记，也包含关键词',
        type: 0,
        createdAt: '2024-01-02T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z'
      },
      {
        id: 3,
        content: '普通笔记内容',
        type: 1,
        createdAt: '2024-01-03T00:00:00Z',
        updatedAt: '2024-01-03T00:00:00Z'
      }
    ]

    // 搜索过滤
    let filteredNotes = mockNotes
    if (body.searchText) {
      filteredNotes = mockNotes.filter(note =>
        note.content.includes(body.searchText!)
      )
    }

    // 类型过滤
    if (body.type !== undefined && body.type !== -1) {
      filteredNotes = filteredNotes.filter(note => note.type === body.type)
    }

    return HttpResponse.json(filteredNotes)
  }),

  // 笔记详情接口
  http.post('*/v1/note/detail', async ({ request }) => {
    const body = await request.json() as { id: number }

    if (!body.id) {
      return HttpResponse.json(
        { message: '缺少笔记ID' },
        { status: 400 }
      )
    }

    const noteId = body.id
    const mockNote = {
      id: noteId,
      content: `这是笔记 #${noteId} 的详细内容。\n\n## 标题\n\n这里是一些 **粗体** 和 *斜体* 文本。\n\n- 列表项 1\n- 列表项 2\n- 列表项 3\n\n\`\`\`javascript\nconsole.log('Hello World');\n\`\`\``,
      type: noteId % 3, // 0, 1, 2 循环
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-02T00:00:00Z'
    }

    return HttpResponse.json(mockNote)
  }),

  // 创建/更新笔记接口
  http.post('*/v1/note/upsert', async ({ request }) => {
    const body = await request.json() as { id?: number; content?: string; type?: number }
    
    return HttpResponse.json({
      id: body.id || Date.now(),
      content: body.content || '',
      type: body.type || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
  }),

  // 删除笔记接口
  http.post('*/v1/note/batch-trash', () => {
    return HttpResponse.json({ success: true })
  }),

  // 文件上传接口
  http.post('*/v1/file/upload', async ({ request }) => {
    try {
      const formData = await request.formData()
      const file = formData.get('file') as File

      if (!file || !file.name) {
        return HttpResponse.json(
          { message: '没有文件' },
          { status: 400 }
        )
      }

      return HttpResponse.json({
        url: `https://example.com/uploads/${file.name}`,
        filename: file.name,
        size: file.size,
        type: file.type
      })
    } catch {
      return HttpResponse.json(
        { message: '上传失败' },
        { status: 500 }
      )
    }
  }),


]
