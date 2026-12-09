import { supabase } from './supabaseConfig';

export const authService = {
  async register(data: { name: string; email: string; password: string }) {
    const { data: result, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: { data: { name: data.name } },
    });

    return {
      needsConfirmation: !result.session,
      error: error ? 'Não foi possível criar a conta. Confira os dados e tente novamente.' : undefined,
    };
  },

  async login(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    const messages: Record<string, string> = {
      invalid_credentials: 'E-mail ou senha inválidos.',
      email_not_confirmed: 'Confirme seu e-mail antes de entrar.',
    };

    return {
      error: error ? messages[error.code ?? ''] ?? 'Não foi possível entrar agora.' : undefined,
    };
  },

  async logout() {
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    if (error) throw error;
  },
};
