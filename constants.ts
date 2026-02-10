import { Clock, MapPin, Phone, Shield, User, Users, Zap, Award, Target, Star } from 'lucide-react';

export const WHATSAPP_NUMBER = "554899853545";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_LINK = "https://www.instagram.com/escorpiaogymmuaythai/";

export const NAV_LINKS = [
  { name: 'A Academia', href: '#sobre' },
  { name: 'Aulas', href: '#aulas' },
  { name: 'Horários', href: '#horarios' },
  { name: 'Galeria', href: '#galeria' },
  { name: 'Contato', href: '#contato' },
];

export const CLASSES_STEPS = [
  {
    title: "Aquecimento",
    description: "Preparação funcional específica para combate. Mobilidade, cardio intenso e condicionamento físico.",
    icon: Zap,
    image: "https://picsum.photos/600/400?random=1"
  },
  {
    title: "Técnicas e Fundamentos",
    description: "Aprendizado detalhado de socos, chutes, joelhadas, cotoveladas e defesa pessoal tradicional.",
    icon: Shield,
    image: "https://picsum.photos/600/400?random=2"
  },
  {
    title: "Interação e Combate",
    description: "Manopla, exercícios em dupla e sparring controlado adequado ao nível do aluno.",
    icon: Users,
    image: "https://picsum.photos/600/400?random=3"
  }
];

export const LEVELS = [
  { label: "Iniciante", color: "bg-green-500" },
  { label: "Intermediário", color: "bg-yellow-500" },
  { label: "Avançado", color: "bg-red-600" },
];

export const SCHEDULE = [
  { time: "10:00", days: "Segunda a Sexta", type: "Muay Thai Todos os Níveis" },
  { time: "14:00", days: "Terça e Quinta", type: "Treino Técnico" },
  { time: "18:00", days: "Segunda a Sexta", type: "Muay Thai Todos os Níveis" },
  { time: "19:00", days: "Segunda a Sexta", type: "Muay Thai Todos os Níveis" },
];

export const TESTIMONIALS = [
  {
    name: "Carlos Eduardo",
    text: "Treino sério e disciplinado. Mudei minha vida e minha saúde aqui. O mestre é excelente.",
    stars: 5
  },
  {
    name: "Ana Silva",
    text: "Ambiente respeitoso, ideal para mulheres que querem aprender a se defender e entrar em forma.",
    stars: 5
  },
  {
    name: "Ricardo Gomes",
    text: "A melhor estrutura de Muay Thai da região. Técnica pura, sem invenção. Recomendo.",
    stars: 5
  },
  {
    name: "Fernanda Lima",
    text: "Nunca imaginei que gostaria tanto de lutar. A didática é incrível para iniciantes.",
    stars: 5
  }
];