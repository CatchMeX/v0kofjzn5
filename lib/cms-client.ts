import { CMSClient } from "@catchmexz/dynamic-cms-sdk";

const client = new CMSClient({
    baseURL: process.env.NEXT_PUBLIC_CMS_API_URL || '',
    apiKey: process.env.NEXT_PUBLIC_CMS_API_KEY || '',
    websiteId: process.env.NEXT_PUBLIC_WEBSITE_ID || ''
});

export { client }