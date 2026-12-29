import { Link } from "@tanstack/react-router";
import { posts } from "@/lib/journal";
import { products } from "@/lib/products";
import { pageURL } from "@/lib/seo";
import { ProductImage } from "@/components/ProductImage";
import "./journal.css";

export function journalHead(path: string, title: string, description: string, type: "website" | "article") {
  const url = pageURL(path);
  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
    ],
  };
}

export function JournalIndex() {
  const first = posts[0];
  const oil = products.find(p => p.slug === first.product);
  return (
    <section className="pj">
      <header><span>Body care guides</span><h1>The PURETÉ Journal</h1></header>
      <Link className="pj-lead" to={first.path}>
        {oil && <ProductImage product={oil} />}
        <div><span>Featured guide</span><h2>{first.title}</h2>
          <p>{first.description}</p><strong>Read the guide →</strong>
        </div>
      </Link>
      <div className="pj-grid">
        {posts.slice(1).map(post => (
          <Link key={post.path} to={post.path}>
            <span>{post.topic}</span><h2>{post.title}</h2>
            <p>{post.description}</p><strong>Read article →</strong>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function JournalArticle({ index }: { index: 0 | 1 | 2 | 3 | 4 }) {
  const post = posts[index];
  const product = products.find(p => p.slug === post.product);
  const next = posts[(index + 1) % posts.length]!;
  return (
    <article className="pj pj-story">
      <Link to="/journal">← The PURETÉ Journal</Link>
      <header><span>{post.topic}</span><h1>{post.title}</h1></header>
      {post.blocks.map((b,i) => b.kind === "h3" ? <h2 key={i}>{b.text}</h2> : <p key={i}>{b.text}</p>)}
      {product && (
        <Link className="pj-product" to="/shop/$slug" params={{ slug: product.slug }}>
          <ProductImage product={product} compact />
          <div><span>From the collection</span><h2>{product.name}</h2><strong>View product →</strong></div>
        </Link>
      )}
      <aside><span>Further reading</span>
        {post.refs.map(r => <a href={r.url} key={r.url}>{r.label}</a>)}
      </aside>
      <Link className="pj-next" to={next.path}><span>Read next</span>{next.title} →</Link>
    </article>
  );
}
