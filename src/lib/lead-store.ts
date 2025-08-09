import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';

type Lead = {
  name: string;
  email: string;
  industry: string;
  submitted_at: string;
};

type LeadStore = {
  leads: Lead[];
  loading: boolean;
  errorMsg: string | null;
  getLeads: () => Promise<void>;
  createLead: (leadData: Partial<Lead>) => Promise<void>;
  resetError: () => void;
};

export const useLeadStore = create<LeadStore>((set) => ({
  leads: [],
  loading: false,
  errorMsg: null,

  getLeads: async () => {
    set({ loading: true, errorMsg: null });
    try {
      const { data, error } = await supabase.from('leads').select('*');
      if (error) throw error;

      set({ leads: data || [], loading: false });
    } catch (err) {
      console.error('Failed to load leads:', err);
      set({
        errorMsg: err instanceof Error ? err.message : 'Unable to retrieve leads',
        loading: false,
      });
    }
  },

  registerLead: async (newLead) => {
  set({ isLoading: true, errorMessage: null });

  try {
    const { data: insertedData, error: insertError } = await supabase
      .from('leads')
      .insert([newLead])
      .select();

    if (insertError) throw insertError;

    set((prevState) => ({
      leads: [...prevState.leads, ...(insertedData || [])],
      isLoading: false,
    }));
  } catch (error) {
    console.error('Error adding lead:', error);
    set({
      errorMessage:
        error instanceof Error ? error.message : 'Failed to add lead',
      isLoading: false,
    });
  }
},


  resetError: () => set({ errorMsg: null }),
}));
