import { posts } from './posts';

export default function Home() {
  return (
    <>
      <h1>Latest stories</h1>
      <div className="posts">
        {posts().map(post => (
          <article key={post.slug}>
            {post.cover && <img src={post.cover} alt="" />}
            <h2><a href={'/posts/' + encodeURIComponent(post.slug) + '/'}>{post.title}</a></h2>
            <p>{post.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
