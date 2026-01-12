import type { GetStaticProps } from "next";
import Link from "next/link";
import Head from "next/head";
import { type CMSContent } from "@/lib/cms-api";
import { client } from '@/lib/cms-client'

interface Props {
  products: CMSContent[];
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  try {
    const response = await client.getContent<CMSContent>({
      schemaKey: "products",
      status: "published",
      websiteId: process.env.NEXT_PUBLIC_WEBSITE_ID || ''
    })

    const products = response.data

    return {
      props: { products },
      revalidate: 3600
    };
  } catch (error) {
    console.error("获取产品内容失败:", error);
    return {
      props: { products: [] },
      revalidate: 3600
    };
  }
};

export default function ProductsIndex({ products }: Props) {
  return (
    <>
      <Head>
        <title>产品中心 - CMS内容管理系统</title>
        <meta name="description" content="查看我们的产品和服务" />
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">产品中心</h1>
          <p className="text-xl text-gray-600 text-center mb-12">探索我们的优质产品</p>
          
          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">暂无产品信息</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div 
                  key={product.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {product.cover_image_url && (
                    <img 
                      src={product.cover_image_url} 
                      alt={product.title} 
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h2 className="text-xl font-bold mb-2">{product.title}</h2>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {product.excerpt || product.content.substring(0, 100) + '...'}
                    </p>
                    <Link 
                      href={`/products/${product.id}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                    >
                      了解更多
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