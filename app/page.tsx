import Card from '../components/card';
import Counter from '@/components/counter';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <main className="container mx-auto p-8 space-y-12">
        <Counter />
        <Card/>
      </main>
      
    </div>
  );
}