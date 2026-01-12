import type { GetStaticProps } from "next";
import Link from "next/link";
import Head from "next/head";
import { type CMSContent } from "@/lib/cms-api";
import { client } from '@/lib/cms-client'

interface Props {
  news: CMSContent[];
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  try {
    const response = await client.getContent<CMSContent>({
      schemaKey: "news",
      status: "published",
      websiteId: process.env.NEXT_PUBLIC_WEBSITE_ID || ''
    })

    const news = response.data

    return {
      props: { news },
      revalidate: 3600
    };
  } catch (error) {
    console.error("获取资讯内容失败:", error);
    return {
      props: { news: [] },
      revalidate: 3600
    };
  }
};

export default function NewsIndex({ news }: Props) {
  return (
    <>
      <Head>
        <title>最新资讯 - CMS内容管理系统</title>
        <meta name="description" content="查看我们的最新资讯和行业动态" />
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">最新资讯</h1>
          <p className="text-xl text-gray-600 text-center mb-12">了解我们的最新动态和行业资讯</p>
          
          {news.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">暂无资讯信息</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {item.cover_image_url && (
                    <img 
                      src={item.cover_image_url} 
                      alt={item.title} 
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h2 className="text-xl font-bold mb-2">{item.title}</h2>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {item.excerpt || item.content.substring(0, 100) + '...'}
                    </p>
                    <div className="flex justify-between items-center">
                      <time dateTime={item.publishDate} className="text-gray-500 text-sm">
                        {new Date(item.publishDate).toLocaleDateString('zh-CN')}
                      </time>
                      <Link 
                        href={`/news/${item.id}`}
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                      >
                        阅读全文
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}