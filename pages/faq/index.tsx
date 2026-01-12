import Head from "next/head";
import { useState } from "react";
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "什么是内容管理系统(CMS)？",
      answer: "内容管理系统（CMS）是一种用于创建、管理和发布数字内容的软件平台。它允许用户在不需要编程知识的情况下管理网站内容，包括文本、图片、视频等。"
    },
    {
      question: "如何开始使用您的CMS平台？",
      answer: "您可以通过注册账户开始使用我们的CMS平台。注册后，您可以创建内容类型、添加内容，并通过我们的API或管理界面进行内容管理。我们提供详细的文档和教程帮助您快速上手。"
    },
    {
      question: "支持哪些类型的内容管理？",
      answer: "我们的CMS平台支持多种内容类型，包括博客文章、产品信息、新闻资讯、案例展示等。您可以根据需要自定义内容类型和字段。"
    },
    {
      question: "如何保证内容的安全性？",
      answer: "我们采用多层安全措施保护您的内容，包括用户身份验证、权限管理、数据加密和定期备份。所有内容都存储在安全的云环境中。"
    },
    {
      question: "是否支持多语言内容管理？",
      answer: "是的，我们的CMS平台支持多语言内容管理。您可以为不同语言创建内容变体，并根据用户的语言偏好显示相应的内容。"
    },
    {
      question: "如何集成到现有网站？",
      answer: "我们的CMS平台提供RESTful API和GraphQL接口，可以轻松集成到任何前端框架或网站中。我们还提供SDK和示例代码，帮助您快速完成集成。"
    },
    {
      question: "是否支持SEO优化？",
      answer: "是的，我们的平台内置了SEO优化功能，包括自定义meta标签、结构化数据、URL优化等。这些功能有助于提高您网站在搜索引擎中的排名。"
    },
    {
      question: "如何处理内容更新和发布？",
      answer: "我们的平台支持内容的草稿、预览和发布流程。您可以设置内容的发布时间，进行版本控制，并通过webhook实现内容更新时的自动部署。"
    }
  ];

  return (
    <>
      <Head>
        <title>常见问题 - CMS内容管理系统</title>
        <meta name="description" content="解答关于CMS内容管理系统的常见问题" />
      </Head>
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold text-center mb-4">常见问题</h1>
          <p className="text-xl text-gray-600 text-center mb-12">解答您关于CMS内容管理系统的疑问</p>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
              >
                <button
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                >
                  <h2 className="text-lg font-medium text-gray-900">{faq.question}</h2>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-6 pt-0 border-t border-gray-100">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">没有找到您需要的答案？</p>
            <a 
              href="/contact" 
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity duration-200"
            >
              联系我们获取帮助
            </a>
          </div>
        </div>
      </div>
    </>
  );
}