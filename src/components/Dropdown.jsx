const Dropdown = () => {

const items = [
    "Next Falcon 9",
    "Starship Test",
    "Crew Mission",
    "Satellite Launch"
  ];
  return (
    <div className="dropdown">

      <div className="dropdown-btn">
        UPCOMING LAUNCHES ▾
      </div>

      <ul className="dropdown-menu">
        {
            // items.map((ele,i)=>{
            //     return <li key={i}>{items}</li>
            // })
        }
      </ul>

    </div>
  );
};

export default Dropdown;
