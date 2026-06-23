import { Metadata } from 'next';
import OrderPageClient from '@/components/OrderPageClient';

export const metadata: Metadata = {
  title: 'Get the TLC Exam Prep Guide — $24.99',
  description: 'One-time purchase. Instant PDF download. 150+ practice questions with full explanations and NYC map drills.',
};

// Renders the checkout order page with language switching
export default function OrderPage() {
  return <OrderPageClient />;
}
