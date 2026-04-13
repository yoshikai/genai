import Head from "next/head";
import Link from "next/link";

export default function HomePage() {
    const element = (
        <>
            <Head>
                <title>Home Page</title>
                <Link rel="icon" href="/favicon.ico" />
            </Head>
            <main>
                <h1>First Next.js Application</h1>
                <h3><Link href="./currentTime">Current Time</Link></h3>
                <h3><Link href="./loginMenu">loginMenu</Link></h3>
            </main>
        </>
    );
    return element
}