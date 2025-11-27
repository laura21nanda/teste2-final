'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import api from '../lib/api';

export default function useRegistro() {
  const router = useRouter();
  const [form, setForm] = useState({
    nome: '',
    email: '',
    data_nascimento: '',
    senha: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const { nome, email, data_nascimento, senha } = form;

    try {
      const response = await api.post('/usuarios', {
        nome,
        email,
        data_nascimento,
        senha
      });

      if (response.status === 200 || response.status === 201) {
        Swal.fire('Sucesso', 'Usuário cadastrado com sucesso!', 'success')
          .then(() => router.push('/'));
      } else {
        Swal.fire('Erro', 'Falha ao cadastrar o usuário.', 'error');
      }
    } catch (error: any) {
      console.error('Erro ao cadastrar:', error);
      Swal.fire('Erro', 'Não foi possível cadastrar o usuário.', 'error');
    }
  };

  return { form, handleChange, handleRegister };
}
