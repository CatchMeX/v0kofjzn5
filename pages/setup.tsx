'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useToast } from '@/hooks/use-toast'
import { Toaster } from '@/components/ui/toaster'
import { getCMSConfig, updateCMSConfig, initializeDefaultConfig, type CMSConfig } from '@/lib/cms-config'
import { Settings, Database, Code, Globe, Lock, Key, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { client } from '@/lib/cms-client'
import { CMSSchemaConfig } from '@/lib/cms-config'


const DEFAULT_PASSWORD = '111111'



export default function SetupPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [config, setConfig] = useState<CMSConfig | null>(null)
  const [loading, setLoading] = useState(false)
  const [schemaStatus, setSchemaStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [mounted, setMounted] = useState(false)
  const { toast } = useToast()

  const currentUrl = mounted && typeof window !== 'undefined'
    ? `${window.location.protocol}//${window.location.host}${window.location.pathname.replace('/setup', '/api/webhook')}`
    : ''

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isAuthenticated && mounted) {
      loadConfig()
    }
  }, [isAuthenticated, mounted])

  const loadConfig = async () => {
    setLoading(true)
    try {
      const configData = await getCMSConfig()
      if (configData) {
        setConfig(configData)
      } else {
        // 如果没有配置，创建一个默认的
        setConfig({
          id: '',
          cms_url: 'https://eogmfdgfkcubxsfnxfkf.supabase.co/functions/v1',
          api_key: '',
          website_id: 'default',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
      }
    } catch (error) {
      console.error('加载配置失败:', error)
      toast({
        title: '加载配置失败',
        description: '请检查网络连接',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = () => {
    if (password === DEFAULT_PASSWORD) {
      setIsAuthenticated(true)
      toast({
        title: '登录成功',
        description: '欢迎进入CMS配置界面'
      })
    } else {
      toast({
        title: '登录失败',
        description: '密码错误，请重试',
        variant: 'destructive'
      })
    }
  }

  const handleSaveConfig = async () => {
    if (!config) return

    setLoading(true)
    try {
      const success = await updateCMSConfig({
        cms_url: config.cms_url,
        api_key: config.api_key,
        website_id: config.website_id
      })

      if (success) {
        toast({
          title: '配置保存成功',
          description: 'CMS配置已更新'
        })
      } else {
        toast({
          title: '配置保存失败',
          description: '请检查网络连接后重试',
          variant: 'destructive'
        })
      }
    } catch (error) {
      console.error('保存配置失败:', error)
      toast({
        title: '配置保存失败',
        description: '发生未知错误',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSendSchema = async () => {
    if (!config?.website_id) {
      toast({
        title: '配置不完整',
        description: '请先配置网站ID',
        variant: 'destructive'
      })
      return
    }

    setSchemaStatus('sending')
    try {
      const updateRes = await client.updateWebsiteSchema(CMSSchemaConfig)
      if (!updateRes.error) {
        setSchemaStatus('success')
        toast({
          title: 'Schema发送成功',
          description: '博客和新闻结构已同步到CMS'
        })
      } else {
        setSchemaStatus('error')
        toast({
          title: 'Schema发送失败',
          description: updateRes.error,
          variant: 'destructive'
        })
      }
    } catch (error: any) {
      console.error('发送Schema失败:', error)
      setSchemaStatus('error')
      toast({
        title: 'Schema发送失败',
        description: error.message,
        variant: 'destructive'
      })
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="pt-6 text-center">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">加载中...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                CMS 配置中心
              </CardTitle>
              <CardDescription className="text-slate-600 mt-2">
                请输入管理密码以继续
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                管理密码
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="请输入密码"
                className="h-12 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <Button
              onClick={handleLogin}
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-[1.02]"
            >
              <Key className="w-4 h-4 mr-2" />
              登录
            </Button>
          </CardContent>
        </Card>
        <Toaster />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                CMS 配置中心
              </h1>
              <p className="text-slate-600 mt-1">管理您的无头CMS集成配置</p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="config" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/60 backdrop-blur-sm border border-slate-200">
            <TabsTrigger value="config" className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              基础配置
            </TabsTrigger>
            <TabsTrigger value="schema" className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              Schema管理
            </TabsTrigger>
            <TabsTrigger value="webhook" className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Webhook信息
            </TabsTrigger>
          </TabsList>

          <TabsContent value="config" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Database className="w-5 h-5 text-blue-600" />
                  CMS连接配置
                </CardTitle>
                <CardDescription>
                  配置您的无头CMS后端服务地址和认证信息
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {config && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="website-id" className="text-sm font-medium text-slate-700">
                        网站ID
                      </Label>
                      <Input
                        id="website-id"
                        value={process.env.NEXT_PUBLIC_WEBSITE_ID}
                        onChange={(e) => setConfig({ ...config, website_id: e.target.value })}
                        placeholder="default"
                        className="h-11 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      />
                      <p className="text-xs text-slate-500">
                        你的网站在 CMS 中的唯一标识
                      </p>
                    </div>

                    <Alert className="border-blue-200 bg-blue-50">
                      <AlertCircle className="h-4 w-4 text-blue-600" />
                      <AlertDescription className="text-blue-800">
                        <strong>API地址示例：</strong><br />
                        Schema同步：{process.env.NEXT_PUBLIC_CMS_API_URL}/api/websites/{process.env.NEXT_PUBLIC_WEBSITE_ID || '{website_id}'}/schema<br />
                        内容获取：{process.env.NEXT_PUBLIC_CMS_API_URL}/content?website_id={process.env.NEXT_PUBLIC_WEBSITE_ID || '{website_id}'}
                      </AlertDescription>
                    </Alert>

                    <Separator />
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schema" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Code className="w-5 h-5 text-purple-600" />
                  Schema结构管理
                </CardTitle>
                <CardDescription>
                  查看和同步博客文章的数据结构到CMS
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-800">内容Schema</h3>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <Textarea
                      value={JSON.stringify({ schema: CMSSchemaConfig }, null, 2)}
                      readOnly
                      className="min-h-[300px] font-mono text-sm bg-white border-slate-200"
                    />
                  </div>

                  <Alert className="border-blue-200 bg-blue-50">
                    <AlertCircle className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      点击下方按钮将这些结构同步到您的CMS系统。
                    </AlertDescription>
                  </Alert>

                  <div className="flex items-center gap-4">
                    <Button
                      onClick={handleSendSchema}
                      disabled={schemaStatus === 'sending' || !config?.cms_url || !config?.api_key || !config?.website_id}
                      className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white"
                    >
                      {schemaStatus === 'sending' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          发送中...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          同步Schema到CMS
                        </>
                      )}
                    </Button>

                    {schemaStatus === 'success' && (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">同步成功</span>
                      </div>
                    )}

                    {schemaStatus === 'error' && (
                      <div className="flex items-center gap-2 text-red-600">
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">同步失败</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="webhook" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Globe className="w-5 h-5 text-green-600" />
                  Webhook配置信息
                </CardTitle>
                <CardDescription>
                  将此地址配置到您的CMS中作为内容更新的回调地址
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-slate-700">
                      当前网站地址
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        value={currentUrl}
                        readOnly
                        className="h-11 bg-slate-50 border-slate-200 text-slate-600"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          if (currentUrl) {
                            navigator.clipboard.writeText(currentUrl)
                            toast({
                              title: '已复制',
                              description: '网站地址已复制到剪贴板'
                            })
                          }
                        }}
                        className="px-3 h-11 border-slate-200 hover:bg-slate-50"
                      >
                        复制
                      </Button>
                    </div>
                  </div>

                  <Alert className="border-green-200 bg-green-50">
                    <Globe className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      <strong>配置说明：</strong><br />
                      1. 将上述地址配置到您的CMS系统的Webhook设置中<br />
                      2. 当CMS中的内容发生更新时，会自动通知此地址<br />
                      3. 网站将自动重新获取最新内容并更新页面
                    </AlertDescription>
                  </Alert>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <h4 className="font-medium text-slate-800 mb-2">推荐的Webhook配置：</h4>
                    <div className="space-y-2 text-sm text-slate-600">
                      <div><strong>URL:</strong> {currentUrl}</div>
                      <div><strong>方法:</strong> POST</div>
                      <div><strong>触发事件:</strong> 内容发布、更新、删除</div>
                      <div><strong>内容类型:</strong> application/json</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      <Toaster />
    </div>
  )
}