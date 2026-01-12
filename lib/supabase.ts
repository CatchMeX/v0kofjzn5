import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://eogmfdgfkcubxsfnxfkf.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvZ21mZGdma2N1YnhzZm54ZmtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEyNjU2MTIsImV4cCI6MjA2Njg0MTYxMn0.z8CKipooVRqBxf91adH7D0julyw5RmDKjZtEITjgsU0'

export const supabase = createClient(supabaseUrl, supabaseKey)
