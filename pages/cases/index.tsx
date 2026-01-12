import type { GetStaticProps } from "next";
import Link from "next/link";
import Head from "next/head";
import { type CMSContent } from "@/lib/cms-api";
import { client } from '@/lib/cms-client'

interface Props {
  cases: CMSContent[];
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  try {
    const response = await client.getContent<CMSContent>({
      schemaKey: "cases",
      status: "published",
      websiteId: process.env.NEXT_PUBLIC_WEBSITE_ID || ''
    })

    const cases = response.data

    return {
      props: { cases },
      revalidate: 3600
    };
  } catch (error) {
    console.error("获取案例内容失败:", error);
    return {
      props: { cases: [] },
      revalidate: 3600
    };
  }
};

export default function CasesIndex({ cases }: Props) {
  return (
    <>
      <Head>
        <title>成功案例 - CMS内容管理系统</title>
        <meta name="description" content="查看我们的成功案例和项目经验" />
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">成功案例</h1>
          <p className="text-xl text-gray-600 text-center mb-12">了解我们的成功项目和客户经验</p>
          
          {cases.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">暂无案例信息</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cases.map((c) => (
                <div 
                  key={c.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {c.cover_image_url && (
                    <img 
                      src={c.cover_image_url} 
                      alt={c.title} 
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h2 className="text-xl font-bold mb-2">{c.title}</h2>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {c.excerpt || c.content.substring(0, 100) + '...'}
                    </p>
                    <Link 
                      href={`/cases/${c.id}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                    >
                      查看详情
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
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