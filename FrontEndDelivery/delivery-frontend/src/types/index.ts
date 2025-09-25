export interface Usuario {
  id: number;
  nome: string;
  email: string;
  // Não incluir a senha aqui por segurança no frontend
}

export interface Pedido {
  id: number;
  cliente: string;
  endereco: string;
  status: 'RECEBIDO' | 'EM_PREPARO' | 'A_CAMINHO' | 'ENTREGUE';
  dataCriacao: string; // Ou Date, dependendo de como você vai parsear
}

export interface AuthResponse {
  token: string;
  usuario: Usuario;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface RegisterRequest {
  nome: string;
  email: string;
  senha: string;
}