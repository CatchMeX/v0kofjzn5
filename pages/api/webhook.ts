import type { NextApiRequest, NextApiResponse } from "next";
import { client } from "@/lib/cms-client";

interface WebhookPayload {
  event: string;
  model: string;
  entry: {
    id: string;
    data: any;
    status: string;
  };
  createdAt: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    // 只处理 POST 请求
    if (req.method !== 'POST') {
      return res.status(405).json({ message: 'Method not allowed' });
    }

    const body: WebhookPayload = req.body;

    console.log('收到 Pages Router Webhook 通知:', body);

    // 验证 webhook 数据
    if (!body.event || !body.model || !body.entry) {
      return res.status(400).json({
        success: false,
        message: 'Invalid webhook payload'
      });
    }

    const revalidatedPaths = await client.trigerWebhook(body, res);

    return res.status(200).json({
      success: true,
      message: 'Pages Router Webhook 处理成功',
      revalidated: true,
      revalidatedPaths,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Pages Router Webhook 处理失败:', error);
    return res.status(500).json({
      success: false,
      message: 'Webhook 处理失败',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
