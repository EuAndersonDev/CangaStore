export interface FaqEntry {
  question: string;
  answer: string;
  /** Dúvidas que travam a compra aparecem também na home. */
  onHome?: boolean;
}

export const faq: FaqEntry[] = [
  {
    question: "As peças são de prata 925?",
    onHome: true,
    answer:
      "Sim. A base da coleção é prata 925, com acabamento artesanal e variações naturais que reforçam o caráter de cada peça.",
  },
  {
    question: "Vocês fazem encomendas personalizadas?",
    answer:
      "Fazemos sob consulta. O ideal é chamar no WhatsApp com a ideia, medida desejada e referência visual para avaliarmos prazo e viabilidade.",
  },
  {
    question: "Qual é o prazo de envio?",
    onHome: true,
    answer:
      "O prazo varia conforme disponibilidade, personalização e destino. A confirmação final é enviada no atendimento, antes de fechar o pedido.",
  },
  {
    question: "Como cuidar da prata?",
    onHome: true,
    answer:
      "Guarde em local seco, evite contato com perfumes e produtos químicos e faça limpeza suave com flanela própria para prata.",
  },
  {
    question: "Posso trocar ou ajustar a medida?",
    onHome: true,
    answer:
      "Trocas e ajustes dependem do tipo de peça e do estado em que ela foi recebida. Fale conosco logo após o recebimento para orientar a melhor solução.",
  },
];
