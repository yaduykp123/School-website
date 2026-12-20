import Header from './Header';
import Footer from './Footer';

function Layout({ children, contact }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header contact={contact} />
      <main className="flex-1">{children}</main>
      <Footer contact={contact} />
    </div>
  );
}

export default Layout;
