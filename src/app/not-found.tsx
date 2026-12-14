import Image from 'next/image';
import Link from 'next/link';

export default function NotFound() {
  return <main className="cantinho-not-found nc-auth-arrive">
    <Image src="/assets/brief/planning.webp" width={180} height={150} alt="" />
    <h1>Esse cantinho não existe</h1>
    <p>O endereço pode ter mudado. Volte ao início para continuar.</p>
    <Link href="/" className="nc-primary">Voltar ao início</Link>
  </main>;
}
