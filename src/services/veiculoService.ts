import { StatusVeiculo, Veiculo } from '../types/veiculo';
import { supabase } from './supabaseConfig';

interface RegistroCarroSupabase {
  id: string;
  name: string;
  brand: string;
  year: number;
  price: number;
  engine: string;
  acceleration: string;
  status: StatusVeiculo;
  image: string | null;
  description: string;
  created_at: string | null;
}

function normalizarVeiculo(registro: RegistroCarroSupabase): Veiculo {
  return {
    id: registro.id,
    nome: registro.name ?? '',
    marca: registro.brand ?? '',
    ano: Number(registro.year ?? 0),
    preco: Number(registro.price ?? 0),
    motor: registro.engine ?? '',
    aceleracao: registro.acceleration ?? '',
    status: registro.status ?? 'available',
    imagem: registro.image ?? undefined,
    descricao: registro.description ?? '',
    createdAt: registro.created_at ?? undefined,
  };
}

function criarPayloadSupabase(veiculo: Partial<Veiculo>) {
  const payload: Partial<RegistroCarroSupabase> = {};

  if (veiculo.nome !== undefined) payload.name = veiculo.nome;
  if (veiculo.marca !== undefined) payload.brand = veiculo.marca;
  if (veiculo.ano !== undefined) payload.year = Number(veiculo.ano);
  if (veiculo.preco !== undefined) payload.price = Number(veiculo.preco);
  if (veiculo.motor !== undefined) payload.engine = veiculo.motor;
  if (veiculo.aceleracao !== undefined) payload.acceleration = veiculo.aceleracao;
  if (veiculo.status !== undefined) payload.status = veiculo.status;
  if (veiculo.imagem !== undefined) payload.image = veiculo.imagem || null;
  if (veiculo.descricao !== undefined) payload.description = veiculo.descricao;

  return payload;
}

type DadosVeiculo = Omit<Veiculo, 'id' | 'createdAt' | 'status'>;

export const veiculoService = {
  async listarVeiculos(): Promise<Veiculo[]> {
    const { data, error } = await supabase.from('cars').select('*')
      .order('brand').order('name');

    if (error) throw error;
    return data.map(normalizarVeiculo);
  },

  async obterVeiculoPorId(id: string): Promise<Veiculo | undefined> {
    const { data, error } = await supabase.from('cars').select('*')
      .eq('id', id).maybeSingle();

    if (error) throw error;
    return data ? normalizarVeiculo(data) : undefined;
  },

  async adicionarVeiculo(veiculo: DadosVeiculo): Promise<void> {
    const { error } = await supabase.from('cars')
      .insert(criarPayloadSupabase({ ...veiculo, status: 'available' }))
      .select('id').single();

    if (error) throw error;
  },

  async atualizarVeiculo(id: string, atualizacoes: DadosVeiculo): Promise<void> {
    const { error } = await supabase.from('cars')
      .update(criarPayloadSupabase(atualizacoes))
      .eq('id', id).select('id').single();

    if (error) throw error;
  },

  async excluirVeiculo(id: string): Promise<void> {
    const { error } = await supabase.from('cars')
      .delete().eq('id', id).select('id').single();

    if (error) throw error;
  },

  async atualizarStatusVeiculo(
    id: string,
    statusAtual: StatusVeiculo,
    proximoStatus: StatusVeiculo,
  ): Promise<Veiculo | null> {
    const { data, error } = await supabase.from('cars')
      .update({ status: proximoStatus })
      .eq('id', id).eq('status', statusAtual)
      .select('*').maybeSingle();

    if (error) throw error;
    return data ? normalizarVeiculo(data) : null;
  },
};
