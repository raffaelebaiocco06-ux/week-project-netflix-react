import Dropdown from "react-bootstrap/Dropdown";
import { FiTable } from "react-icons/fi";
import { FiGrid } from "react-icons/fi";
function DropdownC() {
  return (
    <>
      <div className=" d-flex justify-content-between align-items-center">
        <div className="ms-5 d-flex align-items-center">
          <h2 className="text-white me-3">TV Shows</h2>
          <Dropdown>
            <Dropdown.Toggle className="drop" id="dropdown-basic">
              Genres
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
              <Dropdown.Item href="#/action-2">Drama</Dropdown.Item>
              <Dropdown.Item href="#/action-3">Thriller</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
        <div>
          <FiTable className="text-white me-2" size={30} />
          <FiGrid className="text-white me-5" size={30} />
        </div>
      </div>
    </>
  );
}
export default DropdownC;
