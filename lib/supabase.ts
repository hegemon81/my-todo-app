import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// 환경 변수가 없을 때 런타임 에러를 방지하기 위해 더미 값을 사용하거나 null 체크를 수행합니다.
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('CRITICAL: Supabase 환경 변수가 설정되지 않았습니다. .env.local 파일을 생성하고 NEXT_PUBLIC_SUPABASE_URL과 NEXT_PUBLIC_SUPABASE_ANON_KEY를 입력해 주세요.');
}

// createClient는 URL이 비어있으면 에러를 던지므로, 비어있을 경우에 대한 처리가 필요합니다.
export const supabase = createClient(
  supabaseUrl || 'https://your-project.supabase.co', 
  supabaseAnonKey || 'your-anon-key'
);

