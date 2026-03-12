import { supabase } from "./supabase";

// Get all applications for a user
export const getApplications = async (userId) => {
  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .eq("user_id", userId)
    .order("applied_date", { ascending: false });

  if (error) throw error;
  return data;
};

// Add new application
export const addApplication = async (application) => {
  const { data, error } = await supabase
    .from("applications")
    .insert([application])
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Update application
export const updateApplication = async (id, updates) => {
  const { data, error } = await supabase
    .from("applications")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Update stage only (for drag & drop)
export const updateStage = async (id, stage) => {
  const { data, error } = await supabase
    .from("applications")
    .update({ stage, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Delete application
export const deleteApplication = async (id) => {
  const { error } = await supabase
    .from("applications")
    .delete()
    .eq("id", id);

  if (error) throw error;
};

// Toggle star
export const toggleStar = async (id, isStarred) => {
  const { data, error } = await supabase
    .from("applications")
    .update({ is_starred: isStarred })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
};