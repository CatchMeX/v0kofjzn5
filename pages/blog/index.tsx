import type { GetStaticProps } from "next";
import Link from "next/link";
import Head from "next/head";
import { type CMSContent } from "@/lib/cms-api";
import { client } from '@/lib/cms-client'

interface Props {
  posts: CMSContent[];
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  try {
    const response = await client.getContent<CMSContent>({
      schemaKey: "blog",
      status: "published",
      websiteId: process.env.NEXT_PUBLIC_WEBSITE_ID || ''
    })

    const posts = response.data

    return {
      props: { posts },
      revalidate: 60, // 1分钟
    };
  } catch (error) {
    console.error("获取博客文章失败:", error);
    return {
      props: { posts: [] },
      revalidate: 30, // 30秒后重试
    };
  }
};

function formatDate(dateString: string) {
  try {
    return new Date(dateString).toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  } catch {
    return "未知日期";
  }
}

export default function BlogListPage({ posts }: Props) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com';
  const pageTitle = '博客文章 | 内容管理系统';
  const pageDescription = `浏览最新的博客文章，共${posts.length}篇优质内容等待您的阅读`;


  return (
    <>
      <Head>
        {/* 基础SEO标签 */}
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="博客, 文章, 内容管理, CMS" />
        <link rel="canonical" href={`${siteUrl}/blog`} />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-12 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">博客文章</h1>
            <p className="text-gray-600 text-lg">
              {posts.length > 0 ? `共 ${posts.length} 篇文章` : "暂无文章"}
            </p>
          </div>

          {/* Posts List */}
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-xl font-semibold text-gray-600 mb-4">
                暂无文章
              </h3>
              <p className="text-gray-500">请先在CMS中发布一些文章</p>
            </div>
          ) : (
            <div className="space-y-8">
              {posts.map((post, index) => (
                <article
                  key={post.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex flex-col lg:flex-row">
                    {/* 封面图片 */}
                    <div className="lg:w-80 lg:flex-shrink-0">
                      {post?.cover_image_url ? (
                        <div className="relative h-64 lg:h-full bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden">
                          <img
                            src={post.cover_image_url}
                            alt={post?.seo_title || '无标题'}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              target.parentElement!.innerHTML = `
                                <div class="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                                  <div class="text-center">
                                    <h3 class="text-2xl font-bold text-gray-800 mb-2">${post.seo_title || post.title || '无标题'}</h3>
                                    <div class="w-16 h-1 bg-blue-500 mx-auto"></div>
                                  </div>
                                </div>
                              `;
                            }}
                          />
                        </div>
                      ) : (
                        <div className="h-64 lg:h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center relative overflow-hidden">
                          {/* 装饰元素 */}
                          <div className="absolute top-4 right-4 w-20 h-20 bg-white/20 rounded-full"></div>
                          <div className="absolute bottom-6 left-6 w-12 h-12 bg-white/30 rounded-full"></div>
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/10 rounded-full"></div>

                          <div className="text-center z-10 relative">
                            <h3 className="text-2xl font-bold text-gray-800 mb-2 px-4">
                              {post.title || '无标题'}
                            </h3>
                            <div className="w-16 h-1 bg-blue-500 mx-auto"></div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 内容区域 */}
                    <div className="flex-1 p-8 lg:p-10">
                      {/* 分类和日期 */}
                      <div className="flex items-center gap-4 mb-4">
                        <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-full">
                          {post.schema_key}
                        </span>
                        <span className="text-sm text-gray-400">•</span>
                        <time className="text-sm text-gray-500">
                          {formatDate(post.publishDate)}
                        </time>
                      </div>

                      {/* 标题 */}
                      <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">
                        <Link href={`/blog/${post.id}`} className="hover:underline">
                          {post.title || '无标题'}
                        </Link>
                      </h2>

                      {/* 描述 */}
                      <p className="text-gray-600 text-lg leading-relaxed mb-6">
                        {post.excerpt}
                      </p>

                      {/* 标签 */}
                      {post.tags && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {post.tags
                            .split(',')
                            .slice(0, 3)
                            .map((tag: string, tagIndex: number) => (
                              <span
                                key={tagIndex}
                                className="inline-flex items-center px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                              >
                                {tag.trim()}
                              </span>
                            ))}
                        </div>
                      )}

                      {/* 阅读更多 */}
                      <div className="flex items-center justify-between">
                        <Link
                          href={`/blog/${post.id}`}
                          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group"
                        >
                          阅读全文
                          <svg
                            className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}