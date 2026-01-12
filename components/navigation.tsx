'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Home, Package, Briefcase, Newspaper, HelpCircle, Phone, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

export function Navigation() {
  const pathname = usePathname()

  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const navItems = [
    {
      href: '/',
      label: '首页',
      icon: Home,
      active: pathname === '/'
    },
    {
      href: '/products',
      label: '产品',
      icon: Package,
      active: pathname.startsWith('/products'),
      hasDropdown: true
    },
    {
      href: '/cases',
      label: '案例',
      icon: Briefcase,
      active: pathname.startsWith('/cases')
    },
    {
      href: '/news',
      label: '资讯',
      icon: Newspaper,
      active: pathname.startsWith('/news')
    },
    {
      href: '/faq',
      label: '问答',
      icon: HelpCircle,
      active: pathname.startsWith('/faq')
    },
    {
      href: '/contact',
      label: '联系我们',
      icon: Phone,
      active: pathname.startsWith('/contact')
    }
  ]

  const dropdownItems = [
    { label: 'ERP系统', href: '/products/erp' },
    { label: 'CRM系统', href: '/products/crm' },
    { label: '聚合电子签', href: '/products/electronic-signature' },
    { label: '财务管理系统', href: '/products/finance' },
    { label: '物业管理系统', href: '/products/property-management' }
  ]

  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="font-bold text-slate-800 text-lg">飞钉AI</span>
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <div 
                  key={item.href}
                  onMouseEnter={() => item.hasDropdown && setIsDropdownOpen(true)}
                  onMouseLeave={() => item.hasDropdown && setIsDropdownOpen(false)}
                  className="relative"
                >
                  <Button
                    asChild
                    variant={item.active ? "default" : "ghost"}
                    className={cn(
                      "flex items-center gap-2 transition-all duration-200",
                      item.active 
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white" 
                        : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                    )}
                  >
                    <Link href={item.href}>
                      <Icon className="w-4 h-4" />
                      {item.label}
                      {item.hasDropdown && (
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} 
                        />
                      )}
                    </Link>
                  </Button>
                  
                  {item.hasDropdown && (
                    <div 
                      className={`absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 transition-all duration-200 ${
                        isDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}
                    >
                      {dropdownItems.map((dropdownItem, index) => (
                        <Link 
                          key={index}
                          href={dropdownItem.href}
                          className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors duration-150"
                        >
                          {dropdownItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}