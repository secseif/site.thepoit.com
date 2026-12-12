// Configuração da página (variáveis de ambiente na Vercel do projeto do SITE)
const limpar = (u?: string) => (u || '').trim().replace(/\/$/, '');

/** Endereço deste site (para Google e compartilhamento). Ex.: https://justificativasdigitais.com.br */
export const SITE_URL = limpar(process.env.NEXT_PUBLIC_SITE_URL) || 'https://justificativasdigitais.com.br';
/** Endereço do sistema (painel, app das empresas e o formulário de contato). Ex.: https://app.justificativasdigitais.com.br */
export const SISTEMA_URL = limpar(process.env.NEXT_PUBLIC_SISTEMA_URL) || 'https://thepoit.vercel.app';
/** Opcional: apelido de uma empresa para o botão "Sou colaborador" ir direto */
export const EMPRESA_PADRAO = (process.env.NEXT_PUBLIC_EMPRESA_PADRAO || '').trim() || null;

// WhatsApp provisório (troque pela variável NEXT_PUBLIC_WHATSAPP na Vercel quando tiver o número comercial)
const whats = (process.env.NEXT_PUBLIC_WHATSAPP || '5565999868334').replace(/\D/g, '');
export const CONTATO = {
  email: (process.env.NEXT_PUBLIC_EMAIL_CONTATO || '').trim(),
  whatsapp: whats,
  whatsappLink: whats ? `https://wa.me/${whats}?text=${encodeURIComponent('Olá! Quero conhecer o Justificativas Digitais.')}` : '',
  prazo: (process.env.NEXT_PUBLIC_PRAZO_SUPORTE || 'primeira resposta em até 1 dia útil; problemas que impedem o uso: em até 4 horas úteis').trim(),
};

export const PDF = '/justificativas-digitais-apresentacao.pdf';
