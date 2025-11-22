import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://wzsyrgbvevgcycewvacd.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind6c3lyZ2J2ZXZnY3ljZXd2YWNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3Njc5NDksImV4cCI6MjA3OTM0Mzk0OX0.uaVoeWjbDvQhrQpmdrGMXHGYbRsXvtWf9eAJY0PyfDM';
export const supabase = createClient(supabaseUrl, supabaseKey);