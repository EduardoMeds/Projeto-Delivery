// src/pages/RegisterPage.tsx
import React, { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';
// REMOVA: import type { FormControlElement } from 'react-bootstrap/FormControl';
import { useAuth } from '../auth/AuthContext';
import type { RegisterRequest } from '../types';

const RegisterPage: React.FC = () => {
  const [userData, setUserData] = useState<RegisterRequest>({ nome: '', email: '', senha: '' });
  const [error, setError] = useState<string | null>(null);
  const [validated, setValidated] = useState<boolean>(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  // CORREÇÃO: Usando a união de tipos HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    if (form.checkValidity() === false) {
      e.stopPropagation();
    }
    setValidated(true);

    if (form.checkValidity() === true) {
      setError(null);
      try {
        await register(userData);
        navigate('/pedidos');
      } catch (err: any) {
        setError(err.response?.data?.message || 'Erro ao registrar. Tente novamente.');
      }
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <Card style={{ width: '24rem' }}>
        <Card.Body>
          <Card.Title className="text-center mb-4">Registro</Card.Title>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicName">
              <Form.Label>Nome</Form.Label>
              <Form.Control
                type="text"
                placeholder="Digite seu nome"
                name="nome"
                value={userData.nome}
                onChange={handleChange}
                required
              />
              <Form.Control.Feedback type="invalid">
                Por favor, informe seu nome.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Digite seu email"
                name="email"
                value={userData.email}
                onChange={handleChange}
                required
              />
              <Form.Control.Feedback type="invalid">
                Por favor, insira um email válido.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Senha</Form.Label>
              <Form.Control
                type="password"
                placeholder="Senha"
                name="senha"
                value={userData.senha}
                onChange={handleChange}
                required
                minLength={6}
              />
              <Form.Control.Feedback type="invalid">
                Por favor, insira sua senha (mínimo de 6 caracteres).
              </Form.Control.Feedback>
            </Form.Group>
            <Button variant="success" type="submit" className="w-100">
              Registrar
            </Button>
          </Form>
          <div className="mt-3 text-center">
            Já tem uma conta? <a href="/login">Faça login</a>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default RegisterPage;