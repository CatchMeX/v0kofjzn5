import Head from "next/head";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Contact() {
  const contactMethods = [
    {
      icon: Phone,
      title: '联系电话',
      content: '+86 400-123-4567',
      description: '周一至周五 9:00-18:00'
    },
    {
      icon: Mail,
      title: '邮箱',
      content: 'contact@example.com',
      description: '随时欢迎来信咨询'
    },
    {
      icon: MapPin,
      title: '地址',
      content: '北京市朝阳区某某街道123号',
      description: '欢迎实地考察'
    },
    {
      icon: Clock,
      title: '工作时间',
      content: '周一至周五',
      description: '上午 9:00 - 下午 6:00'
    }
  ];

  return (
    <>
      <Head>
        <title>联系我们 - CMS内容管理系统</title>
        <meta name="description" content="与我们取得联系，获取更多信息和支持" />
      </Head>
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">联系我们</h1>
          <p className="text-xl text-gray-600 text-center mb-12">有任何问题？请随时与我们联系</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">发送消息</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="请输入您的姓名"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="请输入您的邮箱"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">主题</label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="请输入消息主题"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">消息内容</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="请输入您的消息内容..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:opacity-90 transition-opacity duration-200"
                >
                  发送消息
                </button>
              </form>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-6">联系信息</h2>
              
              <div className="space-y-6 mb-10">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm">
                      <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{method.title}</h3>
                        <p className="text-lg font-medium text-gray-700">{method.content}</p>
                        <p className="text-gray-500 text-sm">{method.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="font-bold text-lg mb-4">关注我们</h3>
                <div className="flex space-x-4">
                  <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors duration-200">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors duration-200">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors duration-200">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 bg-white rounded-xl shadow-md overflow-hidden">
            <div className="h-96 bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                <p className="text-gray-600">地图位置</p>
                <p className="text-gray-500 text-sm mt-2">北京市朝阳区某某街道123号</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}