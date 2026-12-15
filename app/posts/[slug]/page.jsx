import Markdown from 'react-markdown';
import { notFound } from 'next/navigation';
import { posts } from '../../posts';

export function generateStaticParams() {
  return posts().map(({ slug }) => ({ slug }));
}

async function getPost(params) {
  const { slug } = await params;
  const post = posts().find(item => item.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }) {
  const { title, description } = await getPost(params);
  return { title, description };
}

export default async function Post({ params }) {
  const post = await getPost(params);

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.date}{post.author && ' · ' + post.author}</p>
      {post.cover && <img src={post.cover} alt="" />}
      <Markdown>{post.body}</Markdown>
    </article>
  );
}
