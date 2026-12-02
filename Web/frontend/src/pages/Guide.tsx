import { Container } from 'react-bootstrap';
import logoImg from '../assets/Logo.png';

function Guide() {
  return (
    <main className="container py-5">
      <section id="main" className="row align-items-center g-5 mb-5">
        <div className="col-md-6">
          <h1 className="display-5 fw-bold mb-3">
            Medium length hero headline
          </h1>
          <p className="fs-5 mb-0">Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia voluptate dolorem placeat, nostrum numquam autem deserunt nulla voluptatum optio temporibus suscipit repudiandae architecto magni quasi vitae magnam cum velit. Cumque.
          </p>
        </div>
        <div className="col-md-6">
          <div className="bg-secondary-subtle rounded d-flex align-items-center justify-content-center w-100 py-5 my-2">
            <img
            src={logoImg}
            alt="Logo"
            height="36"
            className="d-inline-block align-top"
          />
          </div>
        </div>
      </section>

      <section id="demo" className="mb-5">
        <p className="lh-lg mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit aut alias quae iusto dolores sunt, molestias est ratione iure, aperiam modi obcaecati eos quam enim perspiciatis. Explicabo, voluptate quasi? Totam!
        </p>
        <p className="lh-lg mb-5">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis voluptatum et, quo ipsum dolorem, dignissimos neque officiis quidem delectus enim obcaecati veniam vitae minima voluptates dolorum autem est dicta sunt.
        </p>
        <div className="py-3">
          <button type="button" className="btn btn-dark btn-lg px-5 py-3">
            Download
          </button>
        </div>
      </section>
    </main>
  );
}

export default Guide;