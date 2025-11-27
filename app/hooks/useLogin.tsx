'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import api from '../lib/api';

export function useLogin() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', senha: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { email, senha } = form;

    try {
      const userResponse = await api.post('/usuarios/login', { email, senha });

      localStorage.setItem('logged', 'true');
      localStorage.setItem('userType', 'usuario');
      localStorage.setItem('userName', userResponse.data.nome || '');
      Swal.fire('Sucesso', 'Login de usuário realizado com sucesso!', 'success').then(() =>
        router.push('/')
      );
    } catch (userError) {
      try {
        const ongResponse = await api.post('/ongs/login', { email, senha });

        localStorage.setItem('logged', 'true');
        localStorage.setItem('userType', 'ong');
        localStorage.setItem('userName', ongResponse.data.nome || '');
        Swal.fire('Sucesso', 'Login de ONG realizado com sucesso!', 'success').then(() =>
          router.push('/')
        );
      } catch (ongError) {
        Swal.fire('Erro', 'E-mail ou senha incorretos!', 'error');
      }
    }
  };

  return { form, handleChange, handleLogin };
}
