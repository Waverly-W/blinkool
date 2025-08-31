import { fetchNotes, type NoteListRequest, type Note } from "./notes";

export type SearchParams = {
  query?: string;
  type?: 0 | 1 | 2; // 闪念/笔记/待办
  tags?: string[];
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  size?: number;
};

export type SearchResult = {
  notes: Note[];
  total: number;
  page: number;
  size: number;
  hasMore: boolean;
};

export type SearchSuggestion = {
  type: "content" | "tag" | "recent";
  value: string;
  count?: number;
};

export async function searchNotes(params: SearchParams): Promise<SearchResult> {
  // 将搜索参数转换为 fetchNotes 的参数格式
  const fetchParams: NoteListRequest = {
    page: params.page || 1,
    size: params.size || 20,
    searchText: params.query || "",
    type: params.type !== undefined ? params.type : -1,
    startDate: params.dateFrom || null,
    endDate: params.dateTo || null,
  };

  const notes = await fetchNotes(fetchParams);

  // 模拟分页信息，实际应该从后端返回
  const hasMore = notes.length === (params.size || 20);

  return {
    notes,
    total: notes.length, // 实际应该从后端返回总数
    page: params.page || 1,
    size: params.size || 20,
    hasMore,
  };
}

export async function getSearchSuggestions(query: string): Promise<SearchSuggestion[]> {
  if (!query.trim()) {
    return [];
  }

  // 使用 fetchNotes 获取相关笔记作为搜索建议
  try {
    const notes = await fetchNotes({
      searchText: query,
      size: 8, // 获取更多结果用于生成建议
    });

    const suggestions: SearchSuggestion[] = [];

    // 从搜索结果中提取不同类型的建议
    notes.forEach((note) => {
      if (note.content) {
        // 1. 提取完整的短句作为内容建议
        const sentences = note.content.split(/[。！？\n]/).filter(s => s.trim());
        sentences.forEach(sentence => {
          const trimmed = sentence.trim();
          if (trimmed.length > 0 && trimmed.length <= 50 &&
              trimmed.toLowerCase().includes(query.toLowerCase())) {
            suggestions.push({
              type: "content",
              value: trimmed,
              count: 1,
            });
          }
        });

        // 2. 提取关键词作为标签建议
        const words = note.content.match(/[#@]\w+/g);
        if (words) {
          words.forEach(word => {
            if (word.toLowerCase().includes(query.toLowerCase())) {
              suggestions.push({
                type: "tag",
                value: word,
                count: 1,
              });
            }
          });
        }

        // 3. 如果查询词较短，提取相关的完整词汇
        if (query.length >= 2) {
          const regex = new RegExp(`\\b\\w*${query}\\w*\\b`, 'gi');
          const relatedWords = note.content.match(regex);
          if (relatedWords) {
            relatedWords.forEach(word => {
              if (word.length > query.length && word.length <= 20) {
                suggestions.push({
                  type: "content",
                  value: word,
                  count: 1,
                });
              }
            });
          }
        }
      }
    });

    // 去重、排序并限制数量
    const uniqueSuggestions = suggestions
      .filter((suggestion, index, self) =>
        self.findIndex(s => s.value === suggestion.value && s.type === suggestion.type) === index
      )
      .sort((a, b) => {
        // 优先显示标签建议，然后是内容建议
        if (a.type !== b.type) {
          return a.type === "tag" ? -1 : 1;
        }
        // 按长度排序，较短的优先
        return a.value.length - b.value.length;
      })
      .slice(0, 6); // 最多显示6个建议

    return uniqueSuggestions;
  } catch (error) {
    console.error("Failed to get search suggestions:", error);
    return [];
  }
}

const SEARCH_HISTORY_KEY = "blinkool-search-history";
const MAX_HISTORY_ITEMS = 10;

export async function getSearchHistory(): Promise<string[]> {
  try {
    const history = localStorage.getItem(SEARCH_HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error("Failed to get search history:", error);
    return [];
  }
}

export async function addSearchHistory(query: string): Promise<void> {
  if (!query.trim()) return;

  try {
    const history = await getSearchHistory();

    // 移除重复项
    const filteredHistory = history.filter(item => item !== query);

    // 添加到开头
    const newHistory = [query, ...filteredHistory].slice(0, MAX_HISTORY_ITEMS);

    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error("Failed to add search history:", error);
  }
}

export async function clearSearchHistory(): Promise<void> {
  try {
    localStorage.removeItem(SEARCH_HISTORY_KEY);
  } catch (error) {
    console.error("Failed to clear search history:", error);
  }
}
