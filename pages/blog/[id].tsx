import type { GetStaticPaths, GetStaticProps } from "next";
import { type CMSContent } from '@/lib/cms-api';
import { client } from '@/lib/cms-client'
import Head from 'next/head';

interface Props {
  postData: CMSContent;
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const response = await client.getContent<CMSContent>(
      {
        schemaKey: "blog",
        status: "published",
        websiteId: process.env.NEXT_PUBLIC_WEBSITE_ID || ''
      })

    const posts = response?.data || [];
    const paths = posts.map((post: CMSContent) => ({
      params: { id: post.id }
    }));

    return { paths, fallback: "blocking" };
  } catch (error) {
    console.error('生成静态路径失败:', error);
    return { paths: [], fallback: "blocking" };
  }
};

export const getStaticProps: GetStaticProps<Props> = async ({
  params
}) => {
  try {
    if (!params?.id) {
      return {
        notFound: true
      };
    }

    const response = await client.getContentOne(
      {
        schemaKey: "blog",
        status: "published",
        websiteId: process.env.NEXT_PUBLIC_WEBSITE_ID || '',
        id: params.id as string
      })

    if (response && response.data) {
      return {
        props: { postData: response.data },
      };
    }

    return {
      notFound: true
    };
  } catch (error) {
    console.error('获取文章详情失败:', error);
    return {
      notFound: true
    };
  }
};

export default function Page({ postData }: { postData: CMSContent }) {
  const seoTitle = postData?.seo_title || postData?.title || '无标题';
  const seoDescription = postData?.seo_description || postData?.excerpt || '暂无描述';
  const seoKeywords = postData?.seo_keywords || postData?.tags || '';

  const generateStructuredData = () => {
    if (postData?.structured_data) {
      return postData.structured_data;
    }

    return {
    };
  };

  return (
    <>
      <Head>
        {/* 基础SEO标签 */}
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="keywords" content={seoKeywords} />

        {/* 结构化数据 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateStructuredData())
          }}
        />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-slate-800 mb-6">
              {postData.title || '无标题'}
            </h1>

            {/* Meta Information */}
            <div className="flex items-center gap-4 text-sm text-slate-500 mb-8 pb-4 border-b">
              {postData.publishDate && (
                <span>发布时间: {new Date(postData.publishDate).toLocaleDateString('zh-CN')}</span>
              )}
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                {postData.schema_key}
              </span>
            </div>

            {/* Excerpt */}
            {postData.excerpt && (
              <div className="bg-slate-50 border-l-4 border-blue-500 p-4 mb-8 rounded-r-lg">
                <p className="text-slate-700 italic text-lg leading-relaxed m-0">
                  {postData.excerpt}
                </p>
              </div>
            )}

            {/* Content */}
            <div className="article-content">
              <div
                dangerouslySetInnerHTML={{ __html: postData.content || '' }}
              />
            </div>

            {/* Tags */}
            {postData.tags && (
              <div className="mt-8 pt-4 border-t">
                <div className="flex flex-wrap gap-2">
                  {postData.tags.split(',').map((tag: string, index: number) => (
                    <span key={index} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </>

  );
}