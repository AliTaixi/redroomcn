/**
 * MinIO 原始数据同步 —— 把采集的文章按主题落对象存储
 * 失败不抛出，仅记日志，绝不阻断采集主流程
 */
import { Client } from "minio";

const TOPIC_DIR: Record<string, string> = {
  "WAR/CONFLICT": "war-conflict",
  "ECONOMY": "economy",
  "POLITICS": "politics",
  "TECHNOLOGY": "technology",
  "ENERGY": "energy",
  "DIPLOMACY": "diplomacy",
  "SECURITY": "security",
  "HUMANITARIAN": "humanitarian",
};
const BUCKET = "redroom-raw";

let _client: Client | null = null;
function getClient(): Client | null {
  if (_client) return _client;
  try {
    _client = new Client({
      endPoint: process.env.MINIO_ENDPOINT || "minio",
      port: Number(process.env.MINIO_PORT || 9000),
      useSSL: false,
      accessKey: process.env.MINIO_ACCESS_KEY || "redroom",
      secretKey: process.env.MINIO_SECRET_KEY || "redroom123",
    });
    return _client;
  } catch (e) {
    console.error("[MinioSync] 客户端初始化失败:", (e as Error).message);
    return null;
  }
}

export type RawArticle = {
  id: number;
  title: string;
  content: string | null;
  url: string;
  publishedAt: Date | string;
  agencyId: number;
  language?: string | null;
  country?: string | null;
  author?: string | null;
};

/**
 * 把一篇文章按其主题数组同步到 MinIO（每个主题目录各一份）。
 * fire-and-forget：调用方不必 await，内部吞掉所有异常。
 */
export async function syncArticleToMinio(article: RawArticle, topics: string[]): Promise<void> {
  const client = getClient();
  if (!client) return;

  try {
    const payload = JSON.stringify({
      id: article.id,
      title: article.title,
      content: article.content,
      url: article.url,
      publishedAt: article.publishedAt,
      agencyId: article.agencyId,
      language: article.language ?? null,
      country: article.country ?? null,
      author: article.author ?? null,
    }, null, 2);
    const size = Buffer.byteLength(payload);

    let dirs = (topics || []).map(t => TOPIC_DIR[t]).filter(Boolean);
    if (dirs.length === 0) dirs = ["uncategorized"];

    for (const dir of dirs) {
      const key = `${dir}/${article.id}.json`;
      await client.putObject(BUCKET, key, payload, size, { "Content-Type": "application/json" });
    }
  } catch (e) {
    // 绝不阻断采集，仅记日志
    console.error(`[MinioSync] 文章 ${article.id} 同步失败: ${(e as Error).message}`.substring(0, 200));
  }
}