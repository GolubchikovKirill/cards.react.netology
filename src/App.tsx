import Card from './components/Card/Card';

const IMAGE_CAP =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25' viewBox='0 0 318 180'%3E%3Crect width='318' height='180' fill='%23868e96'/%3E%3Ctext x='50%25' y='50%25' fill='%23dee2e6' font-family='sans-serif' font-size='24' text-anchor='middle' dy='.3em'%3EImage cap%3C/text%3E%3C/svg%3E";

function App() {
  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-md-4">
          <Card image={IMAGE_CAP} imageAlt="Image cap">
            <h5 className="card-title">Card title</h5>
            <p className="card-text">
              Some quick example text to build on the card title and make up the bulk of the
              card's content.
            </p>
            <a href="#" className="btn btn-primary">
              Go somewhere
            </a>
          </Card>
        </div>

        <div className="col-md-4">
          <Card>
            <h5 className="card-title">Special title treatment</h5>
            <p className="card-text">
              With supporting text below as a natural lead-in to additional content.
            </p>
            <a href="#" className="btn btn-primary">
              Go somewhere
            </a>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default App;
