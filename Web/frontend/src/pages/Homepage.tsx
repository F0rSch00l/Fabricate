import logoImg from '../assets/Logo.png';


function HomePage() {
  return (
    <main className="container py-5">
      <section id="main" className="row align-items-center g-5 mb-5">
        <div className="col-md-6">
          <h1 className="display-5 fw-bold mb-3">
            Medium length hero headline
          </h1>
          <p className="fs-5 mb-0">
            A concise introductory summary goes here to highlight the main
            purpose of your application and guide visitors to explore further.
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
          This body section provides space for a detailed overview of your
          project, key features, and supporting information. You can expand
          this area with multiple paragraphs to explain how the platform works
          and what users can expect when they get started.
        </p>
        <p className="lh-lg mb-5">
          Add a final supporting note here before prompting visitors to take
          the next step with the action button below.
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

export default HomePage;