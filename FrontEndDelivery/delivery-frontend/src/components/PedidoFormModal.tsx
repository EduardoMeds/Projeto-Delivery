// src/components/PedidoFormModal.tsx
import React, { useState, useEffect, type FormEvent } from 'react';
import { Modal, Button, Form, Alert, Spinner } from 'react-bootstrap';
// REMOVA: import type { FormControlElement } from 'react-bootstrap/FormControl';
import type { Pedido } from '../types';
import api from '../api/axiosConfig';
import { useAuth } from '../auth/AuthContext';
import { useLoading } from '../context/LoadingContext';

interface PedidoFormModalProps {
  show: boolean;
  handleClose: () => void;
  onSave: () => void;
  pedido: Pedido | null;
}

const PedidoFormModal: React.FC<PedidoFormModalProps> = ({ show, handleClose, onSave, pedido }) => {
  const { logout } = useAuth();
  const { showLoading, hideLoading, isLoading } = useLoading();
  const [formData, setFormData] = useState<Partial<Pedido>>({
    cliente: '',
    endereco: '',
    status: 'RECEBIDO',
  });
  const [error, setError] = useState<string | null>(null);
  const [validated, setValidated] = useState<boolean>(false);

  useEffect(() => {
    if (pedido) {
      setFormData({
        id: pedido.id,
        cliente: pedido.cliente,
        endereco: pedido.endereco,
        status: pedido.status,
      });
    } else {
      setFormData({ cliente: '', endereco: '', status: 'RECEBIDO' });
    }
    setError(null);
    setValidated(false);
  }, [pedido, show]);

  // CORREÇÃO: Usando a união de tipos HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    if (form.checkValidity() === false) {
      e.stopPropagation();
    }
    setValidated(true);

    if (form.checkValidity() === true) {
      showLoading();
      setError(null);
      try {
        if (pedido && pedido.id) {
          await api.put(`/pedidos/${pedido.id}`, formData);
        } else {
          await api.post('/pedidos', formData);
        }
        onSave();
        handleClose();
      } catch (err: any) {
        console.error("Erro ao salvar pedido:", err);
        setError(err.response?.data?.message || 'Erro ao salvar pedido.');
        if (err.response?.status === 401 || err.response?.status === 403) {
          logout();
        }
      } finally {
        hideLoading();
      }
    }
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>{pedido ? 'Editar Pedido' : 'Criar Novo Pedido'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formCliente">
            <Form.Label>Cliente</Form.Label>
            <Form.Control
              type="text"
              name="cliente"
              value={formData.cliente || ''}
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Por favor, informe o nome do cliente.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="formEndereco">
            <Form.Label>Endereço</Form.Label>
            <Form.Control
              type="text"
              name="endereco"
              value={formData.endereco || ''}
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Por favor, informe o endereço de entrega.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="formStatus">
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="RECEBIDO">Recebido</option>
              <option value="EM_PREPARO">Em Preparo</option>
              <option value="A_CAMINHO">A Caminho</option>
              <option value="ENTREGUE">Entregue</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              Por favor, selecione um status.
            </Form.Control.Feedback>
          </Form.Group>
          <Button variant="primary" type="submit" disabled={isLoading}>
            {isLoading ? <Spinner animation="border" size="sm" /> : 'Salvar'}
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default PedidoFormModal;