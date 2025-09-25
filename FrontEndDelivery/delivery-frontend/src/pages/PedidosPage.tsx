// src/pages/PedidosPage.tsx
import React, { useEffect, useState, useCallback } from 'react';
import { Container, Table, Button, Alert, Spinner } from 'react-bootstrap';
import { useAuth } from '../auth/AuthContext';
import api from '../api/axiosConfig';
import type{ Pedido } from '../types';
import AppNavbar from '../components/AppNavbar.tsx'; // Vamos criar este componente
import PedidoFormModal from '../components/PedidoFormModal'; // Vamos criar este componente

const PedidosPage: React.FC = () => {
  const { user, token, logout } = useAuth();
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [editingPedido, setEditingPedido] = useState<Pedido | null>(null);

  const fetchPedidos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Verifique o endpoint correto do seu backend para listar pedidos
      const response = await api.get<Pedido[]>('/pedidos');
      setPedidos(response.data);
    } catch (err: any) {
      console.error("Erro ao buscar pedidos:", err);
      setError(err.response?.data?.message || 'Erro ao carregar pedidos.');
      // Se for erro de autenticação, força o logout
      if (err.response?.status === 401 || err.response?.status === 403) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  }, [logout]);

  useEffect(() => {
    fetchPedidos();
  }, [fetchPedidos]);

  const handleCreateNewPedido = () => {
    setEditingPedido(null);
    setShowModal(true);
  };

  const handleEditPedido = (pedido: Pedido) => {
    setEditingPedido(pedido);
    setShowModal(true);
  };

  const handleDeletePedido = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este pedido?')) {
      try {
        await api.delete(`/pedidos/${id}`);
        fetchPedidos(); // Recarrega a lista
      } catch (err: any) {
        console.error("Erro ao excluir pedido:", err);
        setError(err.response?.data?.message || 'Erro ao excluir pedido.');
        if (err.response?.status === 401 || err.response?.status === 403) {
          logout();
        }
      }
    }
  };

  return (
    <>
      <AppNavbar />
      <Container className="mt-4">
        <h2>Pedidos do {user?.nome}</h2>
        <Button variant="primary" onClick={handleCreateNewPedido} className="mb-3">
          Novo Pedido
        </Button>

        {loading && <div className="text-center"><Spinner animation="border" /> Carregando pedidos...</div>}
        {error && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && pedidos.length === 0 && (
          <Alert variant="info">Nenhum pedido encontrado. Crie um novo!</Alert>
        )}

        {!loading && !error && pedidos.length > 0 && (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Cliente</th>
                <th>Endereço</th>
                <th>Status</th>
                <th>Criação</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((pedido) => (
                <tr key={pedido.id}>
                  <td>{pedido.id}</td>
                  <td>{pedido.cliente}</td>
                  <td>{pedido.endereco}</td>
                  <td>{pedido.status}</td>
                  <td>{new Date(pedido.dataCriacao).toLocaleDateString()}</td>
                  <td>
                    <Button variant="info" size="sm" className="me-2" onClick={() => handleEditPedido(pedido)}>
                      Editar
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDeletePedido(pedido.id)}>
                      Excluir
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>
      <PedidoFormModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        onSave={fetchPedidos} // Recarrega a lista após salvar
        pedido={editingPedido}
      />
    </>
  );
};

export default PedidosPage;