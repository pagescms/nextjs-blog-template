import './blog.css';

export const metadata = { title: 'Field notes' };

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <header><a href="/">Field notes</a></header>
        <main>{children}</main>
      </body>
    </html>
  );
}
