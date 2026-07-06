import type {ReactNode} from 'react';
import {useEffect} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

export default function DocsRoot(): ReactNode {
  useEffect(() => {
    window.location.replace('/docs/intro');
  }, []);

  return (
    <Layout title="가이드 홈으로 이동 중">
      <Head>
        <meta httpEquiv="refresh" content="0;url=/docs/intro" />
      </Head>
      <main className="container margin-vert--xl">
        <p>두산 AI Agent 구축 가이드로 이동 중입니다.</p>
        <Link to="/docs/intro">가이드 홈 열기</Link>
      </main>
    </Layout>
  );
}
