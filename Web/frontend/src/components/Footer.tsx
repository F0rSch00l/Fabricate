import logoImg from '../assets/Logo.png';

function Footer() {
  return (
    <footer className="container pt-5 pb-4 mt-5">
      <div className="row g-4 pb-5">
        <div className="col-md-5">
          <img
            src={logoImg}
            alt="Logo"
            height="36"
            className="d-inline-block align-top"
          />
          <p className="mb-1 fw-semibold small">Address:</p>
          <p className=" small mb-3">
            123 Main Street, City
            <br />
            State Province, Country
          </p>
          <div className="d-flex gap-3">
            <a href="#instagram" className="text-decoration-none fw-semibold">
              IG
            </a>
            <a href="#facebook" className="text-decoration-none fw-semibold">
              FB
            </a>
            <a href="#twitter" className="text-decoration-none fw-semibold">
              X
            </a>
          </div>
        </div>

        <div className="col-6 col-md-2 offset-md-1">
          <h6 className="fw-bold mb-3">Column one</h6>
          <ul className="list-unstyled d-flex flex-column gap-2 small">
            <li><a href="#link1" className="text-decoration-none">Link one</a></li>
            <li><a href="#link2" className="text-decoration-none">Link two</a></li>
            <li><a href="#link3" className="text-decoration-none">Link three</a></li>
            <li><a href="#link4" className="text-decoration-none">Link four</a></li>
          </ul>
        </div>

        <div className="col-6 col-md-2">
          <h6 className="fw-bold mb-3">Column two</h6>
          <ul className="list-unstyled d-flex flex-column gap-2 small">
            <li><a href="#link5" className=" text-decoration-none">Link five</a></li>
            <li><a href="#link6" className=" text-decoration-none">Link six</a></li>
            <li><a href="#link7" className=" text-decoration-none">Link seven</a></li>
            <li><a href="#link8" className=" text-decoration-none">Link eight</a></li>
          </ul>
        </div>

        <div className="col-6 col-md-2">
          <h6 className="fw-bold mb-3">Column three</h6>
          <ul className="list-unstyled d-flex flex-column gap-2 small">
            <li><a href="#link9" className=" text-decoration-none">Link nine</a></li>
            <li><a href="#link10" className=" text-decoration-none">Link ten</a></li>
            <li><a href="#link11" className=" text-decoration-none">Link eleven</a></li>
            <li><a href="#link12" className=" text-decoration-none">Link twelve</a></li>
          </ul>
        </div>
      </div>

      <div className="d-flex flex-wrap justify-content-center gap-4 pt-3  small">
        <span>© 2026 Your Website. All rights reserved.</span>
        <a href="#privacy" className=" text-decoration-none">Privacy Policy</a>
        <a href="#terms" className=" text-decoration-none">Terms of Service</a>
      </div>
    </footer>
  );
}

export default Footer;