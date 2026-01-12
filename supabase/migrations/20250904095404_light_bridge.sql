/*
  # CMS配置表

  1. 新建表
    - `schema_wz0hgfna9.cms_config`
      - `id` (uuid, 主键)
      - `cms_url` (text, CMS后端地址)
      - `api_key` (text, API密钥)
      - `website_id` (text, 网站ID)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
*/

CREATE TABLE IF NOT EXISTS cms_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cms_url text NOT NULL DEFAULT '',
  api_key text NOT NULL DEFAULT '',
  website_id text NOT NULL DEFAULT 'default',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 插入默认配置
INSERT INTO cms_config (cms_url, api_key, website_id) 
VALUES ('', '', 'default')
ON CONFLICT DO NOTHING;
