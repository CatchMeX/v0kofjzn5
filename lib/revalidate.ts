// 用于手动触发重新验证的工具函数

export async function revalidateBlogContent(postId?: string) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    
    // 重新验证博客列表
    await fetch(`${baseUrl}/api/revalidate?path=/blog`, {
      method: 'POST',
    })
    
    // 如果提供了文章ID，重新验证特定文章
    if (postId) {
      await fetch(`${baseUrl}/api/revalidate?path=/blog/${postId}`, {
        method: 'POST',
      })
    }
    
    // 重新验证首页
    await fetch(`${baseUrl}/api/revalidate?path=/`, {
      method: 'POST',
    })
    
    return true
  } catch (error) {
    console.error('重新验证失败:', error)
    return false
  }
}
