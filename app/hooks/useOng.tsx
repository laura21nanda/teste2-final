'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import api from '../lib/api';

export default function useOng() {
  const router = useRouter();
  const [form, setForm] = useState({
    nome: '',
    telefone: '',
    email: '',
    dataFundacao: '',
    documento: '',
    cidade: '',
    estado: '',
    senha: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await api.post('/ongs', form); // ✅ rota correta
      Swal.fire('Sucesso!', 'ONG cadastrada com sucesso!', 'success').then(() =>
        router.push('/')
      );
    } catch (error) {
      console.error('Erro ao cadastrar ONG:', error);
      Swal.fire('Erro', 'Não foi possível cadastrar a ONG.', 'error');
    }
  };

  return { form, handleChange, handleRegister };
}
