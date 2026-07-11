import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    // Validação básica
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Campos nome, email e mensagem são obrigatórios.' },
        { status: 400 }
      )
    }

    // Configuração da URL do Webhook do n8n (pode ser configurado via variável de ambiente)
    // Se a variável não existir, ele apenas loga o resultado para não quebrar a aplicação.
    const N8N_WEBHOOK_URL = process.env.N8N_CONTACT_WEBHOOK_URL || '';

    if (N8N_WEBHOOK_URL) {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          phone: phone || 'Não informado',
          message,
          source: 'Website Fogo & Brasa Burgers',
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Falha ao enviar dados para o n8n');
      }
    } else {
      console.log('Webhook do n8n não configurado. Dados recebidos:', {
        name,
        email,
        phone,
        message,
      });
    }

    return NextResponse.json({ success: true, message: 'Mensagem recebida com sucesso!' });
  } catch (error: any) {
    console.error('Erro na rota de contato:', error);
    return NextResponse.json(
      { error: 'Ocorreu um erro ao processar sua mensagem. Tente novamente mais tarde.' },
      { status: 500 }
    );
  }
}
