import { Link } from 'wouter';
import { Layout } from '@/components/layout';

export default function NotFound() {
  return (
    <Layout>
      <div className="mx-auto flex max-w-lg flex-col items-center px-5 py-20 text-center sm:px-8">
        <div className="enter grid size-48 place-items-center rounded-full bg-[#ece8fc]"><img src="/robot.png" alt="" width={400} height={400} className="w-[88%] -scale-x-100" /></div>
        <h1 className="mt-10 text-4xl font-extrabold tracking-tight">There is no page here</h1>
        <p className="mt-4 text-lg text-muted-foreground">The address may be old or have a typing mistake.</p>
        <Link href="/" className="btn btn-main mt-8">Go to the home page</Link>
      </div>
    </Layout>
  );
}
