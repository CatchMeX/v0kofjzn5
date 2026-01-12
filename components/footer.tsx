'use client'

import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: '#' },
    { name: 'Twitter', icon: Twitter, url: '#' },
    { name: 'Instagram', icon: Instagram, url: '#' },
  ]
  
  const contactInfo = [
    { icon: Mail, text: 'contact@example.com', url: 'mailto:contact@example.com' },
    { icon: Phone, text: '+1 (555) 123-4567', url: 'tel:+15551234567' },
    { icon: MapPin, text: '北京市朝阳区', url: '#' },
  ]
  
  const quickLinks = [
    { name: '关于我们', url: '#' },
    { name: '服务条款', url: '#' },
    { name: '隐私政策', url: '#' },
    { name: '联系我们', url: '#' },
  ]

  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CMS</span>
              </div>
              <span className="font-bold text-white text-lg">内容管理系统</span>
            </div>
            <p className="mb-4 max-w-md">
              我们致力于提供最先进的内容管理系统，帮助您轻松管理和发布内容，提升您的数字体验。
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">联系我们</h3>
            <ul className="space-y-3">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon
                return (
                  <li key={index} className="flex items-start gap-3">
                    <Icon className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <a 
                      href={contact.url} 
                      className="hover:text-white transition-colors duration-200"
                    >
                      {contact.text}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">快速链接</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.url} 
                    className="hover:text-white transition-colors duration-200 block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">
            &copy; {currentYear} 内容管理系统. 保留所有权利.
          </p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-6 text-sm">
              <li><a href="#" className="hover:text-white transition-colors duration-200">服务条款</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">隐私政策</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Cookie政策</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}