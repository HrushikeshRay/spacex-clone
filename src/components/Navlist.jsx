const Navlist=()=>{
     const list = [
                {label: "Vehicles" },
                {label: "Launches" },
                {label: "Human Spaceflight" },
                {label: "Rideshare" },
                {label: "Starlink" },
                {label: "Starshield" },
                {label: "xAI" },
                {label: "Company" },
                {label : "Shop" }
            ];
    return(
        <ul className="navlistul">
           {
            list.map((ele)=>{
                return <p>{ele.label}</p>
            })
           }
        </ul>
    )
}
export default Navlist