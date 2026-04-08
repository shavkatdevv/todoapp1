import "./App.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

function App() {
  return <div className="App">
    <div className="container py-5">
      <div className="mt-5 row justify-content-center">
        <div className="col-md-6 col-lg-5 col-xl-4">
          <div className="bg-white rounded shadow p-3 overflow-hidden">
            <h2>Todo App</h2>
            <div className="d-flex align-items-center mb-4">
              <input type="text" className="form-control me-3" placeholder="new task" />
              <button className="btn btn-primary">
                <FontAwesomeIcon icon={faPlus} />
              </button>
            </div>
            <ul className="tasklist mb-4">
              <li className="rounded overflow-hidden">
                <span>Buy a new gaming laptop</span>
                <button className="btn btn-danger">
                  <FontAwesomeIcon icon={faTrash}/>
                </button>
              </li>
              <li className="rounded overflow-hidden">
                <span>Buy a new gaming laptop</span>
                <button className="btn btn-danger">
                  <FontAwesomeIcon icon={faTrash}/>
                </button>
              </li>
              <li className="rounded overflow-hidden">
                <span>Buy a new gaming laptop</span>
                <button className="btn btn-danger">
                  <FontAwesomeIcon icon={faTrash}/>
                </button>
              </li>
            </ul>
            <div className="d-flex align-items-center justify-content-between">
              <span>You have 4 pending tasks</span>
              <button className="btn btn-primary">
                <FontAwesomeIcon icon={faTrash}/> Clear All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>;
}

export default App;