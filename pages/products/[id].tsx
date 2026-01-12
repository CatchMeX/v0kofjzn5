import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { type CMSContent } from "@/lib/cms-api";
import { client } from '@/lib/cms-client'
import Link from "next/link";

interface Props {
  postData: CMSContent;
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const response = await client.getContent<CMSContent>({
      schemaKey: "products",
      status: "published",
      websiteId: process.env.NEXT_PUBLIC_WEBSITE_ID || ''
    })

    const products = response?.data || [];
    const paths = products.map((product: CMSContent) => ({
      params: { id: product.id }
    }));

    return { paths, fallback: "blocking" };
  } catch (error) {
    console.error('生成产品静态路径失败:', error);
    return { paths: [], fallback: "blocking" };
  }
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  try {
    if (!params?.id) {
      return { notFound: true };
    }

    const response = await client.getContentOne({
      schemaKey: "products",
      status: "published",
      websiteId: process.env.NEXT_PUBLIC_WEBSITE_ID || '',
      id: params.id as string
    })

    if (response && response.data) {
      return {
        props: { postData: response.data },
        revalidate: 3600
      };
    }

    return { notFound: true };
  } catch (error) {
    console.error('获取产品详情失败:', error);
    return { notFound: true };
  }
};

export default function ProductDetail({ postData }: Props) {
  // SEO字段的使用优先级
  const seoTitle = postData?.seo_title || postData?.title || '产品详情';
  const seoDescription = postData?.seo_description || postData?.excerpt || '产品详情页面';
  const seoKeywords = postData?.seo_keywords || postData?.tags || '';

  // 结构化数据
  const structuredData = postData?.structured_data || {};

  return (
    <>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="keywords" content={seoKeywords} />
        
        {structuredData && Object.keys(structuredData).length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData)
            }}
          />
        )}
      </Head>
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/products" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            返回产品中心
          </Link>
          
          <article className="bg-white rounded-xl shadow-md overflow-hidden">
            {postData.cover_image_url && (
              <img 
                src={postData.cover_image_url} 
                alt={postData.title} 
                className="w-full h-64 object-cover"
              />
            )}
            
            <div className="p-8">
              <header className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{postData.title}</h1>
                <time dateTime={postData.publishDate} className="text-gray-500 text-sm">
                  {new Date(postData.publishDate).toLocaleDateString('zh-CN')}
                </time>
              </header>
              
              <div 
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: postData.content }} 
              />
            </div>
          </article>
        </div>
      </div>
    </>
  );
}