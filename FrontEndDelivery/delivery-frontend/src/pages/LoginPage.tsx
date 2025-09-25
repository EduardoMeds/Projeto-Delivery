// src/pages/LoginPage.tsx
import React, { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';
// REMOVA: import type { FormControlElement } from 'react-bootstrap/FormControl';
import { useAuth } from '../auth/AuthContext';
import type { LoginRequest } from '../types';

const LoginPage: React.FC = () => {
  const [credentials, setCredentials] = useState<LoginRequest>({ email: '', senha: '' });
  const [error, setError] = useState<string | null>(null);
  const [validated, setValidated] = useState<boolean>(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  // CORREÇÃO: Usando a união de tipos HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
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
        await login(credentials);
        navigate('/pedidos');
      } catch (err: any) {
        setError(err.response?.data?.message || 'Erro ao fazer login. Verifique suas credenciais.');
      }
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <Card style={{ width: '24rem' }}>
        <Card.Body>
          <Card.Title className="text-center mb-4">Login</Card.Title>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Digite seu email"
                name="email"
                value={credentials.email}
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
                value={credentials.senha}
                onChange={handleChange}
                required
                minLength={6}
              />
              <Form.Control.Feedback type="invalid">
                Por favor, insira sua senha (mínimo de 6 caracteres).
              </Form.Control.Feedback>
            </Form.Group>
            <Button variant="primary" type="submit" className="w-100">
              Entrar
            </Button>
          </Form>
          <div className="mt-3 text-center">
            Não tem uma conta? <a href="/register">Registre-se</a>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default LoginPage;