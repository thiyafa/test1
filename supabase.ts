
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

const supabaseUrl = 'https://nounlsemvdvwyajurzyw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5vdW5sc2VtdmR2d3lhanVyenZ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5OTE2MTMsImV4cCI6MjA4NjU2NzYxM30.B6WLggnVZeGsk8OiO2VnLJsSy_7KBOyPrFU_Wc_ZFoU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
