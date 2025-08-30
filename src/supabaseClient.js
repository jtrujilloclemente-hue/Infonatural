import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ptlrtvpdhtoljobufjjp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0bHJ0dnBkaHRvbGpvYnVmampwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUzNzQxNDAsImV4cCI6MjA3MDk1MDE0MH0.1uPy0Y1XCRNRV91q2lNpJtnWn0TY8UDkIpSeKSL8Wz4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);