import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iyldxmjpduorqrfipcho.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml5bGR4bWpwZHVvcnFyZmlwY2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2ODU1MDEsImV4cCI6MjA3NTI2MTUwMX0.FaAXI-mIUssuDY5mM5yFyXrJqH63T3bvLL_b_QGqLpk';
export const supabase = createClient(supabaseUrl, supabaseKey);
