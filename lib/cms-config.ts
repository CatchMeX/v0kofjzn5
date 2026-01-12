import { supabase } from "./supabase";
import { SchemaConfig } from "./cms-api";

export interface CMSConfig {
  id: string;
  cms_url: string;
  api_key: string;
  website_id: string;
  created_at: string;
  updated_at: string;
}

export async function getCMSConfig(): Promise<CMSConfig | null> {
  try {
    const website_id = process.env.NEXT_PUBLIC_WEBSITE_ID || ''

    return {
      id: '1',
      website_id,
      cms_url: process.env.NEXT_PUBLIC_CMS_API_URL || '',
      api_key: process.env.NEXT_PUBLIC_CMS_API_KEY || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  } catch (error) {
    console.error("获取CMS配置时发生错误:", error);
    return null;
  }
}

export async function updateCMSConfig(
  config: Partial<CMSConfig>
): Promise<boolean> {
  try {
    const { data: row } = await supabase
      .from("cms_config")
      .select("id")
      .single();
    if (!row) {
      console.error("更新CMS配置失败:", "记录不存在");
      return false;
    }
    const { error } = await supabase
      .from("cms_config")
      .update({
        ...config,
        updated_at: new Date().toISOString()
      })
      .eq("id", row.id);

    if (error) {
      console.error("更新CMS配置失败:", error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("更新CMS配置时发生错误:", error);
    return false;
  }
}

// 初始化默认配置
export async function initializeDefaultConfig(): Promise<void> {
  try {
    const existingConfig = await getCMSConfig();

    if (!existingConfig) {
      const { error } = await supabase.from("cms_config").insert({
        cms_url: "https://eogmfdgfkcubxsfnxfkf.supabase.co/functions/v1",
        api_key: "",
        website_id: "default"
      });

      if (error) {
        console.error("初始化默认配置失败:", error);
      }
    }
  } catch (error) {
    console.error("初始化配置时发生错误:", error);
  }
}

export const CMSSchemaConfig: SchemaConfig = {
  blog: {
    title: "博客文章",
    description: "管理博客文章内容",
  }
};

export default CMSSchemaConfig;
