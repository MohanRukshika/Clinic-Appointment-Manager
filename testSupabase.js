import supabase from './config/supabase.js';

const { data, error } = await supabase.storage.listBuckets();

if (error) {
    console.log('Connection failed:', error.message);
} else {
    console.log('Connection successful!');
    console.log(data);
}